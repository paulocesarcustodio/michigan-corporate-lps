'use client';

import BlurText from "../BlurText";

export function HeroTitle() {
  return (
    <h1
      className="hero-title"
      aria-label="Seu líder já sabe o que dizer. E quando precisa dizer em inglês?"
    >
      {[
        'Seu líder já sabe',
        'o que dizer.',
        'E quando precisa',
        'dizer em inglês?',
      ].map((line, i) => (
        <span
          className={`hero-title-mask ${i > 1 ? 'serif-line' : ''}`}
          key={line}
          aria-hidden="true"
        >
          <BlurText
            text={line}
            animateBy="words"
            delay={110}
            startDelay={i * 240}
            stepDuration={0.65}
            animationFrom={{ opacity: 0.25, y: 14, filter: 'blur(2px)' }}
            animationTo={[{ opacity: 1, y: 0, filter: 'blur(0px)' }]}
            easing={(t) => 1 - Math.pow(1 - t, 3)}
          />
        </span>
      ))}
    </h1>
  );
}
