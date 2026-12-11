// Adapted from the official @scrimui/voice-waveform registry component.
'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
/* Bars animate with the same keyframe; the state picks the speed,
   opacity and color (color comes from the parent via currentColor). */
const DURATION = {
    idle: 0,
    listening: 1.1,
    recording: 0.8,
    speaking: 0.55,
};
const OPACITY = {
    idle: 0.3,
    listening: 0.7,
    recording: 1,
    speaking: 1,
};
/* ------------------------------------------------------------------ */
/* VoiceWaveform                                                       */
/* ------------------------------------------------------------------ */
export function VoiceWaveform({ state = 'idle', bars = 24, className = '', }) {
    const dur = DURATION[state];
    const opacity = OPACITY[state];
    return (_jsxs(_Fragment, { children: [_jsx("style", { children: `@keyframes aiui-wave{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}` }), _jsx("div", { className: `flex h-8 items-center gap-[2px] ${className}`, "aria-hidden": true, children: Array.from({ length: bars }).map((_, i) => {
                    /* static bell shape: center bars taller than the edges */
                    const t = i / Math.max(bars - 1, 1);
                    /* Rounded, not raw: a full-precision float lands in the SSR HTML as
                       scaleY(0.6943240406445356), and the browser hands it back to
                       hydration as scaleY(0.694324) — a mismatch React reports as an
                       error. Three decimals is well below a visible difference. */
                    const base = Number((0.3 + 0.7 * Math.sin(Math.PI * t)).toFixed(3));
                    return (_jsx("span", { className: "w-[3px] rounded-full bg-current", style: {
                            height: `${(base * (0.62 + ((i * 7) % 11) / 28) * 100).toFixed(2)}%`,
                            transform: `scaleY(${base})`,
                            transformOrigin: 'center',
                            animation: dur
                                ? `aiui-wave ${dur}s ease-in-out ${i * (dur / bars)}s infinite`
                                : 'none',
                            opacity,
                        } }, i));
                }) })] }));
}
