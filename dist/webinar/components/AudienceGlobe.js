'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Adapted from Magic UI's Globe (Cobe): decorative use, viewport lifecycle,
// reduced motion and a static fallback when WebGL is unavailable.
import { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
const CONFIG = {
    width: 480,
    height: 480,
    devicePixelRatio: 2,
    phi: 0.5,
    theta: 0.22,
    dark: 1,
    diffuse: 1.2,
    mapSamples: 14000,
    mapBrightness: 5,
    baseColor: [0.55, 0.62, 0.74],
    markerColor: [0.89, 0.72, 0.43],
    glowColor: [0.12, 0.18, 0.32],
    markers: [
        { location: [-23.55, -46.63], size: 0.075 },
        { location: [40.71, -74], size: 0.055 },
        { location: [51.51, -0.12], size: 0.055 },
        { location: [35.68, 139.69], size: 0.055 },
        { location: [1.35, 103.82], size: 0.05 },
    ],
    onRender: () => { },
};
export default function AudienceGlobe() {
    const rootRef = useRef(null);
    const canvasRef = useRef(null);
    const [reducedMotion, setReducedMotion] = useState(true);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const syncPreference = () => setReducedMotion(preference.matches);
        syncPreference();
        preference.addEventListener('change', syncPreference);
        return () => preference.removeEventListener('change', syncPreference);
    }, []);
    useEffect(() => {
        const canvas = canvasRef.current;
        const root = rootRef.current;
        if (!canvas || !root)
            return;
        if (reducedMotion) {
            root.dataset.motion = 'static';
            return;
        }
        let phi = 0.5;
        let size = canvas.offsetWidth;
        let lastTime = 0;
        let inView = false;
        let sizeChanged = true;
        let failed = false;
        let globe;
        const observer = new ResizeObserver(() => {
            const nextSize = canvas.offsetWidth;
            if (nextSize === size)
                return;
            size = nextSize;
            sizeChanged = true;
            globe?.resize();
        });
        function syncActivity() {
            const active = inView && !document.hidden;
            lastTime = 0;
            if (active && !globe && !failed) {
                try {
                    globe = createGlobe(canvas, {
                        ...CONFIG,
                        width: size * 2,
                        height: size * 2,
                        onRender: (state) => {
                            const now = performance.now();
                            if (lastTime)
                                phi += Math.min(now - lastTime, 40) * 0.00012;
                            lastTime = now;
                            state.phi = phi;
                            if (sizeChanged) {
                                state.width = size * 2;
                                state.height = size * 2;
                                sizeChanged = false;
                            }
                        },
                    });
                    setReady(true);
                }
                catch {
                    failed = true;
                    setReady(false);
                }
            }
            // Retain the WebGL context and shaders when leaving the viewport.
            // Returning to the card resumes rotation instead of recompiling it.
            globe?.toggle(active);
            root.dataset.motion = failed ? 'static' : active ? 'running' : 'paused';
        }
        const visibilityObserver = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            syncActivity();
        }, { rootMargin: '120px' });
        visibilityObserver.observe(root);
        observer.observe(canvas);
        document.addEventListener('visibilitychange', syncActivity);
        return () => {
            observer.disconnect();
            visibilityObserver.disconnect();
            document.removeEventListener('visibilitychange', syncActivity);
            globe?.destroy();
            setReady(false);
        };
    }, [reducedMotion]);
    return (_jsxs("div", { ref: rootRef, className: "audience-globe", "aria-hidden": "true", children: [_jsxs("svg", { className: "audience-globe-fallback", viewBox: "0 0 240 240", style: { opacity: ready ? 0 : 1 }, children: [_jsx("circle", { cx: "120", cy: "120", r: "92", fill: "#111f3b", stroke: "#c5a36580" }), _jsxs("g", { fill: "none", stroke: "#c5a36555", strokeWidth: "0.8", children: [_jsx("ellipse", { cx: "120", cy: "120", rx: "50", ry: "92" }), _jsx("ellipse", { cx: "120", cy: "120", rx: "20", ry: "92" }), _jsx("ellipse", { cx: "120", cy: "120", rx: "92", ry: "34" }), _jsx("ellipse", { cx: "120", cy: "120", rx: "92", ry: "67" }), _jsx("path", { d: "M28 120h184M120 28v184" })] }), _jsxs("g", { fill: "#dfbb77", children: [_jsx("circle", { cx: "78", cy: "163", r: "4" }), _jsx("circle", { cx: "143", cy: "77", r: "3" }), _jsx("circle", { cx: "186", cy: "126", r: "3" })] })] }), _jsx("canvas", { ref: canvasRef, style: { opacity: ready ? 1 : 0 } })] }));
}
