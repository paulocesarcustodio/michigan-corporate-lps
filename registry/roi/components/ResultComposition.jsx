'use client';

// @refresh reset
// Remount this interactive result view on source edits; Calculator retains input state.

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate } from 'motion';
import { FORMAT_NAMES, formatCount, formatCurrency, formatPercentage, formatRoi } from '../lib/calculator';
import { AnimatedNumber, ResultSurface } from './ResultAnimation';
import InvestmentRingChart from './InvestmentRingChart';
import { investmentScale } from '../lib/investment-chart';

const numberWidth = text => Math.max(1, Array.from(text).length * .64);

// React Bits Animated Content's once-on-entry pattern, using the existing Motion runtime.
function useCompositionEntrance(reduced) {
  const ref = useRef(null);
  const entered = useRef(false);
  useLayoutEffect(() => {
    const node = ref.current;
    if (reduced || entered.current) return;
    let animation;
    node.style.opacity = '0';
    node.style.transform = 'translateY(22px)';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      entered.current = true;
      observer.disconnect();
      animation = animate(node, { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0px)'] }, {
        duration: .75, ease: [.22, 1, .36, 1],
      });
    }, { threshold: .08 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      animation?.stop();
      node.style.removeProperty('opacity');
      node.style.removeProperty('transform');
    };
  }, [reduced]);
  return ref;
}

function ScenarioValue({ scenario, people, metric, personalized }) {
  const prefix = personalized ? 'm' : 'a';
  const roiClass = Number.isFinite(scenario.roi) ? (scenario.roi >= 0 ? 'good' : 'bad') : '';
  return <ResultSurface name={personalized ? 'personalized' : 'current'}>
    {metric === 'roi' && <div id={`${prefix}-roi`} className={`comparison-roi ${roiClass}`}>
      <AnimatedNumber value={scenario.roi} format={formatRoi} />
    </div>}
    {metric === 'waste' && <div id={`${prefix}-waste`} className={`comparison-waste ${personalized ? 'good' : 'bad'}`}>
      <AnimatedNumber value={scenario.investment ? scenario.waste / scenario.investment : 0} format={formatPercentage} />
      <span className="comparison-detail" style={{ '--number-width': numberWidth(formatCurrency(scenario.waste)) }}><AnimatedNumber value={scenario.waste} format={formatCurrency} /></span>
    </div>}
    {metric === 'people' && <div id={`${prefix}-eff`} className="comparison-people" style={{ '--number-width': numberWidth(formatCount(scenario.effectivePeople)) }}>
      <AnimatedNumber value={scenario.effectivePeople} format={formatCount} />
      <span className="comparison-detail" style={{ '--number-width': numberWidth(formatCount(people)) + 3 }}>de <AnimatedNumber value={people} format={formatCount} /></span>
    </div>}
    {metric === 'cost' && <div id={`${prefix}-cpe`} className="comparison-cost" style={{ '--number-width': numberWidth(formatCurrency(scenario.costPerEffectivePerson)) }}>
      {Number.isFinite(scenario.costPerEffectivePerson) ? <AnimatedNumber value={scenario.costPerEffectivePerson} format={formatCurrency} /> : '—'}
    </div>}
  </ResultSurface>;
}

const METRICS = [
  ['roi', 'ROI estimado'],
  ['waste', 'Desperdício'],
  ['people', 'Usam inglês no trabalho'],
  ['cost', 'Custo por quem aplica'],
];

export default function ResultComposition({ transition, controls, formatControl, actions }) {
  const { people, current, personalized, recoverable, additionalPeople, format } = transition.simulation;
  const ref = useCompositionEntrance(transition.reduced);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [interaction, setInteraction] = useState({ index: null, source: null });
  const hoveredIndex = interaction.index;
  const dismissDetails = () => setInteraction({ index: null, source: null });
  const onHoverChange = index => setInteraction(previous => previous.source === 'focus' ? previous : { index, source: index === null ? null : 'pointer' });
  const onFocusChange = index => setInteraction({ index, source: index === null ? null : 'focus' });
  const onSelect = (index, source) => { setSelectedIndex(index); setInteraction({ index, source }); };
  useEffect(() => {
    if (interaction.index === null) return;
    const closeOnEscape = event => { if (event.key === 'Escape') setInteraction({ index: null, source: null }); };
    const closeOutside = event => { if (interaction.source === 'touch' && !event.target.closest('.investment-ring')) setInteraction({ index: null, source: null }); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [interaction.index, interaction.source]);
  const [heldScale, setHeldScale] = useState(() => investmentScale(current.investment));
  const suggestedScale = investmentScale(current.investment);
  const maximum = current.investment > heldScale ? suggestedScale : heldScale;
  useLayoutEffect(() => {
    if (maximum > heldScale) setHeldScale(maximum);
  }, [maximum, heldScale]);
  const ringProps = { maximum, transition, selectedIndex, hoveredIndex, onHoverChange, onFocusChange, onSelect, onDismiss: dismissDetails };
  const amount = formatCurrency(recoverable);
  const digits = (amount.match(/\d/g) || []).length;
  const separators = (amount.match(/\./g) || []).length;
  const amountWidth = Math.max(5.5, digits * .64 + separators * .32 + 1.1);

  return <div className="simulation-workbench" ref={ref}>
    {controls}
    <section className="results" aria-live="polite" aria-busy={transition.phase !== 'idle'} aria-label="Resultados da simulação" data-phase={transition.phase}>
    <div className="result-composition">
    <ResultSurface name="main">
      <div className="big">
        <h2 className="k">Budget que pode ser recuperado</h2>
        <div className="result-amount-line">
          <span className="v num" id="rec" style={{ '--amount-width': amountWidth }}><AnimatedNumber value={recoverable} format={formatCurrency} /></span>
          <span className="result-period">por ano</span>
        </div>
        <p id="recSub">Hoje, <b><AnimatedNumber value={current.investment ? current.waste / current.investment : 0} format={formatPercentage} /> do investimento</b> (<AnimatedNumber value={current.waste} format={formatCurrency} />) não vira uso do inglês no trabalho. Com um programa personalizado, <b><AnimatedNumber value={additionalPeople} format={formatCount} /> pessoas a mais</b> passam a aplicar o idioma no dia a dia.</p>
      </div>
    </ResultSurface>

    <div className="scenario-comparison">
      <div className="scenario-plots">
        {[{ scenario: current, personalized: false }, { scenario: personalized, personalized: true }].map(({ scenario, personalized: isPersonalized }) => <section key={isPersonalized ? 'personalized' : 'current'} className="scenario-plot" aria-label={isPersonalized ? 'Programa personalizado' : 'Modelo atual'}>
          <div className="scenario-heading">
            <h3><span className={`comparison-role ${isPersonalized ? 'personalized' : ''}`}>{isPersonalized ? 'Programa personalizado' : 'Modelo atual'}</span>{isPersonalized && <span className="comparison-title">Com diagnóstico de nível</span>}</h3>
            {!isPersonalized && <>{formatControl}<span id="oldTitle" className="result-sr-only">{FORMAT_NAMES[format]}</span></>}
          </div>
          <div className="scenario-roi"><ScenarioValue scenario={scenario} people={people} metric="roi" personalized={isPersonalized} /><span>ROI estimado</span></div>
          <ResultSurface name={isPersonalized ? 'personalized' : 'current'}><InvestmentRingChart scenario={scenario} {...ringProps} personalized={isPersonalized} /></ResultSurface>
        </section>)}
      </div>
      <div className="allocation-scale">Escala dos anéis: R$ 0 até <ResultSurface name="chart"><AnimatedNumber value={maximum} format={formatCurrency} /></ResultSurface>
        {suggestedScale < heldScale && <button type="button" className="scale-reset" onClick={() => setHeldScale(suggestedScale)}>Reajustar escala</button>}
      </div>
    </div>
      <table className="comparison comparison-details" aria-label="Outros indicadores dos dois cenários">
        <colgroup><col className="metric-column" /><col /><col /></colgroup>
        <thead><tr><th scope="col"><span className="result-sr-only">Indicador</span></th><th scope="col">Atual</th><th scope="col">Personalizado</th></tr></thead>
        <tbody>{METRICS.filter(([metric]) => metric !== 'roi').map(([metric, label]) => <tr key={metric} className={`metric-${metric}`}>
          <th scope="row">{label}</th>
          <td><ScenarioValue scenario={current} people={people} metric={metric} /></td>
          <td><ScenarioValue scenario={personalized} people={people} metric={metric} personalized /></td>
        </tr>)}</tbody>
      </table>
    </div>
    {actions}
    </section>
  </div>;
}
