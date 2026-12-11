'use client';

import { ArrowUpRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Reveal } from './site-interactions';
import { GradientButton } from './kokonutui/gradient-button';

export function TrainingFormats() {
  return (
    <section className="section formats" id="formatos">
      <div className="container">
        <Reveal className="section-heading-row">
          <div>
            <p className="eyebrow">05 / A EXPERIÊNCIA</p>
            <h2>
              O próximo nível.
              <br />
              <em>No formato certo.</em>
            </h2>
          </div>
          <p className="section-heading-description">
            Escolha o nível de profundidade para os desafios de comunicação da
            sua equipe.
          </p>
        </Reveal>
        <div className="formats-grid">
          <Reveal className="format-card">
            <div className="format-overline">
              <span>01 / WORKSHOP</span>
              <span className="format-positioning">Foco e aplicação</span>
            </div>
            <h3>
              Workshop
              <br />
              Executive Voice
            </h3>
            <p className="format-description">
              Um encontro objetivo para desenvolver a comunicação em inglês e
              praticar nos desafios da sua equipe.
            </p>
            <div className="format-details">
              <span>
                <strong>4 horas</strong> de treinamento
              </span>
              <span>Até 15 líderes</span>
            </div>
            <ul className="format-benefits">
              <li>Comunicação de alto impacto em inglês</li>
              <li>Expressão, postura e linguagem corporal</li>
              <li>Storytelling corporativo</li>
              <li>Simulações práticas e feedback individual</li>
            </ul>
            <div className="format-bottom">
              <a href="#contato" className="cta cta-outline">
                Conversar sobre o Workshop <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>
          <Reveal className="format-card format-featured" delay={100}>
            <div className="format-overline">
              <span>02 / IMERSÃO</span>
              <Badge variant="default">Recomendada</Badge>
            </div>
            <h3>
              Imersão
              <br />
              Global Influence
            </h3>
            <p className="format-description">
              A experiência completa para aprofundar a comunicação em inglês e
              sair com um plano individual de desenvolvimento.
            </p>
            <div className="format-details">
              <span>
                <strong>2 dias</strong> de imersão
              </span>
              <span>Até 15 líderes</span>
            </div>
            <ul className="format-benefits">
              <li className="format-included">
                <strong>Tudo do Workshop, mais:</strong>
              </li>
              <li>Persuasão e negociação em inglês</li>
              <li>Comunicação com boards, investidores e times globais</li>
              <li>Plano individual de desenvolvimento pós-imersão</li>
            </ul>
            <div className="format-bottom">
              <GradientButton href="#contato">
                Conversar sobre a Imersão{' '}
                <ArrowUpRight data-icon="inline-end" />
              </GradientButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
