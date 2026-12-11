'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
const LightRays = lazy(() => import('./LightRays'));
const Noise = lazy(() => import('./Noise'));
const Particles = lazy(() => import('./Particles'));
const heroParticleColors = ['#e5bb75', '#c9a65f', '#f0d5a1'];
class VisualFallback extends Component {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}
function useMotionSurface() {
    const ref = useRef(null);
    const [active, setActive] = useState(false);
    useEffect(() => {
        const node = ref.current;
        if (!node)
            return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let visible = false;
        const sync = () => setActive(visible && !document.hidden && !reduced.matches);
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        }, { rootMargin: '150px' });
        observer.observe(node);
        reduced.addEventListener('change', sync);
        document.addEventListener('visibilitychange', sync);
        return () => {
            observer.disconnect();
            reduced.removeEventListener('change', sync);
            document.removeEventListener('visibilitychange', sync);
        };
    }, []);
    return { ref, active };
}
export function HeroAtmosphere() {
    const { ref, active } = useMotionSurface();
    return (_jsxs("div", { ref: ref, className: "hero-atmosphere", "aria-hidden": "true", children: [_jsxs("div", { className: "hero-light-surface", children: [_jsx("div", { className: "stage-light-static" }), active && (_jsx(VisualFallback, { children: _jsx(Suspense, { fallback: null, children: _jsx(LightRays, { className: "hero-light-rays", raysOrigin: "top-right-diagonal", raysColor: "#e5bb75", raysSpeed: 0.8, lightSpread: 1.15, rayLength: 2.3, fadeDistance: 1.2, saturation: 0.8, followMouse: false, mouseInfluence: 0, noiseAmount: 0.025 }) }) }))] }), active && (_jsx(VisualFallback, { children: _jsx(Suspense, { fallback: null, children: _jsx("div", { className: "hero-noise", children: _jsx(Noise, { patternAlpha: 18, patternRefreshInterval: 6 }) }) }) })), active && (_jsx(VisualFallback, { children: _jsx(Suspense, { fallback: null, children: _jsx("div", { className: "hero-particles", children: _jsx(Particles, { particleCount: 200, particleSpread: 10, particleColors: heroParticleColors, speed: 0.18, particleBaseSize: 75, sizeRandomness: 0.65, alphaParticles: true, disableRotation: true, moveParticlesOnHover: false, pixelRatio: 1.5 }) }) }) }))] }));
}
