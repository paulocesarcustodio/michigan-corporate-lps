// Adapted from Hairline UI · pricing-toggle · MIT License
// Copyright (c) 2026 Hairline UI · https://hairlineui.com/license#components
// Full license: public/assets/vendor/hairline-ui-LICENSE.txt
'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
// Preserve the reference's measured pill and its slightly overshooting slide.
export default function PricingToggle({ value, onValueChange, options, label, describedBy }) {
    const refs = useRef([]);
    const [thumb, setThumb] = useState({ left: 0, width: 0, ready: false });
    const active = Math.max(0, options.findIndex(option => option.value === value));
    useLayoutEffect(() => {
        const measure = () => {
            const element = refs.current[active];
            if (!element)
                return;
            const left = element.offsetLeft;
            const width = element.offsetWidth;
            setThumb(previous => previous.left === left && previous.width === width
                ? previous : { left, width, ready: previous.width > 0 });
        };
        measure();
        const observer = new ResizeObserver(measure);
        refs.current.forEach(element => element && observer.observe(element));
        return () => observer.disconnect();
    }, [active, options]);
    const onKeyDown = event => {
        let next;
        if (event.key === 'Home')
            next = 0;
        else if (event.key === 'End')
            next = options.length - 1;
        else if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
            next = (active + 1) % options.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
            next = (active - 1 + options.length) % options.length;
        else
            return;
        event.preventDefault();
        onValueChange(options[next].value);
        refs.current[next]?.focus({ preventScroll: true });
    };
    return _jsxs("div", { className: "pricing-toggle", "data-ready": thumb.width > 0, role: "radiogroup", "aria-label": label, "aria-describedby": describedBy, onKeyDown: onKeyDown, children: [_jsx("span", { className: "pricing-toggle-thumb", "data-ready": thumb.ready, "aria-hidden": "true", style: { width: thumb.width, transform: 'translateX(' + thumb.left + 'px)' } }), options.map((option, index) => _jsx("button", { ref: element => { refs.current[index] = element; }, className: "pricing-toggle-option", type: "button", role: "radio", "aria-checked": index === active, tabIndex: index === active ? 0 : -1, onClick: () => onValueChange(option.value), children: option.label }, option.value))] });
}
