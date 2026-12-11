'use client';

import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import BlurText from './BlurText';
import { MichiganBrand, ElProfessorBrand } from './brand';

// React Bits BlurText, composed with Motion.
function PartnerColumn({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className: string;
  labelledBy: string;
}) {
  return (
    <article
      className={`partner-column ${className}`}
      aria-labelledby={labelledBy}
    >
      {children}
    </article>
  );
}

function PartnerHeadline({
  id,
  firstLine,
  emphasis,
  delay = 0,
}: {
  id: string;
  firstLine: string;
  emphasis: string;
  delay?: number;
}) {
  return (
    <h3 id={id} className="partner-headline" aria-label={`${firstLine} ${emphasis}`}>
      <span aria-hidden="true">
        <BlurText
          text={firstLine}
          delay={65}
          startDelay={delay}
          stepDuration={0.65}
          animationFrom={{ opacity: 0.35, y: 18, filter: 'blur(3px)' }}
          animationTo={[{ opacity: 1, y: 0, filter: 'blur(0px)' }]}
        />
        <em>
          <BlurText
            text={emphasis}
            delay={85}
            startDelay={delay + 160}
            stepDuration={0.75}
            animationFrom={{ opacity: 0.35, y: 18, filter: 'blur(3px)' }}
            animationTo={[{ opacity: 1, y: 0, filter: 'blur(0px)' }]}
          />
        </em>
      </span>
    </h3>
  );
}

export function PartnershipStory() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="partnership-story">
      <header className="partnership-story-heading">
        <p className="eyebrow">02 / A PARCERIA</p>
        <h2>Duas autoridades.<br /><em>Uma nova categoria.</em></h2>
      </header>

      <div className="partnership-stage">
        <div className="partnership-duet">
          <PartnerColumn className="partner-michigan" labelledBy="michigan-contribution">
            <header className="partner-brand-header">
              <MichiganBrand onLight />
              <p>INGLÊS CORPORATIVO</p>
            </header>
            <PartnerHeadline
              id="michigan-contribution"
              firstLine="O inglês para"
              emphasis="se posicionar."
            />
            <p className="partner-description">
              O Michigan aproxima o inglês da realidade da sua empresa.
              Programas customizados para <strong>apresentar ideias, negociar e
              liderar com clareza</strong> em contextos internacionais.
            </p>
            <p className="partner-proof">
              <span>50+</span>
              anos de excelência no ensino de idiomas.
            </p>
          </PartnerColumn>

          <div className="partnership-axis" aria-hidden="true">
            <motion.span
              className="partnership-axis-line"
              initial={reducedMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="partnership-union">×</span>
          </div>

          <PartnerColumn className="partner-professor" labelledBy="professor-contribution">
            <header className="partner-brand-header">
              <ElProfessorBrand onLight />
              <p>ORATÓRIA E PERSUASÃO</p>
            </header>
            <PartnerHeadline
              id="professor-contribution"
              firstLine="A oratória para"
              emphasis="conquistar adesão."
              delay={140}
            />
            <p className="partner-description">
              Com Giovanni Begossi, El Professor da Oratória, desenvolva
              estrutura, presença e persuasão para <strong>defender uma proposta
              e mobilizar quem precisa agir.</strong>
            </p>
            <p className="partner-proof">
              <span>2×</span>
              campeão brasileiro de oratória.
            </p>
          </PartnerColumn>
        </div>

      </div>
    </div>
  );
}
