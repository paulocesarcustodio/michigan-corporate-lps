'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import AgendaTimeline from './AgendaTimeline.js';
export default function AgendaEntrance({ intro, children }) {
    const root = useRef(null);
    const [prepared, setPrepared] = useState(false);
    const [mounted, setMounted] = useState(false);
    useLayoutEffect(() => {
        const element = root.current;
        // Measure the stationary wrapper so the heading's entrance cannot move its trigger.
        const title = element.querySelector('.agenda-title-anchor');
        let activated = false;
        let disposed = false;
        let frame = 0;
        setPrepared(true);
        function update() {
            frame = 0;
            if (activated)
                return;
            const bounds = title.getBoundingClientRect();
            const center = bounds.top + bounds.height / 2;
            if (center <= innerHeight * .85)
                element.dataset.introVisible = 'true';
            if (center <= innerHeight * .5) {
                activated = true;
                element.dataset.introVisible = 'true';
                setMounted(true);
            }
        }
        function schedule() {
            if (!disposed && !activated && !frame)
                frame = requestAnimationFrame(update);
        }
        const resizeObserver = new ResizeObserver(schedule);
        resizeObserver.observe(title);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('pageshow', schedule);
        document.fonts.ready.then(schedule);
        update();
        return () => {
            disposed = true;
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            window.removeEventListener('pageshow', schedule);
        };
    }, []);
    return (_jsxs("div", { className: "agenda-entrance", ref: root, "data-prepared": prepared ? 'true' : undefined, "data-timeline-mounted": mounted ? 'true' : 'false', children: [intro, _jsxs("div", { className: "agenda-stage", children: [_jsxs("div", { className: "agenda-timeline-reserve", "aria-hidden": mounted ? 'true' : undefined, inert: mounted, children: [_jsx("div", { className: "agenda-track", "aria-hidden": "true", children: _jsx("span", {}) }), children] }), mounted && _jsx(AgendaTimeline, { children: children })] })] }));
}
