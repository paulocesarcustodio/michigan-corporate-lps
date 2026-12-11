import { Reveal } from "./Reveal";

import { GoldGlow } from "./GoldGlow";

const competencies = [
  {
    title: 'Comunicação de alto impacto',
    description:
      'Clareza, tom de voz e estrutura para apresentações magnéticas e reuniões decisivas. Em inglês.',
    context: 'APRESENTE COM AUTORIDADE',
  },
  {
    title: 'Persuasão e negociação',
    description:
      'Contorne objeções, influencie decisões e feche acordos em ambientes interculturais.',
    context: 'TRANSFORME CONVERSAS EM ACORDOS',
  },
  {
    title: 'Expressão e linguagem corporal',
    description:
      'Projete segurança, carisma e autoridade com a sua linguagem corporal, antes da primeira palavra.',
    context: 'SEJA PERCEBIDO ANTES DE FALAR',
  },
  {
    title: 'Comunicação estratégica',
    description:
      'Prepare-se para apresentações de board, relações com investidores e gestão de times globais.',
    context: 'LIDERE ALÉM DAS FRONTEIRAS',
  },
  {
    title: 'Storytelling de liderança',
    description:
      'Engaje e alinhe equipes internacionais com narrativas que dão significado à sua mensagem.',
    context: 'DÊ FORÇA ÀS SUAS IDEIAS',
  },
  {
    title: 'Prática e feedback individual',
    description:
      'Evolua em simulações de cenários reais do mercado, com avaliação personalizada de desempenho.',
    context: 'PRATIQUE. RECEBA FEEDBACK. EVOLUA.',
  },
];

export function Competencies() {
  return (
<section
        className="section competencies stage-textured"
        id="competencias"
      >
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <p className="eyebrow">03 / O MÉTODO EM AÇÃO</p>
              <h2>
                Quando a liderança
                <br />
                <em>domina a palavra.</em>
              </h2>
            </div>
            <p className="section-heading-description">
              Seis competências para transformar <br />o que seu líder sabe no
              impacto <br />
              que ele é capaz de gerar.
            </p>
          </Reveal>
          <div className="competency-grid">
            {competencies.map(({ title, description, context }, i) => (
              <Reveal key={title} delay={(i % 3) * 65} className="competency">
                <GoldGlow />
                <div className="competency-top">
                  <span>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="competency-context">{context}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
  );
}
