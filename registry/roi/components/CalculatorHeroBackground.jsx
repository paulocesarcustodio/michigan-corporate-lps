'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

const Threads = dynamic(() => import('./reactbits/Threads'), { ssr: false });
const query = '(prefers-reduced-motion: reduce)';
const subscribe = notify => {
  const media = window.matchMedia(query);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const getSnapshot = () => window.matchMedia(query).matches;

export default function CalculatorHeroBackground() {
  const reduced = useSyncExternalStore(subscribe, getSnapshot, () => true);
  return <div className="calculator-hero-art" aria-hidden="true">
    <svg className="calculator-hero-fallback" viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 28 }, (_, i) => <path key={i}
        d={`M -120 ${425 + i * 5} C 360 ${640 + i * 4}, 790 ${90 + i * 7}, 1560 ${80 + i * 5}`}
        fill="none" stroke="currentColor" strokeWidth=".6" />)}
    </svg>
    <Threads className="calculator-hero-threads"
      color="#C2A56C" accentColor="#7785A7" lineCount={56}
      amplitude={1.15} distance={.18} thickness={.65} softness={.12}
      speed={.16} waves={.7} split={.08} fray={.4} angle={-18}
      seed={2} taper={.45} brightness={1.6} fade={.18} opacity={.7}
      enableMouseInteraction={false} parting={0} paused={reduced} />
  </div>;
}
