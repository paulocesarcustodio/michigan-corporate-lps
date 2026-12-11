import Lenis from 'lenis';
import { createScope } from './scope.js';
export function mountSmoothScroll() {
    const scope = createScope();
    const lenis = new Lenis({
        autoRaf: true, lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: false,
        autoToggle: true, allowNestedScroll: true, respectReducedMotion: true,
    });
    window.webinarScroll = lenis;
    let pendingFrame = 0;
    function focusTarget(target) {
        const hadTabIndex = target.hasAttribute('tabindex');
        if (!hadTabIndex)
            target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (!hadTabIndex)
            scope.listen(target, 'blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    function scrollToTarget(target) {
        if (!target.isConnected)
            return;
        if (lenis.isStopped) {
            pendingFrame = requestAnimationFrame(() => scrollToTarget(target));
            return;
        }
        lenis.resize();
        lenis.scrollTo(target, {
            duration: 1.1,
            easing: progress => 1 - Math.pow(1 - progress, 3),
            onComplete: () => focusTarget(target),
        });
    }
    function onAnchorClick(event) {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
        const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
        if (!link || !link.href || link.hasAttribute('download') || (link.target && link.target !== '_self'))
            return;
        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash)
            return;
        let id;
        try {
            id = decodeURIComponent(url.hash.slice(1));
        }
        catch {
            return;
        }
        const target = document.getElementById(id);
        if (!target)
            return;
        event.preventDefault();
        cancelAnimationFrame(pendingFrame);
        if (url.hash !== location.hash)
            history.pushState(null, '', url.hash);
        pendingFrame = requestAnimationFrame(() => scrollToTarget(target));
    }
    scope.listen(document, 'click', onAnchorClick);
    scope.listen(window, 'pagehide', () => {
        document.removeEventListener('click', onAnchorClick);
        cancelAnimationFrame(pendingFrame);
        lenis.destroy();
    }, { once: true });
    scope.add(() => { if (window.webinarScroll === lenis)
        delete window.webinarScroll; });
    return () => scope.dispose();
}
