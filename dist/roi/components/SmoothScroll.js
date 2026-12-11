'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
const options = {
    autoRaf: true,
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
    autoToggle: true,
    allowNestedScroll: true,
    respectReducedMotion: true,
};
function AnchorScroll() {
    const lenis = useLenis();
    useEffect(() => {
        if (!lenis)
            return;
        function onClick(event) {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
                return;
            const link = event.composedPath().find(node => node instanceof HTMLAnchorElement);
            if (!link?.href || link.hasAttribute('download') || (link.target && link.target !== '_self'))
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
            if (url.hash !== location.hash)
                history.pushState(null, '', url.hash);
            lenis.resize();
            lenis.scrollTo(target, {
                offset: -(parseFloat(getComputedStyle(target).scrollMarginTop) || 0),
                duration: 1.1,
                easing: progress => 1 - Math.pow(1 - progress, 3),
                onComplete: () => {
                    if (!target.isConnected)
                        return;
                    const hadTabIndex = target.hasAttribute('tabindex');
                    if (!hadTabIndex)
                        target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                    if (!hadTabIndex)
                        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
                },
            });
        }
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [lenis]);
    return null;
}
export default function SmoothScroll({ children }) {
    return _jsxs(ReactLenis, { root: true, options: options, children: [_jsx(AnchorScroll, {}), children] });
}
