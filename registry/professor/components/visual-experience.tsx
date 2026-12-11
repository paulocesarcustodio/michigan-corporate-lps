'use client';
import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'motion/react';
import { GlowingEffect } from './ui/glowing-effect';
import ScrollReveal from './ScrollReveal';
import BlurText from './BlurText';

const LightRays = lazy(() => import('./LightRays'));
const Noise = lazy(() => import('./Noise'));
const Particles = lazy(() => import('./Particles'));
const heroParticleColors = ['#e5bb75', '#c9a65f', '#f0d5a1'];

class VisualFallback extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useMotionSurface() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () =>
      setActive(visible && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: '150px' },
    );
    observer.observe(node);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return { ref, active };
}

export function HeroAtmosphere() {
  const { ref, active } = useMotionSurface();
  return (
    <div ref={ref} className="hero-atmosphere" aria-hidden="true">
      <div className="hero-light-surface">
        <div className="stage-light-static" />
        {active && (
          <VisualFallback>
            <Suspense fallback={null}>
              <LightRays
                className="hero-light-rays"
                raysOrigin="top-right-diagonal"
                raysColor="#e5bb75"
                raysSpeed={0.8}
                lightSpread={1.15}
                rayLength={2.3}
                fadeDistance={1.2}
                saturation={0.8}
                followMouse={false}
                mouseInfluence={0}
                noiseAmount={0.025}
              />
            </Suspense>
          </VisualFallback>
        )}
      </div>
      {active && (
        <VisualFallback>
          <Suspense fallback={null}>
            <div className="hero-noise">
              <Noise patternAlpha={18} patternRefreshInterval={6} />
            </div>
          </Suspense>
        </VisualFallback>
      )}
      {active && (
        <VisualFallback>
          <Suspense fallback={null}>
            <div className="hero-particles">
              <Particles
                particleCount={200}
                particleSpread={10}
                particleColors={heroParticleColors}
                speed={0.18}
                particleBaseSize={75}
                sizeRandomness={0.65}
                alphaParticles
                disableRotation
                moveParticlesOnHover={false}
                pixelRatio={1.5}
              />
            </div>
          </Suspense>
        </VisualFallback>
      )}
    </div>
  );
}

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

export function GoldGlow() {
  const reduced = useReducedMotion();
  return (
    <GlowingEffect
      spread={55}
      borderWidth={2}
      proximity={85}
      inactiveZone={0.12}
      disabled={!!reduced}
      movementDuration={0.8}
      className="executive-glow"
    />
  );
}

export function LeadershipStatement() {
  return (
    <div className="leadership-statement">
      <ScrollReveal
        baseOpacity={0.6}
        baseRotation={0}
        wordOffset={10}
        enableBlur={false}
        wordAnimationEnd="top 40%"
        containerClassName="leadership-scroll"
        textClassName="leadership-scroll-text"
      >
        Fluência ≠ influência
      </ScrollReveal>
    </div>
  );
}

export function ExecutivePortrait() {
  return (
    <div className="executive-portrait-body">
      <div className="executive-portrait-photo">
        <img
          src="/assets/giovanni-retrato-oficial.webp"
          alt="Giovanni Begossi, El Professor da Oratória, em retrato executivo"
          width={1100}
          height={1650}
          loading="lazy"
        />
      </div>
      <div className="executive-portrait-name">
        <span>EL PROFESSOR</span>
        <strong>
          Comunicação que
          <br />
          convence.
        </strong>
      </div>
      <div className="executive-portrait-award">
        <strong>2×</strong>
        <span>
          CAMPEÃO BRASILEIRO
          <br />
          DE ORATÓRIA
        </span>
      </div>
    </div>
  );
}
