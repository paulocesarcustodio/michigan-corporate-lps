'use client';

import { memo } from 'react';
import { CALCULATOR_LIMITS, normalizeCalculatorInput } from '../lib/calculator-controls';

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

  return <div className="slider-field">
    <label id={id + '-label'} htmlFor={id}>{label}</label>
    <div className="slider-field-value">
      {currency && <span className="slider-field-currency" aria-hidden="true">R$</span>}
      <input
        id={id}
        className="slider-value-input"
        type="number"
        min={min}
        max={max}
        step={step}
        inputMode="numeric"
        value={value}
        style={{ '--input-digits': Math.max(2, String(amount).length) }}
        onChange={event => update(event.target.value)}
        onBlur={() => update(String(amount))}
        aria-describedby={id + '-bounds'}
      />
      <span className="slider-field-unit" aria-hidden="true">{currency ? '/ ano' : 'pessoas'}</span>
    </div>
    <input
      id={id + '-slider'}
      className="calc-slider"
      type="range"
      min={min}
      max={max}
      step={step}
      value={amount}
      style={{ '--range-progress': ((amount - min) / (max - min) * 100) + '%' }}
      onChange={event => update(event.target.value)}
      aria-labelledby={id + '-label'}
      aria-valuetext={valueText}
      aria-describedby={id + '-bounds'}
    />
    <div className="slider-field-bounds" id={id + '-bounds'}>
      <span>{format.format(min)}</span>
      <span>{format.format(max)}</span>
    </div>
  </div>;
}

export default memo(CalculatorSlider);
