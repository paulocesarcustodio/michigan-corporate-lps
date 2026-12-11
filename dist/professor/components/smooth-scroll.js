'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Lenis from 'lenis';
export function SmoothScroll() {
    const router = useRouter();
    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            lerp: 0.1,
            smoothWheel: true,
            syncTouch: false,
            // Handle anchors once below, without the browser's competing hash jump.
            anchors: false,
            autoToggle: true,
            allowNestedScroll: true,
            respectReducedMotion: true,
        });
        let pendingFrame = 0;
        function onAnchorClick(event) {
            if (event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey)
                return;
            const link = event
                .composedPath()
                .find((node) => node instanceof HTMLAnchorElement);
            if (!link ||
                !link.href ||
                link.hasAttribute('download') ||
                (link.target && link.target !== '_self'))
                return;
            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin ||
                url.pathname !== window.location.pathname ||
                url.search !== window.location.search ||
                !url.hash)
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
            if (url.hash !== window.location.hash) {
                router.push(url.hash, { scroll: false });
            }
            const scrollToTarget = () => {
                if (!target.isConnected)
                    return;
                // The mobile menu releases its scroll lock after its closing animation.
                if (lenis.isStopped) {
                    pendingFrame = requestAnimationFrame(scrollToTarget);
                    return;
                }
                lenis.resize();
                lenis.scrollTo(target, {
                    duration: 1.1,
                    easing: (progress) => 1 - Math.pow(1 - progress, 3),
                    onComplete: () => {
                        const hadTabIndex = target.hasAttribute('tabindex');
                        if (!hadTabIndex)
                            target.setAttribute('tabindex', '-1');
                        target.focus({ preventScroll: true });
                        if (!hadTabIndex) {
                            target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
                        }
                    },
                });
            };
            pendingFrame = requestAnimationFrame(scrollToTarget);
        }
        document.addEventListener('click', onAnchorClick);
        return () => {
            document.removeEventListener('click', onAnchorClick);
            cancelAnimationFrame(pendingFrame);
            lenis.destroy();
        };
    }, [router]);
    return null;
}
