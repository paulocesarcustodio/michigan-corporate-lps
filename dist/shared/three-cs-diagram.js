'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { threeCsChoices } from './three-cs-choices.js';
import { motion } from 'motion/react';
import { campaignEase, useCampaignReducedMotion } from './campaign-motion.js';
const nodes = [[130, 40], [40, 204], [220, 204]];
const outline = nodes.map(([x, y]) => x + ',' + y).join(' ');
export function ThreeCsDiagram({ selected = -1, highlighted = selected, onChoose, className = '' }) {
    const interactive = typeof onChoose === 'function';
    const reduced = useCampaignReducedMotion();
    const transition = { duration: reduced ? 0 : .24, ease: campaignEase };
    return (_jsxs("svg", { viewBox: "0 0 260 244", className: `corporate-three-cs ${className}`.trim(), role: interactive ? 'group' : 'img', "aria-label": "Clareza, confian\u00E7a e convencimento", children: [_jsx("polygon", { points: outline, fill: "rgba(201,163,92,.08)", stroke: "rgba(226,196,131,.45)", strokeWidth: "3" }), threeCsChoices.map(({ name }, i) => {
                const [x, y] = nodes[i];
                const active = highlighted === i;
                const radius = active ? 36 : 30;
                const stroke = active || highlighted < 0 ? '#e2c483' : 'rgba(233,236,244,.35)';
                return (_jsxs("g", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, "aria-label": interactive ? name : undefined, "aria-pressed": interactive ? selected === i : undefined, onClick: interactive ? () => onChoose(i) : undefined, onKeyDown: interactive ? event => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            onChoose(i);
                        }
                    } : undefined, children: [_jsx("circle", { className: "three-cs-ring", cx: x, cy: y, r: radius + 4 }), _jsx(motion.circle, { cx: x, cy: y, initial: false, strokeWidth: "3", transition: transition, animate: { r: radius, fill: active ? '#c9a35c' : '#13204a', stroke } }), _jsx("text", { x: x, y: y + 11, textAnchor: "middle", fontSize: active ? 34 : 30, fill: active ? '#141a2e' : highlighted < 0 ? '#e2c483' : '#aeb7cc', children: "C" })] }, name));
            })] }));
}
