import AudienceGlobe from './AudienceGlobe';
import { InvestmentVisual, PeopleVisual } from './AudienceDiagrams';

const profiles = [
  { role: 'RH e T&D', title: 'Quem decide o programa de idiomas', description: 'Precisa justificar o investimento, medir resultado e escolher quais públicos priorizar.', question: ['Como eu provo que ', 'esse budget volta', '?'], Visual: InvestmentVisual },
  { role: 'HRBPs e gestão de pessoas', title: 'Quem conecta pessoas ao negócio', description: 'Leva para as áreas as demandas de desenvolvimento e precisa de dados para defendê-las.', question: ['Quem do meu time ', 'realmente precisa de inglês', ', e em que nível?'], Visual: PeopleVisual },
  { role: 'Líderes de áreas globais', title: 'Quem sente o problema no dia a dia', description: 'Lidera times que falam com matriz, clientes e parceiros fora do Brasil.', question: ['Por que meu time ', 'ainda trava na call', ' com a matriz?'], Visual: GlobalConnections },
];

function GlobalConnections() {
  return (
    <div className="audience-global" aria-hidden="true">
      <AudienceGlobe />
      <svg className="audience-global-orbit" viewBox="0 0 360 240" fill="none">
        <ellipse cx="180" cy="118" rx="154" ry="48" transform="rotate(-22 180 118)" stroke="#c5a36555" strokeWidth="0.8" />
        <path d="M39 174 C109 224 305 128 324 63" stroke="#e8c786" strokeWidth="1.2" strokeDasharray="2 8" opacity="0.7" />
        <circle cx="44" cy="154" r="4" fill="#e8c786" />
        <circle cx="316" cy="77" r="3" fill="#e8c786" />
      </svg>
      <span className="audience-visual-caption">Times · Culturas · Mercados</span>
    </div>
  );
}

export default function Audience() {
  return (
    <section className="dark audience-section" id="para-quem" aria-labelledby="who-t">
      <div className="wrap">
        <p className="eyebrow">Para quem é</p>
        <h2 id="who-t">Feito para quem responde pelo <span className="serif">investimento</span> em pessoas.</h2>
        <div className="competency-grid audience-grid">
          {profiles.map(({ role, title, description, question, Visual }, index) => (
            <article className="competency audience-profile" key={role} aria-labelledby={`audience-profile-${index}`}>
              <div className="executive-glow" aria-hidden="true" style={{ '--blur': '0px', '--spread': '55', '--start': '0', '--active': '0', '--glowingeffect-border-width': '2px' }}><div className="glow" /></div>
              <div className="audience-profile-top">
                <span className="audience-profile-role">{role}</span>
                <span className="audience-profile-number" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="audience-profile-visual" aria-hidden="true">
                <Visual />
              </div>
              <div className="audience-profile-copy">
                <h3 id={`audience-profile-${index}`}>{title}</h3>
                <p>{description}</p>
              </div>
              <p className="audience-profile-question">“{question[0]}<strong>{question[1]}</strong>{question[2]}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
