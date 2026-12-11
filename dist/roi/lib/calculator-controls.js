export const CALCULATOR_LIMITS = Object.freeze({
    people: Object.freeze({ min: 1, max: 1000, step: 1 }),
    cost: Object.freeze({ min: 0, max: 100000, step: 1 }),
});
// Both typing and dragging use the same bounds and whole-number values.
export function normalizeCalculatorInput(raw, field) {
    const { min, max } = CALCULATOR_LIMITS[field];
    const parsed = Number(raw);
    if (!Number.isFinite(parsed))
        return min;
    return Math.min(max, Math.max(min, Math.round(parsed)));
}
