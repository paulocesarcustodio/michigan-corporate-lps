'use client';

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ChartProvider } from './charts/chart-context';
import { ChartTooltip } from './charts/tooltip/chart-tooltip';
import { formatCurrency } from '../lib/calculator';
import CalculatorNumber from './CalculatorNumber';

const percentage = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });
const NO_MARGIN = { top: 0, right: 0, bottom: 0, left: 0 };
const UNUSED_SETTER = () => {};

export const ALLOCATION_CATEGORIES = [
  { key: 'converted', label: 'Virou uso do inglês no trabalho', color: 'var(--s-conv)' },
  { key: 'unused', label: 'Concluído, sem aplicação', color: 'var(--s-naoapl)' },
  { key: 'dropout', label: 'Perdido com evasão', color: 'var(--s-evasao)' },
];
const LINES = ALLOCATION_CATEGORIES.map(category => ({ dataKey: category.key, stroke: category.color, strokeWidth: 0 }));

export function InvestmentLegend() {
  return <div className="allocation-legend" aria-label="Legenda do destino do investimento">
    {ALLOCATION_CATEGORIES.map(category => <span key={category.key}><i style={{ background: category.color }} aria-hidden="true" />{category.label}</span>)}
  </div>;
}

// Connect this compact SVG chart to Bklit's original ChartTooltip. A viewport
// portal gives the library room to follow the pointer and flip its own panel.
// ChartTooltip, TooltipBox and TooltipContent are installed registry sources,
// not copies of their appearance. Only data, labels and viewport layout live here.
function AllocationTooltip({ scenario, name, category, anchor, id, containerRef, onLeave, reduced }) {
  const [viewport, setViewport] = useState(() => ({ width: document.documentElement.clientWidth, height: window.innerHeight }));
  useEffect(() => {
    const resize = () => setViewport({ width: document.documentElement.clientWidth, height: window.innerHeight });
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  const point = useMemo(() => ({ ...scenario, name }), [scenario, name]);
  const context = useMemo(() => ({
    data: [point], renderData: [point],
    width: viewport.width, height: viewport.height,
    innerWidth: viewport.width, innerHeight: viewport.height,
    margin: NO_MARGIN, columnWidth: 0, containerRef, lines: LINES,
    dateLabels: [name], barXAccessor: entry => entry.name,
    orientation: 'horizontal', stacked: true, isLoaded: true,
    tooltipData: { point, index: 0, x: anchor.x, yPositions: { converted: anchor.y } },
    setTooltipData: UNUSED_SETTER,
  }), [point, name, anchor, viewport, containerRef]);
  return createPortal(<div ref={containerRef} className="bklit-chart-overlay dark" id={id} role="tooltip" onPointerLeave={onLeave}>
    <ChartProvider value={context}>
      <ChartTooltip showCrosshair={false} showDots={false} showDatePill={false}
        damping={reduced ? 0 : undefined}
        className="allocation-library-tooltip"
        rows={entry => [{
          color: category.color, label: category.label,
          value: `${formatCurrency(entry[category.key])} (${percentage.format(entry.investment ? entry[category.key] / entry.investment : 0)})`,
        }]} />
    </ChartProvider>
  </div>, document.body);
}

export default function InvestmentStackedBar({ scenario, personalized = false }) {
  const reduced = useReducedMotion();
  const id = useId();
  const button = useRef(null);
  const tooltip = useRef(null);
  const pointer = useRef(false);
  const [mode, setMode] = useState(null);
  const [activeCategory, setActiveCategory] = useState('converted');
  const category = ALLOCATION_CATEGORIES.find(item => item.key === activeCategory);
  const [anchor, setAnchor] = useState({ x: 0, y: 0 });
  const name = personalized ? 'Programa personalizado' : 'Modelo atual';
  const share = value => scenario.investment > 0 ? value / scenario.investment : 0;
  const anchorAtButton = () => {
    const rect = button.current.getBoundingClientRect();
    setAnchor({ x: rect.left + rect.width / 2, y: rect.top + 8 });
  };
  let offset = 0;
  const segments = ALLOCATION_CATEGORIES.map(category => {
    const width = share(scenario[category.key]) * 100;
    const segment = { ...category, x: offset, width };
    offset += width;
    return segment;
  });

  const categoryAt = event => {
    const rect = button.current.querySelector('svg').getBoundingClientRect();
    const x = Math.max(0, Math.min(100, (event.clientX - rect.left) / rect.width * 100));
    return event.target.closest('[data-category]')?.dataset.category
      || segments.find(segment => segment.width > 0 && x < segment.x + segment.width)?.key
      || (scenario.investment > 0 ? 'dropout' : 'converted');
  };

  useLayoutEffect(() => {
    if (!mode) return;
    const scroll = () => {
      const rect = button.current.getBoundingClientRect();
      setAnchor({ x: rect.left + rect.width / 2, y: rect.top + 8 });
    };
    window.addEventListener('scroll', scroll, true);
    return () => window.removeEventListener('scroll', scroll, true);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const dismiss = event => { if (event.key === 'Escape') setMode(null); };
    const outside = event => {
      if (!button.current.contains(event.target) && !tooltip.current?.contains(event.target)) setMode(null);
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
    };
  }, [mode]);

  return <>
    <button ref={button} type="button" className="allocation-bar" id={personalized ? 'barM' : 'barA'}
      aria-label={`Destino do investimento — ${name}. Use as setas para explorar as faixas.`}
      aria-describedby={mode ? id : undefined} aria-expanded={Boolean(mode)}
      onPointerEnter={event => {
        if (event.pointerType !== 'touch') {
          setActiveCategory(categoryAt(event));
          setAnchor({ x: event.clientX, y: event.clientY });
          setMode(previous => previous || 'hover');
        }
      }}
      onPointerMove={event => {
        if (event.pointerType !== 'touch') {
          setActiveCategory(categoryAt(event));
          if (mode === 'hover') setAnchor({ x: event.clientX, y: event.clientY });
        }
      }}
      onPointerLeave={event => { if (!(event.relatedTarget instanceof Node) || !tooltip.current?.contains(event.relatedTarget)) setMode(previous => previous === 'hover' ? null : previous); }}
      onPointerDown={() => { pointer.current = true; }}
      onFocus={() => { if (!pointer.current) { anchorAtButton(); setMode('focus'); } }}
      onBlur={() => { pointer.current = false; setMode(null); }}
      onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const current = ALLOCATION_CATEGORIES.findIndex(item => item.key === activeCategory);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2
          : (current + (event.key === 'ArrowRight' ? 1 : 2)) % 3;
        setActiveCategory(ALLOCATION_CATEGORIES[next].key);
        anchorAtButton();
        setMode('focus');
      }}
      onClick={event => {
        pointer.current = false;
        const next = event.detail ? categoryAt(event) : activeCategory;
        setActiveCategory(next);
        anchorAtButton();
        setMode(previous => previous === 'pinned' && next === activeCategory ? null : 'pinned');
      }}>
      <svg viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true">
        <defs><clipPath id={`${id}-clip`}><rect width="100" height="16" rx="3" /></clipPath></defs>
        <rect width="100" height="16" rx="3" fill="var(--line-dark)" />
        <g clipPath={`url(#${id}-clip)`}>{segments.map(segment => <motion.rect key={segment.key}
          data-category={segment.key} data-amount={scenario[segment.key]} data-share={segment.width / 100}
          initial={false} animate={{ x: segment.x, width: segment.width }}
          y="0" height="16" fill={segment.color} transition={{ duration: reduced ? 0 : .4, ease: [.22, 1, .36, 1] }} />)}</g>
      </svg>
      <span className="allocation-caption" id={personalized ? 'm-pct' : 'a-pct'}><strong><CalculatorNumber value={share(scenario.converted)} kind="percent" /></strong> aproveitado</span>
    </button>
    {mode && <AllocationTooltip scenario={scenario} name={name} category={category} anchor={anchor} id={id} containerRef={tooltip} reduced={reduced}
      onLeave={event => { if (!(event.relatedTarget instanceof Node) || !button.current.contains(event.relatedTarget)) setMode(previous => previous === 'hover' ? null : previous); }} />}
  </>;
}
