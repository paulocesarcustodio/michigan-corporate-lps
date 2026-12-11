'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
export default function AnimatedArtwork({ children, className = '', label }) {
    const element = useRef(null);
    const [motion, setMotion] = useState('paused');
    useEffect(() => {
        const target = element.current;
        if (!target)
            return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        const syncMotion = () => {
            setMotion(reducedMotion.matches ? 'static' : visible && !document.hidden ? 'running' : 'paused');
        };
        const observer = new IntersectionObserver(entries => {
            const entry = entries.find(item => item.target === target);
            if (!entry)
                return;
            visible = entry.isIntersecting && entry.intersectionRatio > 0;
            syncMotion();
        }, { threshold: 0 });
        observer.observe(target);
        document.addEventListener('visibilitychange', syncMotion);
        reducedMotion.addEventListener('change', syncMotion);
        syncMotion();
        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', syncMotion);
            reducedMotion.removeEventListener('change', syncMotion);
        };
    }, []);
    return (_jsx("div", { ref: element, className: `audience-artwork ${className}`, "aria-hidden": "true", "data-artwork": label, "data-motion": motion, children: children }));
}
