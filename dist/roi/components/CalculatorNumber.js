'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import NumberFlow, { useCanAnimate } from '@number-flow/react';
import { memo } from 'react';
const FORMATS = {
    currency: { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 },
    count: { maximumFractionDigits: 0 },
    percent: { maximumFractionDigits: 0 },
    roi: { maximumFractionDigits: 0, signDisplay: 'exceptZero' },
};
const TRANSFORM = { duration: 500, easing: 'cubic-bezier(.23, 1, .32, 1)' };
const SPIN = { duration: 650, easing: 'cubic-bezier(.23, 1, .32, 1)' };
const OPACITY = { duration: 250, easing: 'ease-out' };
function displayValue(value, kind) {
    return Math.round(value * (kind === 'percent' || kind === 'roi' ? 100 : 1));
}
// NumberFlow is the same rolling-digit component used by the ROI Report reference.
function CalculatorNumber({ value, kind = 'count' }) {
    const animated = useCanAnimate();
    if (!Number.isFinite(value))
        return _jsx("span", { className: "calculator-number-unavailable", children: "\u2014" });
    const percentage = kind === 'percent' || kind === 'roi';
    return _jsx(NumberFlow, { className: "calculator-number", value: displayValue(value, kind), locales: "pt-BR", format: FORMATS[kind], suffix: percentage ? '%' : undefined, animated: animated, transformTiming: TRANSFORM, spinTiming: SPIN, opacityTiming: OPACITY });
}
// Compare the displayed integer, so floating-point noise and unchanged rates
// never restart the digit component or its layout measurements.
export default memo(CalculatorNumber, (previous, next) => previous.kind === next.kind && Object.is(displayValue(previous.value, previous.kind), displayValue(next.value, next.kind)));
