'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Adapted from SmoothUI VideoModal (Eduardo Calvo, MIT).
// Source, license and integration notes: public/assets/vendor/testimonial-modal-reference.md.
import { AnimatePresence, motion, useIsPresent } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
const reducedQuery = '(prefers-reduced-motion: reduce)';
const subscribeReduced = callback => {
    const query = window.matchMedia(reducedQuery);
    query.addEventListener('change', callback);
    return () => query.removeEventListener('change', callback);
};
const getReduced = () => window.matchMedia(reducedQuery).matches;
const serverReduced = () => true;
const focusableSelector = 'button:not(:disabled), a[href], video[controls], [tabindex="0"]';
const morphTransition = { duration: .5, ease: [.22, 1, .36, 1] };
function ModalPanel({ item, onClose, reduced }) {
    const layerRef = useRef(null);
    const panelRef = useRef(null);
    const headingRef = useRef(null);
    const detailsRef = useRef(null);
    const videoRef = useRef(null);
    const closeRef = useRef(onClose);
    const id = useId();
    const isPresent = useIsPresent();
    const [mediaState, setMediaState] = useState(item.src ? 'loading' : 'empty');
    const [attempt, setAttempt] = useState(0);
    const [firstFrameReady, setFirstFrameReady] = useState(false);
    const [openingComplete, setOpeningComplete] = useState(reduced);
    const [manualPlay, setManualPlay] = useState(false);
    const transition = reduced ? { duration: 0 } : morphTransition;
    const aspectRatio = Number.isFinite(item.aspectRatio) && item.aspectRatio > 0
        ? item.aspectRatio
        : 16 / 9;
    useLayoutEffect(() => { closeRef.current = onClose; }, [onClose]);
    useEffect(() => {
        if (!isPresent)
            return;
        if (reduced) {
            setOpeningComplete(true);
            return;
        }
        // Also cover openings without a shared-layout source (e.g. a restored page).
        const timer = setTimeout(() => setOpeningComplete(true), morphTransition.duration * 1000);
        return () => clearTimeout(timer);
    }, [reduced, isPresent]);
    useEffect(() => {
        const video = videoRef.current;
        if (!video || !isPresent)
            return;
        let disposed = false;
        let videoFrame = 0;
        let paintFrame = 0;
        let nextPaintFrame = 0;
        const ready = () => {
            if (disposed || video.error || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA)
                return;
            setFirstFrameReady(true);
            setMediaState('ready');
        };
        const decoded = () => {
            if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA)
                return;
            // A fully transparent video may not produce compositor callbacks.
            // HAVE_CURRENT_DATA also proves a decoded frame exists: allow two paints
            // before revealing it, including paused and reduced-motion playback.
            cancelAnimationFrame(paintFrame);
            cancelAnimationFrame(nextPaintFrame);
            paintFrame = requestAnimationFrame(() => {
                nextPaintFrame = requestAnimationFrame(ready);
            });
        };
        if (video.requestVideoFrameCallback)
            videoFrame = video.requestVideoFrameCallback(ready);
        video.addEventListener('loadeddata', decoded);
        video.addEventListener('pause', decoded);
        decoded();
        return () => {
            disposed = true;
            video.removeEventListener('loadeddata', decoded);
            video.removeEventListener('pause', decoded);
            if (videoFrame)
                video.cancelVideoFrameCallback?.(videoFrame);
            cancelAnimationFrame(paintFrame);
            cancelAnimationFrame(nextPaintFrame);
        };
    }, [attempt, isPresent]);
    useLayoutEffect(() => {
        const layer = layerRef.current;
        const panel = panelRef.current;
        const heading = headingRef.current;
        const details = detailsRef.current;
        if (!layer || !panel || !heading || !details)
            return;
        let frame = 0;
        let previousHeight = -1;
        const fit = () => {
            frame = 0;
            const layerStyle = getComputedStyle(layer);
            const headingStyle = getComputedStyle(heading);
            const viewportHeight = Math.min(layer.clientHeight, window.visualViewport?.height || window.innerHeight);
            const availableHeight = Math.max(120, Math.floor(viewportHeight
                - (parseFloat(layerStyle.paddingTop) || 0)
                - (parseFloat(layerStyle.paddingBottom) || 0)
                - heading.offsetHeight
                - (parseFloat(headingStyle.marginBottom) || 0)
                - details.offsetHeight));
            if (availableHeight === previousHeight)
                return;
            previousHeight = availableHeight;
            panel.style.setProperty('--testimonial-media-height', `${availableHeight}px`);
        };
        const schedule = () => {
            if (!frame)
                frame = requestAnimationFrame(fit);
        };
        // Use the video ratio to size the panel, rather than squashing a wide frame
        // with max-height. Text can wrap as the available video width changes.
        fit();
        const resize = new ResizeObserver(schedule);
        resize.observe(layer);
        resize.observe(heading);
        resize.observe(details);
        window.addEventListener('resize', schedule);
        window.visualViewport?.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            window.removeEventListener('resize', schedule);
            window.visualViewport?.removeEventListener('resize', schedule);
        };
    }, [aspectRatio]);
    const focusInside = (last = false) => {
        const elements = Array.from(panelRef.current?.querySelectorAll(focusableSelector) || [])
            .filter(element => !element.closest('[inert]') && element.getClientRects().length > 0);
        const target = (last ? elements.at(-1) : elements[0]) || panelRef.current;
        target?.focus({ preventScroll: true });
    };
    const close = () => {
        videoRef.current?.pause();
        closeRef.current();
    };
    useLayoutEffect(() => {
        const layer = layerRef.current;
        const panel = panelRef.current;
        const previousFocus = document.activeElement;
        const html = document.documentElement;
        const body = document.body;
        const previous = {
            htmlOverflow: html.style.overflow,
            bodyOverflow: body.style.overflow,
            paddingRight: body.style.paddingRight,
        };
        const scrollbarWidth = window.innerWidth - html.clientWidth;
        const bodyPadding = parseFloat(getComputedStyle(body).paddingRight) || 0;
        const scroll = window.webinarScroll;
        const wasStopped = scroll?.isStopped;
        scroll?.stop();
        html.style.overflow = 'hidden';
        body.style.overflow = 'hidden';
        if (scrollbarWidth > 0)
            body.style.paddingRight = `${bodyPadding + scrollbarWidth}px`;
        // autoToggle normally reconciles via transitionend. Reduced motion disables
        // that CSS transition, so reconcile the restored overflow explicitly.
        if (scroll?.options.autoToggle)
            scroll.checkOverflow();
        // The portal is a direct body child. Preserve every sibling's previous state.
        const background = Array.from(body.children).filter(element => element !== layer);
        const previousInert = background.map(element => [element, element.inert]);
        previousInert.forEach(([element]) => { element.inert = true; });
        focusInside();
        const handleKeyDown = event => {
            if (event.key === 'Escape' && !document.fullscreenElement) {
                event.preventDefault();
                close();
            }
            else if (event.key === 'Tab' && document.activeElement === panel) {
                event.preventDefault();
                focusInside(event.shiftKey);
            }
        };
        const handleFocus = event => {
            if (!layer.contains(event.target))
                focusInside();
        };
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('focusin', handleFocus);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('focusin', handleFocus);
            previousInert.forEach(([element, wasInert]) => { element.inert = wasInert; });
            html.style.overflow = previous.htmlOverflow;
            body.style.overflow = previous.bodyOverflow;
            body.style.paddingRight = previous.paddingRight;
            if (scroll && window.webinarScroll === scroll) {
                if (scroll.options.autoToggle)
                    scroll.checkOverflow();
                else if (!wasStopped)
                    scroll.start();
            }
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                previousFocus.focus({ preventScroll: true });
            }
        };
    }, []);
    useEffect(() => {
        const video = videoRef.current;
        if (!video)
            return;
        let active = true;
        if (!isPresent || reduced || !openingComplete)
            video.pause();
        else if (item.autoPlay !== false && !document.hidden)
            video.play().catch(() => {
                if (active)
                    setManualPlay(true);
            });
        const pauseWhenHidden = () => { if (document.hidden)
            video.pause(); };
        document.addEventListener('visibilitychange', pauseWhenHidden);
        return () => {
            active = false;
            video.pause();
            document.removeEventListener('visibilitychange', pauseWhenHidden);
        };
    }, [isPresent, reduced, openingComplete, item.src, item.autoPlay, attempt]);
    useEffect(() => {
        if (mediaState !== 'loading')
            return;
        const timeout = setTimeout(() => setMediaState('delayed'), 15000);
        return () => clearTimeout(timeout);
    }, [mediaState, attempt]);
    const retry = () => { setFirstFrameReady(false); setManualPlay(false); setMediaState('loading'); setAttempt(value => value + 1); };
    const playManually = () => { videoRef.current?.play().catch(() => setManualPlay(true)); };
    return _jsxs(motion.div, { ref: layerRef, className: "testimonial-modal-layer", "data-lenis-prevent": true, initial: false, exit: { opacity: 1 }, transition: transition, children: [_jsx(motion.div, { className: "testimonial-modal-backdrop", "aria-hidden": "true", onClick: close, initial: { opacity: reduced ? 1 : 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: reduced ? 0 : .25 } }), _jsx("span", { className: "testimonial-modal-focus-guard", tabIndex: 0, "aria-hidden": "true", onFocus: () => focusInside(true) }), _jsxs("div", { ref: panelRef, className: "testimonial-modal-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": `${id}-title`, "aria-describedby": `${id}-description ${id}-instruction`, tabIndex: -1, style: { '--testimonial-video-ratio': aspectRatio }, children: [_jsx("p", { id: `${id}-instruction`, className: "testimonial-modal-instruction", children: "Pressione Escape ou clique no fundo da p\u00E1gina para fechar." }), _jsx(motion.div, { ref: headingRef, className: "testimonial-modal-heading", initial: { opacity: reduced ? 1 : 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: reduced ? 0 : .2 }, children: _jsxs("div", { children: [_jsx("p", { className: "testimonial-modal-eyebrow", children: item.preview ? 'Prévia de demonstração' : 'Histórias em vídeo' }), _jsx("h2", { id: `${id}-title`, children: item.title })] }) }), _jsx(motion.div, { className: "testimonial-modal-frame", layoutId: reduced ? undefined : `testimonial-video-${item.id}`, initial: false, animate: { opacity: 1 }, exit: { opacity: 0 }, onLayoutAnimationComplete: () => { if (isPresent)
                            setOpeningComplete(true); }, transition: transition, style: { borderRadius: 12, aspectRatio }, children: item.src ? _jsxs(_Fragment, { children: [_jsx("img", { className: "testimonial-modal-poster testimonial-modal-loading-cover", src: item.poster, alt: "", "aria-hidden": "true", decoding: "sync", loading: "eager", width: item.width, height: item.height, style: { objectPosition: item.position || '50% 35%' } }), _jsx("video", { ref: videoRef, src: item.src, className: "testimonial-modal-video", "data-ready": firstFrameReady && openingComplete, controls: true, playsInline: true, preload: "auto", "aria-label": item.title, tabIndex: 0, onPlaying: () => setManualPlay(false), onError: () => setMediaState('error'), children: (item.captions || []).map(caption => _jsx("track", { kind: "captions", src: caption.src, srcLang: caption.srcLang, label: caption.label, default: caption.default }, caption.srcLang)) }, attempt)] }) : _jsxs(_Fragment, { children: [_jsx("img", { className: "testimonial-modal-poster", src: item.poster, alt: "", width: "1280", height: "720", style: { objectPosition: item.modalPosition || '50% 15%' } }), _jsxs("div", { className: "testimonial-modal-empty", children: [_jsx("span", { className: "testimonial-modal-empty-icon", "aria-hidden": "true", children: _jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.4", children: [_jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "3" }), _jsx("path", { d: "m10 9 5 3-5 3Z" })] }) }), _jsx("strong", { children: "V\u00EDdeo a definir" }), _jsx("p", { children: "Este espa\u00E7o est\u00E1 pronto para receber o depoimento." })] })] }) }), _jsxs(motion.div, { ref: detailsRef, className: "testimonial-modal-details", initial: { opacity: reduced ? 1 : 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: reduced ? 0 : .2 }, children: [_jsx("p", { id: `${id}-description`, children: item.description || (item.preview ? 'Conteúdo de demonstração. O depoimento real será inserido aqui.' : 'Depoimento em vídeo.') }), item.preview && item.src && _jsx("p", { className: "testimonial-modal-demo", children: "V\u00EDdeo de demonstra\u00E7\u00E3o; n\u00E3o representa um depoimento de cliente." }), _jsxs("div", { className: "testimonial-modal-status", role: "status", "aria-live": "polite", children: [manualPlay && mediaState !== 'error' && _jsx("button", { type: "button", onClick: playManually, children: "Reproduzir v\u00EDdeo" }), mediaState === 'loading' && !manualPlay && _jsx("span", { children: "Carregando v\u00EDdeo\u2026" }), mediaState === 'delayed' && _jsxs("span", { children: ["O carregamento est\u00E1 demorando. ", _jsx("button", { type: "button", onClick: retry, children: "Tentar novamente" })] }), mediaState === 'error' && _jsxs("span", { children: ["N\u00E3o foi poss\u00EDvel carregar este v\u00EDdeo. ", _jsx("button", { type: "button", onClick: retry, children: "Tentar novamente" })] })] })] })] }), _jsx("span", { className: "testimonial-modal-focus-guard", tabIndex: 0, "aria-hidden": "true", onFocus: () => focusInside() })] });
}
export default function VideoTestimonialModal({ item, onClose }) {
    const [mounted, setMounted] = useState(false);
    const reduced = useSyncExternalStore(subscribeReduced, getReduced, serverReduced);
    useEffect(() => setMounted(true), []);
    if (!mounted)
        return null;
    return createPortal(_jsx(AnimatePresence, { children: item && _jsx(ModalPanel, { item: item, onClose: onClose, reduced: reduced }, item.id) }), document.body);
}
