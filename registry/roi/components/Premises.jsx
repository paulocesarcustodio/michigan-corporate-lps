import PremiseItem from './PremiseItem';
import { PREMISES } from '../lib/calculator';

export default function Premises() {
  return (
    <section className="method" id="premissas" aria-labelledby="premises-title">
      <div className="wrap premises-layout">
        <div className="premises-intro">
          <p className="eyebrow">Como calculamos</p>
          <h2 id="premises-title">As premissas por trás <span className="premises-title-accent">do resultado</span></h2>
          <p>Desperdício é o investimento perdido com evasão ou com quem conclui sem aplicar o inglês no trabalho. O budget recuperável é a diferença entre os cenários, com o mesmo investimento.</p>
          <div className="premises-notes">
            <p>Faixas de conclusão: <a href="https://www.talaera.com/corporate-training/roll-out-language-training/" target="_blank" rel="noopener">Talaera, 2026</a>. Taxas adotadas e valor gerado: premissas do Michigan Corporate.</p>
            <p>ROI = (pessoas que aplicam × valor gerado − investimento) ÷ investimento. Simulação de referência, sem garantia de resultado.</p>
          </div>
        </div>
        <ul className="prem">
          <PremiseItem title="Conclusão em autoestudo ou app" value={PREMISES.completion.auto * 100} suffix="%">Referência: 15% a 30% em autoestudo digital.</PremiseItem>
          <PremiseItem title="Conclusão em aulas em grupo" value={PREMISES.completion.grupo * 100} suffix="%">Referência: 60% a 75% em turmas ao vivo.</PremiseItem>
          <PremiseItem title="Aplicação no trabalho: modelo atual" value={PREMISES.currentApplication * 100} suffix="%">Conteúdo genérico, sem diagnóstico de nível.</PremiseItem>
          <PremiseItem title="Conclusão no programa personalizado" value={PREMISES.personalizedCompletion * 100} suffix="%">Referência: 70% a 85% em coaching individual.</PremiseItem>
          <PremiseItem title="Aplicação no trabalho: personalizado" value={PREMISES.personalizedApplication * 100} suffix="%">Conteúdo baseado nas situações reais da empresa.</PremiseItem>
          <PremiseItem title="Valor anual por pessoa que aplica" value={PREMISES.valuePerPerson} suffix="×" label="o investimento">Valor gerado estimado por pessoa para calcular o ROI.</PremiseItem>
        </ul>
      </div>
    </section>
  );
}
