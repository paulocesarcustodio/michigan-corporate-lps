'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { TiltCard } from './sora-ui/effects/tilt-card';
import { VoiceWaveform } from './scrim-ui/voice-waveform';
import { LeadershipPromotion } from './leadership-promotion';
import { Globe } from './magic-ui/globe';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';

const profiles = [
  {
    id: 'executivos',
    number: '01',
    category: 'DECISÕES ESTRATÉGICAS',
    title: 'Diretores e executivos',
    description:
      'Você domina o negócio. Mas uma objeção em inglês pode tirar a firmeza da sua resposta. Desenvolva clareza e presença para defender propostas e sustentar sua posição, mesmo sob pressão.',
  },
  {
    id: 'gestores',
    number: '02',
    category: 'CONEXÃO GLOBAL',
    title: 'Gestores de times globais',
    description:
      'Você conduz reuniões em inglês, mas hesita na hora de discordar ou dar um feedback difícil. Pratique como negociar prioridades, resolver impasses e encerrar a conversa com um próximo passo claro.',
  },
  {
    id: 'futuros-lideres',
    number: '03',
    category: 'PRÓXIMOS DESAFIOS',
    title: 'Futuros líderes',
    description:
      'Você tem uma boa ideia, mas procura a frase perfeita em inglês e perde a vez. Desenvolva segurança para entrar na conversa, apresentar propostas e mostrar o que pode contribuir.',
  },
] as const;

function ExecutiveVoice() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reducedMotion = useReducedMotion();
  return (
    <div className="audience-voice" ref={ref}>
      <div className="audience-voice-signal">
        <VoiceWaveform
          className="audience-waveform"
          state={visible && !reducedMotion ? 'listening' : 'idle'}
          bars={44}
        />
        <div className="audience-voice-axis">
          <span /> <span /> <span /> <span /> <span />
        </div>
      </div>
      <span className="audience-visual-caption">
        CLAREZA · NEGOCIAÇÃO · INFLUÊNCIA
      </span>
    </div>
  );
}

function GlobalConnections() {
  return (
    <div className="audience-global">
      <Globe />
      <svg className="audience-global-orbit" viewBox="0 0 360 240" fill="none">
        <ellipse
          cx="180"
          cy="118"
          rx="154"
          ry="48"
          transform="rotate(-22 180 118)"
          stroke="#c5a36555"
          strokeWidth="0.8"
        />
        <path
          d="M39 174 C109 224 305 128 324 63"
          stroke="#e8c786"
          strokeWidth="1.2"
          strokeDasharray="2 8"
          opacity="0.7"
        />
        <circle cx="44" cy="154" r="4" fill="#e8c786" />
        <circle cx="316" cy="77" r="3" fill="#e8c786" />
      </svg>
      <span className="audience-global-point audience-global-point-one" />
      <span className="audience-global-point audience-global-point-two" />
      <span className="audience-visual-caption">
        TIMES · CULTURAS · MERCADOS
      </span>
    </div>
  );
}

export function AudienceGuide() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      className="audience-guide"
      id="para-quem"
      aria-labelledby="audience-title"
    >
      <div className="audience-guide-heading">
        <h3 id="audience-title">Para quem é</h3>
      </div>
      <div className="audience-cards">
        {profiles.map((profile, index) => (
          <motion.div
            key={profile.id}
            className={`audience-card-wrap ${index === 1 ? 'audience-card-global' : ''}`}
            initial={{
              opacity: reducedMotion ? 1 : 0,
              y: reducedMotion ? 0 : 24,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.65,
              delay: index * 0.12,
            }}
          >
            <TiltCard
              className="audience-tilt"
              rotationFactor={3}
              perspective={1400}
              glare
              glareMaxOpacity={0.08}
            >
              <Card
                className="audience-card"
                role="article"
                aria-labelledby={`audience-${profile.id}-title`}
              >
                <CardHeader className="audience-card-header">
                  <div className="audience-card-top">
                    <span className="audience-card-category">
                      {profile.category}
                    </span>
                    <span className="audience-card-number" aria-hidden="true">
                      {profile.number}
                    </span>
                  </div>
                  <div className="audience-card-visual" aria-hidden="true">
                    {index === 0 ? (
                      <ExecutiveVoice />
                    ) : index === 1 ? (
                      <GlobalConnections />
                    ) : (
                      <LeadershipPromotion />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="audience-card-copy">
                  <CardTitle>
                    <h4 id={`audience-${profile.id}-title`}>{profile.title}</h4>
                  </CardTitle>
                  <CardDescription>
                    <p>{profile.description}</p>
                  </CardDescription>
                </CardContent>
              </Card>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
