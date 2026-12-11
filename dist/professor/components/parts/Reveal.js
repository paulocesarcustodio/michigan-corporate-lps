'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef } from "react";
export function Reveal({ children, className = '', delay = 0, }) {
    const ref = useRef(null);
    useEffect(() => {
        const node = ref.current;
        if (!node ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !('IntersectionObserver' in window))
            return;
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight)
            return;
        node.dataset.reveal = 'pending';
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                node.dataset.reveal = 'visible';
                observer.disconnect();
            }
        }, { threshold: 0.08 });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);
    return (_jsx("div", { ref: ref, className: className, style: { transitionDelay: `${delay}ms` }, children: children }));
}
