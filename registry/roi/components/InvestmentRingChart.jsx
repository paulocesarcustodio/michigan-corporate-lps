'use client';

// Adapted from Bklit UI RingChart / Ring (MIT, Copyright (c) 2026 uixmat).
// Attribution and full license: public/assets/vendor/bklit-ring-chart-LICENSE.md.
import { useLayoutEffect, useRef } from 'react';
import { arc as arcGenerator } from '@visx/shape';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { formatCurrency, formatPercentage } from '../lib/calculator';
import { ringProgress } from '../lib/investment-chart';
import { ROLL_MS } from '../lib/result-animation';
import { AnimatedNumber } from './ResultAnimation';

export const INVESTMENT_CATEGORIES = [
  { key: 'converted', label: 'Virou uso do inglês no trabalho', shortLabel: 'Aplicado', color: 'var(--s-conv)' },
  { key: 'unused', label: 'Concluído, sem aplicação', shortLabel: 'Sem uso', color: 'var(--s-naoapl)' },
  { key: 'dropout', label: 'Perdido com evasão', shortLabel: 'Evasão', color: 'var(--s-evasao)' },
];

// Bklit's concentric arc geometry and static hit bands. A persistent MotionValue
// also animates subsequent data updates, using the calculator's shared timeline.
function arcPath(innerRadius, outerRadius, progress, cornerRadius = 4) {
  if (progress <= 0) return '';
  const generator = arcGenerator({ innerRadius, outerRadius, cornerRadius });
  return generator({ startAngle: 0, endAngle: Math.PI * 2 * progress }) || '';
}

function Ring({ index, value, maximum, transition, hoveredIndex, onHoverChange, onFocusChange, onSelect, onDismiss, tooltipId, investment }) {
  const progress = ringProgress(value, maximum);
  const currentProgress = useMotionValue(progress);
  const previousMaximum = useRef(maximum);
  const pointerType = useRef(null);
  const innerRadius = 43 + index * 12;
  const outerRadius = innerRadius + 8;
  const path = useTransform(currentProgress, latest => arcPath(innerRadius, outerRadius, latest));
  const { phase, revision, reduced } = transition;
  useLayoutEffect(() => {
    const scaleChanged = previousMaximum.current !== maximum;
    previousMaximum.current = maximum;
    if (phase === 'pulse' && !reduced && !document.hidden) return;
    if (reduced || (phase === 'idle' && !scaleChanged) || document.hidden) {
      currentProgress.set(progress);
      return;
    }
    const animation = animate(currentProgress, progress, { duration: ROLL_MS / 1000, ease: [.22, 1, .36, 1] });
    return () => animation.stop();
  }, [currentProgress, progress, maximum, phase, revision, reduced]);
  const highlighted = hoveredIndex === index;
  const faded = hoveredIndex !== null && !highlighted;
  const category = INVESTMENT_CATEGORIES[index];
  return <g data-category={category.key} data-amount={value} data-target={progress}>
    <path className="ring-hit" d={arcPath(innerRadius - 2, outerRadius + 2, 1, 0)} fill="transparent"
      role="button" tabIndex={0} aria-label={`${category.label}: ${formatCurrency(value)}, ${formatPercentage(ringProgress(value, investment))} do investimento`}
      aria-describedby={highlighted ? tooltipId : undefined}
      onPointerEnter={event => { if (event.pointerType !== 'touch') onHoverChange(index); }}
      onPointerDown={event => { pointerType.current = event.pointerType; }}
      onClick={event => onSelect(index, event.detail === 0 ? 'focus' : pointerType.current === 'touch' ? 'touch' : 'pointer')}
      onFocus={() => onFocusChange(index)} onBlur={() => onFocusChange(null)}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(index, 'focus'); }
        if (event.key === 'Escape') { event.preventDefault(); onDismiss(); }
      }} />
    <motion.g initial={{ opacity: 1, scale: 1 }} aria-hidden="true" pointerEvents="none" style={{ transformOrigin: '0px 0px' }}
      animate={{ opacity: faded ? .35 : 1, scale: highlighted ? 1.025 : 1 }}
      transition={{ duration: reduced ? 0 : .18 }}>
      <path d={arcPath(innerRadius, outerRadius, 1)} fill="var(--ring-track)" />
      <motion.path className="ring-progress" d={path} fill={category.color} />
    </motion.g>
  </g>;
}

export default function InvestmentRingChart({ scenario, maximum, transition, selectedIndex, hoveredIndex, onHoverChange, onFocusChange, onSelect, onDismiss, personalized = false }) {
  const displayedIndex = hoveredIndex ?? selectedIndex;
  const category = INVESTMENT_CATEGORIES[displayedIndex];
  const amount = scenario[category.key];
  const amountWidth = Math.max(4.6, Array.from(formatCurrency(amount)).length * .64);
  const prefix = personalized ? 'm' : 'a';
  const tooltipId = `${prefix}-ring-tooltip`;
  return <div onPointerLeave={() => onHoverChange(null)} className="investment-ring" id={`${prefix}-chart`} data-selected={category.key} data-maximum={maximum}>
    <svg viewBox="0 0 160 160" role="group" aria-label={`Destino do investimento — ${personalized ? 'programa personalizado' : 'modelo atual'}`}>
      <g transform="translate(80 80)">{INVESTMENT_CATEGORIES.map((entry, index) =>
        <Ring key={entry.key} index={index} value={scenario[entry.key]} maximum={maximum}
          transition={transition} hoveredIndex={hoveredIndex} onHoverChange={onHoverChange} onFocusChange={onFocusChange} onSelect={onSelect} onDismiss={onDismiss} tooltipId={tooltipId} investment={scenario.investment} />
      )}</g>
    </svg>
    <div className={`ring-center legend-${category.key}`}>
      <span className="ring-center-label">{category.shortLabel}</span>
      <b className="ring-center-value" id={`${prefix}-chart-value`} style={{ '--number-width': amountWidth }}><AnimatedNumber value={amount} format={formatCurrency} /></b>
      <span className="ring-center-share"><AnimatedNumber value={ringProgress(amount, scenario.investment)} format={formatPercentage} /> do total</span>
    </div>
    {hoveredIndex !== null && <div role="tooltip" id={tooltipId} className="ring-tooltip">
      <strong className={`legend-${category.key}`}>{category.label}</strong>
      <span>{formatCurrency(amount)} · {formatPercentage(ringProgress(amount, scenario.investment))} do investimento</span>
    </div>}
  </div>;
}
