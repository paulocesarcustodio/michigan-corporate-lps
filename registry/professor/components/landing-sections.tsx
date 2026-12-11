import { AudienceGuide } from './audience-guide';
import { ArrowUpRight } from 'lucide-react';
import { MichiganBrand } from './brand';
import { PartnershipStory } from './partnership-story';
import { Reveal } from './site-interactions';
import { ContactForm } from './contact-form';
import {
  GoldGlow,
  LeadershipStatement,
  ExecutivePortrait,
} from './visual-experience';
import { whatsapp } from '../lib/content';
import { PartnerClientLogos } from './partner-client-logos';
import { MichiganFooter } from './michigan-footer';
import { PlanningFaq } from './planning-faq';
import { TrainingFormats } from './training-formats';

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

export function LandingSections() {
  return (
    <>
      <section className="section gap-section stage-textured" id="lacuna">
        <div className="container">
          <Reveal className="section-intro">
            <p className="eyebrow">01 / O PONTO DE VIRADA</p>
          </Reveal>
          <div className="gap-layout">
            <Reveal>
              <LeadershipStatement />
            </Reveal>
            <Reveal className="gap-copy" delay={100}>
              <p className="lead">
                Ser compreendido é o começo. <br />
                Conquistar adesão exige mais.
              </p>
              <p>
                Um líder pode dominar o idioma e ainda ter dificuldade para
                defender uma proposta, contornar objeções ou mobilizar uma
                equipe internacional.
              </p>
              <p>
                Para influenciar, é preciso estruturar argumentos, transmitir
                confiança e adaptar a mensagem a quem ouve. Competências que vão
                além do vocabulário e da gramática.
              </p>
              <div className="gap-takeaway">
                <p>
                  Inglês corporativo e oratória no mesmo treinamento.
                  <br />
                  <strong>
                    Para desenvolver fluência e influência, juntas.
                  </strong>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="partnership" id="parceria">
        <div className="section light-section partnership-editorial">
          <div className="container">
            <PartnershipStory />
          </div>
        </div>
        <div className="section light-section partnership-audience">
          <div className="container">
            <AudienceGuide />
          </div>
        </div>
      </section>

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

      <section className="section authority light-section" id="autoridade">
        <div className="container">
          <Reveal className="section-intro">
            <p className="eyebrow">04 / QUEM ESTÁ POR TRÁS</p>
            <span className="section-side-note">
              EXPERIÊNCIA QUE SUSTENTA A ENTREGA
            </span>
          </Reveal>
          <div className="authority-layout">
            <Reveal className="portrait-wrap">
              <ExecutivePortrait />
            </Reveal>
            <Reveal className="authority-copy" delay={100}>
              <p className="eyebrow">EL PROFESSOR DA ORATÓRIA</p>
              <h2>
                Giovanni
                <br />
                <em>Begossi.</em>
              </h2>
              <p className="authority-lead">
                Oratória que conquista plateias. <br />
                Comunicação que forma líderes.
              </p>
              <ul className="authority-list">
                <li>
                  Bicampeão brasileiro de oratória e juiz-chefe em dois
                  campeonatos mundiais de debate.
                </li>
                <li>
                  Mais de 20 prêmios de oratória e debate em três línguas.
                  Experiência em treinamentos em português, inglês e espanhol.
                </li>
                <li>
                  Palestrante internacional, TEDx Speaker e autor de dois
                  best-sellers, com mais de 5 milhões de seguidores.
                </li>
                <li>
                  Mentor de executivos, com treinamentos in-company e atuação
                  junto ao GATE, BOPE e Exército Brasileiro (EsAO).
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
        <div
          className="partner-clients"
          aria-labelledby="partner-clients-title"
        >
          <div className="container">
            <div className="partner-clients-heading">
              <h3 id="partner-clients-title">
                Empresas que confiam
                <br />
                <em>no Michigan e no El Professor.</em>
              </h3>
            </div>
            <PartnerClientLogos />
          </div>
        </div>
        <div className="container">
          <Reveal className="michigan-authority">
            <div>
              <MichiganBrand className="michigan-authority-logo" onLight />
              <h3>
                Tradição no idioma.
                <br />
                <em>Visão de negócio.</em>
              </h3>
            </div>
            <p>
              Mais de 50 anos de excelência, com uma estrutura especializada no
              atendimento B2B. Parceira estratégica de RHs e equipes de T&D na
              criação de programas customizados e no desenvolvimento de líderes
              em escala global.
            </p>
            <div className="michigan-years">
              <strong>
                50<span>+</span>
              </strong>
              <span>ANOS DE EXCELÊNCIA</span>
            </div>
          </Reveal>
        </div>
      </section>

      <TrainingFormats />

      <section
        className="planning-faq"
        id="duvidas"
        aria-labelledby="planning-faq-title"
      >
        <div className="container planning-faq-layout">
          <div>
            <p className="eyebrow">PARA RH E T&D</p>
            <h2 id="planning-faq-title">
              Antes de reunir
              <br />
              <em>sua turma.</em>
            </h2>
          </div>
          <PlanningFaq />
        </div>
      </section>

      <section className="section contact stage-textured" id="contato">
        <div className="container contact-layout">
          <Reveal className="contact-copy">
            <p className="eyebrow">06 / VAMOS CONVERSAR</p>
            <h2>
              Sua liderança.
              <br />
              Sem barreiras.
              <br />
              <em>Sem fronteiras.</em>
            </h2>
            <p className="section-description">
              Para RH, T&D e responsáveis pelo desenvolvimento de lideranças:
              converse com nossos consultores sobre os desafios internacionais
              da sua equipe e o formato adequado à sua empresa.
            </p>
            <div className="contact-details">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <div>
                  <span>PREFERE FALAR AGORA?</span>
                  <strong>(19) 99120-9914</strong>
                </div>
                <ArrowUpRight size={21} />
              </a>
              <a href="mailto:corporate@michiganidiomas.com.br">
                <span>corporate@michiganidiomas.com.br</span>
              </a>
            </div>
            <div className="contact-assurance">
              <p>
                Uma conversa sobre os desafios da sua equipe.
                <br />
                Uma solução desenhada para o seu negócio.
              </p>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.22 8.22 0 1 1 6.97 3.84zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

export function Footer() {
  return (
    <>
      <MichiganFooter />
      <a
        className="whatsapp-float"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com um especialista pelo WhatsApp"
      >
        <img
          src="/assets/whatsapp-michigan-original.svg"
          width={72}
          height={72}
          alt=""
        />
      </a>
    </>
  );
}
