'use client';

import { Component, Suspense, lazy, useEffect, useRef, useState, type ReactNode } from "react";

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
