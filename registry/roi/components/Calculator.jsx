'use client';

import AnimatedTitle from './AnimatedTitle';


import { memo, startTransition, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { FORMAT_NAMES, formatCurrency, simulate } from '../lib/calculator';
import { normalizeCalculatorInput } from '../lib/calculator-controls';
import CalculatorNumber from './CalculatorNumber';
import CalculatorSlider from './CalculatorSlider';
import PricingToggle from './PricingToggle';
import InvestmentStackedBar, { InvestmentLegend } from './InvestmentStackedBar';

const FORMAT_OPTIONS = [
  { value: 'auto', label: 'Autoestudo' },
  { value: 'grupo', label: 'Aulas em grupo' },
];

const SLIDER_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown']);

function ComparisonValue({ personalized, emphasisStyle, children }) {
  return personalized
    ? <motion.span className="personalized-value" style={emphasisStyle}>{children}</motion.span>
    : <span>{children}</span>;
}

function ComparisonTable({ current, personalized, people, format, emphasisStyle }) {
  const scenarios = [current, personalized];
  return (
    <table className="comparison-table">
      <caption className="result-sr-only">Comparação entre o modelo atual e o programa personalizado</caption>
      <colgroup><col className="comparison-label-column" /><col /><col /></colgroup>
      <thead>
        <tr>
          <th scope="col"><span className="result-sr-only">Indicador</span></th>
          <th scope="col"><AnimatedTitle as="span" className="comparison-name">Modelo atual</AnimatedTitle><span className="comparison-detail" id="oldTitle">{FORMAT_NAMES[format]}</span></th>
          <th scope="col"><AnimatedTitle as="span" className="comparison-name">Personalizado</AnimatedTitle><span className="comparison-detail">Com diagnóstico<br />de nível</span></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Desperdício</th>
          {scenarios.map((scenario, index) => <td key={index} id={`${index ? 'm' : 'a'}-waste`}><ComparisonValue personalized={Boolean(index)} emphasisStyle={emphasisStyle}><span className={`comparison-primary ${index ? 'good' : 'bad'}`}><CalculatorNumber value={scenario.investment ? scenario.waste / scenario.investment : 0} kind="percent" /></span><span className="comparison-detail"><CalculatorNumber value={scenario.waste} kind="currency" /></span></ComparisonValue></td>)}
        </tr>
        <tr>
          <th scope="row">Usam inglês<br />no trabalho</th>
          {scenarios.map((scenario, index) => <td key={index} id={`${index ? 'm' : 'a'}-eff`}><ComparisonValue personalized={Boolean(index)} emphasisStyle={emphasisStyle}><CalculatorNumber value={scenario.effectivePeople} /><span className="comparison-of"> de <CalculatorNumber value={people} /></span></ComparisonValue></td>)}
        </tr>
        <tr>
          <th scope="row">Custo por<br />quem aplica</th>
          {scenarios.map((scenario, index) => <td key={index} id={`${index ? 'm' : 'a'}-cpe`}><ComparisonValue personalized={Boolean(index)} emphasisStyle={emphasisStyle}><CalculatorNumber value={scenario.costPerEffectivePerson} kind="currency" /></ComparisonValue></td>)}
        </tr>
        <tr className="comparison-roi">
          <th scope="row">ROI estimado</th>
          {scenarios.map((scenario, index) => <td key={index} id={`${index ? 'm' : 'a'}-roi`} className={Number.isFinite(scenario.roi) ? (scenario.roi >= 0 ? 'good' : 'bad') : ''}><ComparisonValue personalized={Boolean(index)} emphasisStyle={emphasisStyle}><CalculatorNumber value={scenario.roi} kind="roi" /></ComparisonValue></td>)}
        </tr>
        <tr className="comparison-allocation">
          <th scope="row">Destino do<br />investimento</th>
          {scenarios.map((scenario, index) => <td key={index}><InvestmentStackedBar scenario={scenario} personalized={Boolean(index)} /></td>)}
        </tr>
      </tbody>
    </table>
  );
}

const CalculatorSummary = memo(function CalculatorSummary({ simulation }) {
  const { current, recoverable, additionalPeople } = simulation;
  return (
    <section className="calculator-summary" aria-live="polite" aria-label="Resumo da simulação">
      <p className="result-context" id="recSub">Hoje, <b><CalculatorNumber value={current.investment ? current.waste / current.investment : 0} kind="percent" /> do investimento</b> (<CalculatorNumber value={current.waste} kind="currency" />) não vira uso do inglês no trabalho. Com um programa personalizado, <b><CalculatorNumber value={additionalPeople} /> pessoas a mais</b> passam a aplicar o idioma no dia a dia.</p>
      <div className="big">
          <AnimatedTitle as="span" className="k">Budget que pode ser recuperado</AnimatedTitle>
          <span className="v num" id="rec" style={{ '--amount-width': Math.max(7, formatCurrency(recoverable).length * .56) }}><CalculatorNumber value={recoverable} kind="currency" /><small>por ano</small></span>

        </div>

    </section>
  );
});

const CalculatorResults = memo(function CalculatorResults({ simulation, emphasisStyle }) {
  const { people, current, personalized } = simulation;
  return (
      <section className="results" aria-live="polite" aria-label="Resultados da simulação">
        <ComparisonTable current={current} personalized={personalized} people={people} format={simulation.format} emphasisStyle={emphasisStyle} />

      </section>
  );
});

// The native slider and editable value stay immediate. Retarget the rolling
// digits at most once per 100 ms while dragging, then flush on release.
function useResultSnapshot(value) {
  const [snapshot, setSnapshot] = useState(value);
  const latest = useRef(value);
  const timer = useRef(0);
  useLayoutEffect(() => {
    latest.current = value;
    if (timer.current) return;
    timer.current = setTimeout(() => {
      timer.current = 0;
      startTransition(() => setSnapshot(latest.current));
    }, 100);
  }, [value]);
  useEffect(() => () => {
    clearTimeout(timer.current);
    timer.current = 0;
  }, []);
  const flush = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = 0;
    setSnapshot(latest.current);
  }, []);
  return [snapshot, flush, latest];
}

export default function Calculator() {
  const [peopleInput, setPeopleInput] = useState('50');
  const [costInput, setCostInput] = useState('3500');
  const [format, setFormat] = useState('auto');
  const [toast, setToast] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [sliderActive, setSliderActive] = useState(false);
  const reducedMotion = useReducedMotion();
  // One spring drives both size and glow, including interrupted presses.
  // Motion values update the DOM directly without rendering the results per frame.
  const emphasis = useSpring(0, { stiffness: 320, damping: 24, mass: .8, restDelta: .001, restSpeed: .01 });
  const emphasisScale = useTransform(emphasis, [0, 1], reducedMotion ? [1, 1] : [1, 1.2], { clamp: false });
  const emphasisGlow = useTransform(emphasis, value => {
    const strength = Math.max(0, value);
    return `drop-shadow(0 0 ${5 * strength}px color-mix(in srgb,currentColor ${65 * strength}%,transparent)) drop-shadow(0 0 ${10 * strength}px color-mix(in srgb,currentColor ${35 * strength}%,transparent))`;
  });
  const emphasisStyle = useMemo(() => ({ scale: emphasisScale, '--personalized-glow': emphasisGlow }), [emphasisScale, emphasisGlow]);
  useEffect(() => {
    const target = sliderActive ? 1 : 0;
    if (reducedMotion) emphasis.jump(target);
    else emphasis.set(target);
  }, [sliderActive, reducedMotion, emphasis]);
  const stopSliderEmphasis = useCallback(() => setSliderActive(false), []);

  useEffect(() => {
    // Release also works outside the slider, on cancellation, or if the window
    // loses focus. The highlight follows contact, not result updates.
    const onVisibilityChange = () => {
      if (document.hidden) stopSliderEmphasis();
    };
    window.addEventListener('pointerup', stopSliderEmphasis);
    window.addEventListener('pointercancel', stopSliderEmphasis);
    window.addEventListener('blur', stopSliderEmphasis);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pointerup', stopSliderEmphasis);
      window.removeEventListener('pointercancel', stopSliderEmphasis);
      window.removeEventListener('blur', stopSliderEmphasis);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [stopSliderEmphasis]);

  const startSliderEmphasis = event => {
    if (event.target.type !== 'range' || !event.isPrimary || event.button !== 0) return;
    event.target.setPointerCapture(event.pointerId);
    setSliderActive(true);
  };

  const inputPeople = normalizeCalculatorInput(peopleInput, 'people');
  const inputCost = normalizeCalculatorInput(costInput, 'cost');
  const simulation = useMemo(() => simulate(inputPeople, inputCost, format), [inputPeople, inputCost, format]);
  const [resultSnapshot, flushResults, latestSimulation] = useResultSnapshot(simulation);

  const downloadSummary = useCallback(async () => {
    if (downloading) return;
    const snapshot = latestSimulation.current;
    setDownloading(true);
    setToast('');
    try {
      const { downloadSimulationPdf } = await import('../lib/simulation-pdf');
      await downloadSimulationPdf(snapshot);
      setToast('PDF gerado com os valores desta simulação.');
    } catch {
      setToast('Não foi possível gerar o PDF. Tente novamente.');
    } finally {
      setDownloading(false);
    }
  }, [downloading, latestSimulation]);

  return (
    <div className="wrap calc" id="calculadora" data-slider-active={sliderActive ? 'true' : undefined}>
      <CalculatorSummary simulation={resultSnapshot} />
      <form className="calculator-inputs" id="form" autoComplete="off" noValidate onSubmit={event => event.preventDefault()} onPointerDown={startSliderEmphasis}
        onPointerUp={() => { stopSliderEmphasis(); flushResults(); }}
        onPointerCancel={() => { stopSliderEmphasis(); flushResults(); }}
        onLostPointerCapture={stopSliderEmphasis}
        onKeyDown={event => { if (event.target.type === 'range' && SLIDER_KEYS.has(event.key)) setSliderActive(true); }}
        onKeyUp={event => { if (SLIDER_KEYS.has(event.key)) stopSliderEmphasis(); flushResults(); }}
        onBlur={event => {
          // Pointerdown starts the highlight before the browser moves focus.
          // Blurring the previous field into a slider must not cancel the drag.
          if (event.relatedTarget?.type !== 'range') stopSliderEmphasis();
          flushResults();
        }}>
        <AnimatedTitle as="h2">Seu programa <span className="serif">hoje</span></AnimatedTitle>
        <CalculatorSlider id="n" field="people" label="Colaboradores no programa" value={peopleInput} onChange={setPeopleInput} />
        <CalculatorSlider id="c" field="cost" label="Investimento anual por colaborador" value={costInput} onChange={setCostInput} />
        <fieldset className="calculator-format">
          <legend>Formato atual</legend>
          <PricingToggle value={format} onValueChange={setFormat} options={FORMAT_OPTIONS} label="Formato atual" />

        </fieldset>
      </form>

      <CalculatorResults simulation={resultSnapshot} emphasisStyle={emphasisStyle} />
      <InvestmentLegend />
      <section className="cta" aria-label="Próximos passos">
          <p><AnimatedTitle as="b">Quer olhar esses números com um especialista?</AnimatedTitle>O time do Michigan Corporate ajuda a chegar às taxas reais do seu programa e a montar o caso para a diretoria.</p>
          <div className="btns">
            <a className="btn btn-gold" href="https://api.whatsapp.com/send/?phone=19991209914&amp;text&amp;type=phone_number&amp;app_absent=0" target="_blank" rel="noopener">Falar com um especialista <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <button type="button" className="btn btn-ghost" id="download-summary" onClick={downloadSummary} disabled={downloading} aria-busy={downloading}>{downloading ? 'Gerando PDF…' : 'Baixar resumo'}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" /></svg></button>
          </div>
          <p className="toast" id="toast" role="status">{toast}</p>
        </section>
    </div>
  );
}
