'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { animate } from 'motion';
import { useReducedMotion } from 'motion/react';
export default function CountUp({ value, delay = 0 }) {
    const [display, setDisplay] = useState(0);
    const node = useRef(null);
    const played = useRef(false);
    const reduced = useReducedMotion();
    useEffect(() => {
        if (reduced || played.current) {
            setDisplay(value);
            played.current = true;
            return;
        }
        let animation;
        const observer = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting || played.current)
                return;
            played.current = true;
            observer.disconnect();
            animation = animate(0, value, {
                duration: 1.4, delay: .25 + delay, ease: [0.33, 1, 0.68, 1],
                onUpdate: number => setDisplay(Math.round(number)),
            });
        }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
        observer.observe(node.current.closest('.stat'));
        return () => { observer.disconnect(); animation?.stop(); };
    }, [value, delay, reduced]);
    return _jsx("span", { ref: node, className: "num", "data-to": value, "data-counted": played.current || undefined, style: { minWidth: `${String(value).length * .62}em`, display: 'inline-block' }, children: display });
}
