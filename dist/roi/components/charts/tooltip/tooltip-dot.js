"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
;
import { motion, useSpring, useTransform } from "motion/react";
import { useChartConfig } from "../chart-config-context.js";
import { chartCssVars } from "../chart-context.js";
const DEFAULT_HALO_SCALE = 2.6;
const DEFAULT_HALO_OPACITY = 0.3;
/** Entrance spring for the core + halo radius (position uses the tooltip spring). */
const HALO_SPRING = {
    type: "spring",
    stiffness: 420,
    damping: 28
};
function ringCornerRadius(halfExtent, cornerRadiusFraction) {
    const side = halfExtent * 2;
    return side * Math.max(0, Math.min(0.5, cornerRadiusFraction));
}
function AnimatedRingDot({ x, y, halfExtent, cornerRadiusFraction, fill, stroke, strokeWidth, springConfig }) {
    const { tooltipSpring } = useChartConfig();
    const effectiveSpring = springConfig ?? tooltipSpring;
    const animatedX = useSpring(x, effectiveSpring);
    const animatedY = useSpring(y, effectiveSpring);
    const side = halfExtent * 2;
    const rx = ringCornerRadius(halfExtent, cornerRadiusFraction);
    const rectX = useTransform(animatedX, (value) => value - halfExtent);
    const rectY = useTransform(animatedY, (value) => value - halfExtent);
    animatedX.set(x);
    animatedY.set(y);
    return (_jsx(motion.rect, { fill: fill, height: side, rx: rx, ry: rx, stroke: stroke, strokeWidth: strokeWidth, width: side, x: rectX, y: rectY }));
}
export function TooltipDot({ x, y, visible, color, size = 5, strokeColor = chartCssVars.background, strokeWidth, haloScale = DEFAULT_HALO_SCALE, haloOpacity = DEFAULT_HALO_OPACITY, variant = "dot", cornerRadiusFraction = 0.25, springConfig, animate = true }) {
    const { tooltipSpring } = useChartConfig();
    const effectiveSpring = springConfig ?? tooltipSpring;
    const animatedX = useSpring(x, effectiveSpring);
    const animatedY = useSpring(y, effectiveSpring);
    const isRing = variant === "ring";
    if (animate && !isRing) {
        animatedX.set(x);
        animatedY.set(y);
    }
    if (!visible) {
        return null;
    }
    if (isRing) {
        const ringStrokeWidth = strokeWidth ?? 1.5;
        if (animate) {
            return (_jsx(AnimatedRingDot, { cornerRadiusFraction: cornerRadiusFraction, fill: "transparent", halfExtent: size, springConfig: springConfig, stroke: color, strokeWidth: ringStrokeWidth, x: x, y: y }));
        }
        const side = size * 2;
        const rx = ringCornerRadius(size, cornerRadiusFraction);
        return (_jsx("rect", { fill: "transparent", height: side, rx: rx, ry: rx, stroke: color, strokeWidth: ringStrokeWidth, width: side, x: x - size, y: y - size }));
    }
    const outlineWidth = strokeWidth ?? 0;
    const outline = outlineWidth > 0
        ? { stroke: strokeColor, strokeWidth: outlineWidth }
        : undefined;
    const haloRadius = Math.max(0, size * haloScale);
    const showHalo = haloRadius > size && haloOpacity > 0;
    if (!animate) {
        return (_jsxs("g", { children: [showHalo && (_jsx("circle", { cx: x, cy: y, fill: color, fillOpacity: haloOpacity, r: haloRadius })), _jsx("circle", { cx: x, cy: y, fill: color, r: size, ...outline })] }));
    }
    return (_jsxs("g", { children: [showHalo && (_jsx(motion.circle, { animate: { r: haloRadius }, cx: animatedX, cy: animatedY, fill: color, fillOpacity: haloOpacity, initial: { r: size }, transition: HALO_SPRING })), _jsx(motion.circle, { animate: { r: size }, cx: animatedX, cy: animatedY, fill: color, initial: { r: size * 0.5 }, transition: HALO_SPRING, ...outline })] }));
}
TooltipDot.displayName = "TooltipDot";
export default TooltipDot;
