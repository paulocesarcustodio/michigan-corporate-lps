// Round the padded amount to roughly five readable 1/2/5 tick intervals.
// The limit itself can therefore be 250,000 instead of jumping to 500,000.
export function investmentScale(value) {
    if (!Number.isFinite(value) || value <= 0)
        return 1;
    const padded = Math.min(value * 1.1, Number.MAX_VALUE);
    const desiredStep = Math.max(padded / 5, Number.MIN_VALUE);
    const magnitude = Math.max(10 ** Math.floor(Math.log10(desiredStep)), Number.MIN_VALUE);
    const fraction = desiredStep / magnitude;
    const multiplier = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
    const step = magnitude * multiplier;
    const rounded = Math.ceil(padded / step) * step;
    // Floating-point extremes may overflow rounding or lose the padding.
    return Math.min(Number.MAX_VALUE, Math.max(value, rounded));
}
export function ringProgress(value, maximum) {
    if (!Number.isFinite(value) || !Number.isFinite(maximum) || value <= 0 || maximum <= 0)
        return 0;
    return Math.min(1, value / maximum);
}
