'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLayoutEffect } from 'react';
import { useLenis } from 'lenis/react';
import RoiSmoothScroll from '@michigan/corporate-lps/roi/SmoothScroll';
import { useCampaignReducedMotion } from './campaign-motion.js';
export { useLenis } from 'lenis/react';
function WheelPreference() {
    const lenis = useLenis();
    const reduced = useCampaignReducedMotion();
    useLayoutEffect(() => {
        if (!lenis || !reduced)
            return;
        // Lenis 1.3.26 still interpolates wheel events with respectReducedMotion alone.
        const previous = lenis.options.smoothWheel;
        lenis.options.smoothWheel = false;
        if (lenis.isScrolling === 'smooth') {
            lenis.scrollTo(lenis.actualScroll, { immediate: true, force: true });
        }
        return () => { lenis.options.smoothWheel = previous; };
    }, [lenis, reduced]);
    return null;
}
export function SmoothScroll({ children }) {
    return _jsxs(RoiSmoothScroll, { children: [_jsx(WheelPreference, {}), children] });
}
