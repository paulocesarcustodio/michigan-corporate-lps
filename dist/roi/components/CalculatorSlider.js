'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from 'react';
import { CALCULATOR_LIMITS, normalizeCalculatorInput } from '../lib/calculator-controls.js';
const FORMATS = {
    people: new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 }),
    cost: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }),
};
function CalculatorSlider({ id, field, label, value, onChange }) {
    const { min, max, step } = CALCULATOR_LIMITS[field];
    const amount = normalizeCalculatorInput(value, field);
    const currency = field === 'cost';
    const format = FORMATS[field];
    const update = raw => onChange(raw === '' ? '' : String(normalizeCalculatorInput(raw, field)));
    const valueText = format.format(amount) + (currency ? ' por colaborador ao ano' : ' colaboradores');
    return _jsxs("div", { className: "slider-field", children: [_jsx("label", { id: id + '-label', htmlFor: id, children: label }), _jsxs("div", { className: "slider-field-value", children: [currency && _jsx("span", { className: "slider-field-currency", "aria-hidden": "true", children: "R$" }), _jsx("input", { id: id, className: "slider-value-input", type: "number", min: min, max: max, step: step, inputMode: "numeric", value: value, style: { '--input-digits': Math.max(2, String(amount).length) }, onChange: event => update(event.target.value), onBlur: () => update(String(amount)), "aria-describedby": id + '-bounds' }), _jsx("span", { className: "slider-field-unit", "aria-hidden": "true", children: currency ? '/ ano' : 'pessoas' })] }), _jsx("input", { id: id + '-slider', className: "calc-slider", type: "range", min: min, max: max, step: step, value: amount, style: { '--range-progress': ((amount - min) / (max - min) * 100) + '%' }, onChange: event => update(event.target.value), "aria-labelledby": id + '-label', "aria-valuetext": valueText, "aria-describedby": id + '-bounds' }), _jsxs("div", { className: "slider-field-bounds", id: id + '-bounds', children: [_jsx("span", { children: format.format(min) }), _jsx("span", { children: format.format(max) })] })] });
}
export default memo(CalculatorSlider);
