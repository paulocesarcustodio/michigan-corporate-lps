'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
// Independently authored from the public demo; no gated source is used.
export default function AgendaTimeline({ children }) {
    const root = useRef(null);
    useEffect(() => {
        const element = root.current;
        const moments = [...element.querySelectorAll('.agenda-moment')];
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        let inView = true;
        let caseInView = false;
        function syncCaseMotion() {
            element.dataset.caseMotion = caseInView && !document.hidden && !preference.matches ? 'running' : 'paused';
        }
        function update() {
            frame = 0;
            // Entrance motion must not shift the progress trigger's geometry.
            const bounds = element.parentElement.getBoundingClientRect();
            const positions = moments.map(item => {
                const marker = item.querySelector('.agenda-marker');
                return item.offsetTop + marker.offsetTop + marker.offsetHeight / 2;
            });
            const length = positions.at(-1) - positions[0];
            const readingLine = window.innerHeight * .62;
            const progress = preference.matches ? 1 : Math.max(0, Math.min(1, (readingLine - bounds.top - positions[0]) / Math.max(1, length)));
            element.style.setProperty('--timeline-length', `${length}px`);
            element.style.setProperty('--timeline-start', `${positions[0]}px`);
            element.style.setProperty('--timeline-progress', progress);
            element.dataset.motion = preference.matches ? 'static' : 'scroll';
            moments.forEach((item, index) => {
                const top = bounds.top + positions[index];
                // Line, marker, text and badge use the same crossing point in both directions.
                item.dataset.reached = String(preference.matches || top <= readingLine);
            });
            element.dataset.enhanced = 'true';
            syncCaseMotion();
        }
        function schedule() {
            if (!frame && inView && !document.hidden)
                frame = requestAnimationFrame(update);
        }
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView)
                schedule();
        }, { rootMargin: '100px 0px' });
        const resizeObserver = new ResizeObserver(schedule);
        const caseObserver = new IntersectionObserver(([entry]) => {
            caseInView = entry.isIntersecting;
            syncCaseMotion();
        });
        const caseLabel = element.querySelector('.agenda-case-label');
        if (caseLabel)
            caseObserver.observe(caseLabel);
        function onVisibilityChange() {
            syncCaseMotion();
            schedule();
        }
        observer.observe(element);
        resizeObserver.observe(element);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        element.addEventListener('animationend', schedule);
        document.addEventListener('visibilitychange', onVisibilityChange);
        preference.addEventListener('change', update);
        update();
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            resizeObserver.disconnect();
            caseObserver.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            element.removeEventListener('animationend', schedule);
            document.removeEventListener('visibilitychange', onVisibilityChange);
            preference.removeEventListener('change', update);
        };
    }, []);
    return (_jsxs("div", { className: "agenda-timeline", ref: root, children: [_jsx("div", { className: "agenda-track", "aria-hidden": "true", children: _jsx("span", {}) }), children] }));
}
