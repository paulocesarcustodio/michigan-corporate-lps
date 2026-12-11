'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useEffect, useId, useMemo, useRef, useState } from 'react';
const LINE_SPACING = 10;
const CROP_WAVE_LENGTH = 14;
const CROP_WAVE_AMPLITUDE = 8;
const CROP_INSET = 10;
const CROP_FADE_DEPTH = 26;
const FADE_STOPS = [0, 0.25, 0.5, 0.75, 1];
function cropDepth(coordinate) {
    const phase = coordinate * Math.PI * 2;
    const irregularWave = Math.sin(phase / CROP_WAVE_LENGTH) * 0.6
        + Math.sin(phase / 37 + 1.35) * 0.25
        + Math.sin(phase / 61 + 0.7) * 0.15;
    return CROP_INSET + irregularWave * CROP_WAVE_AMPLITUDE;
}
function fadeOpacity(distance, depth) {
    const progress = Math.max(0, Math.min(1, distance / depth));
    return progress * progress * (3 - 2 * progress);
}
/** Straight diagonals meet a rippled crop, with a continuous fade along each tip. */
export const PartnerClientHatch = memo(function PartnerClientHatch({ slotIndex }) {
    const svgRef = useRef(null);
    const gradientPrefix = useId().replace(/:/g, '');
    const [size, setSize] = useState({
        width: 240, height: 124, columns: 5, overhang: 16,
        originX: slotIndex % 5 * 240, originY: Math.floor(slotIndex / 5) * 124,
    });
    useEffect(() => {
        const svg = svgRef.current;
        if (!svg)
            return;
        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            if (width <= 0 || height <= 0)
                return;
            const styles = getComputedStyle(svg);
            const columns = Number.parseInt(styles.getPropertyValue('--client-grid-columns'), 10) || 5;
            const overhang = Number.parseFloat(styles.getPropertyValue('--client-hatch-overhang')) || 32;
            const slotBounds = svg.getBoundingClientRect();
            const gridBounds = svg.closest('[data-logo-row]')?.getBoundingClientRect();
            const originX = gridBounds ? slotBounds.left - gridBounds.left : slotIndex % columns * width;
            const originY = gridBounds ? slotBounds.top - gridBounds.top : Math.floor(slotIndex / columns) * height;
            setSize((current) => current.width === width && current.height === height
                && current.columns === columns && current.overhang === overhang
                && current.originX === originX && current.originY === originY
                ? current
                : { width, height, columns, overhang, originX, originY });
        });
        observer.observe(svg);
        return () => observer.disconnect();
    }, [slotIndex]);
    const { width, height, columns, overhang, originX, originY } = size;
    const lines = useMemo(() => {
        const edges = {
            top: slotIndex < columns,
            bottom: slotIndex >= 15 - columns,
            left: slotIndex % columns === 0,
            right: slotIndex % columns === columns - 1,
        };
        const left = edges.left ? -overhang : 0;
        const top = edges.top ? -overhang : 0;
        const right = width + (edges.right ? overhang : 0);
        const bottom = height + (edges.bottom ? overhang : 0);
        // Every slot samples one shared pattern, so adjacent hatches join exactly.
        const originOffset = originX + originY;
        const firstLine = Math.ceil((left + top + originOffset) / LINE_SPACING);
        const lastLine = Math.floor((right + bottom + originOffset) / LINE_SPACING);
        const centerOffset = (width + height) / 2;
        const maxDistance = Math.max(Math.abs(firstLine * LINE_SPACING - originOffset - centerOffset), Math.abs(lastLine * LINE_SPACING - originOffset - centerOffset)) / LINE_SPACING;
        const fadeDepth = Math.min(CROP_FADE_DEPTH, Math.max(12, overhang - CROP_INSET));
        return Array.from({ length: lastLine - firstLine + 1 }, (_, index) => {
            const globalOffset = (firstLine + index) * LINE_SPACING;
            const offset = globalOffset - originOffset;
            const startX = Math.max(left, offset - bottom);
            const startY = Math.min(bottom, offset - left);
            const endX = Math.min(right, offset - top);
            const endY = Math.max(top, offset - right);
            if (endX - startX < 1)
                return null;
            // Apply the outer fade even when a line ends at an internal cell seam.
            // One crop depth per global line prevents repeated opacity dips along it.
            const distances = [];
            if (edges.left) {
                const boundary = left + cropDepth(globalOffset - originX - left);
                distances.push([startX - boundary, endX - boundary]);
            }
            if (edges.top) {
                const boundary = top + cropDepth(globalOffset - originY - top);
                distances.push([startY - boundary, endY - boundary]);
            }
            if (edges.right) {
                const boundary = right - cropDepth(globalOffset - originX - right);
                distances.push([boundary - startX, boundary - endX]);
            }
            if (edges.bottom) {
                const boundary = bottom - cropDepth(globalOffset - originY - bottom);
                distances.push([boundary - startY, boundary - endY]);
            }
            const stopOffsets = new Set([0, 1]);
            for (const [start, end] of distances) {
                for (const progress of FADE_STOPS) {
                    const stopOffset = (progress * fadeDepth - start) / (end - start);
                    if (stopOffset > 0 && stopOffset < 1)
                        stopOffsets.add(stopOffset);
                }
            }
            const stops = [...stopOffsets].sort((a, b) => a - b).map((stopOffset) => ({
                offset: stopOffset,
                opacity: distances.reduce((opacity, [start, end]) => opacity * fadeOpacity(start + (end - start) * stopOffset, fadeDepth), 1),
            }));
            if (stops.every(({ opacity }) => opacity === 0))
                return null;
            const distanceFromCenter = Math.abs(offset - centerOffset) / LINE_SPACING;
            return {
                globalOffset, startX, startY, endX, endY, stops,
                hasFade: stops.some(({ opacity }) => opacity < 1),
                drawDelay: distanceFromCenter * 7,
                eraseDelay: (maxDistance - distanceFromCenter) * 5,
            };
        }).filter((line) => line !== null);
    }, [width, height, columns, overhang, originX, originY, slotIndex]);
    return (_jsx("svg", { ref: svgRef, className: "partner-client-hatch", viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: "none", "aria-hidden": "true", focusable: "false", fill: "none", children: lines.map((line) => {
            const { globalOffset, startX, startY, endX, endY, hasFade, stops } = line;
            const gradientId = `${gradientPrefix}-tip-${globalOffset}`;
            return (_jsxs("g", { children: [hasFade && (_jsx("defs", { children: _jsx("linearGradient", { id: gradientId, gradientUnits: "userSpaceOnUse", x1: startX, y1: startY, x2: endX, y2: endY, children: stops.map(({ offset, opacity }) => (_jsx("stop", { offset: Number(offset.toFixed(6)), stopOpacity: Number(opacity.toFixed(6)) }, offset))) }) })), _jsx("path", { "data-hatch-line": true, d: `M${startX} ${startY}L${endX} ${endY}`, pathLength: 1, vectorEffect: "non-scaling-stroke", stroke: hasFade ? `url(#${gradientId})` : undefined, style: {
                            '--hatch-draw-delay': `${line.drawDelay}ms`,
                            '--hatch-erase-delay': `${line.eraseDelay}ms`,
                        } })] }, globalOffset));
        }) }));
});
