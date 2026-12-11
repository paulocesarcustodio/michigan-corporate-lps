'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { Reveal } from '@michigan/corporate-lps/professor/parts/Reveal';
export function SectionReveal({ children, className = '', delay = 0 }) {
    return _jsx(Reveal, { className: `corporate-section-reveal ${className}`.trim(), delay: delay, children: children });
}
