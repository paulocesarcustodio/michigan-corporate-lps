'use client';

import { useEffect } from 'react';
import { mountNavbar, mountGoldGlow, mountSpeakerMagnet } from '../lib/visual-effects';
import { mountSmoothScroll } from '../lib/smooth-scroll';
import { mountReveals } from '../lib/reveal';

export default function RuntimeEffects() {
  useEffect(() => {
    const cleanup = [mountSmoothScroll(), mountNavbar(), mountGoldGlow(), mountSpeakerMagnet(), mountReveals()];
    return () => {
      cleanup.reverse().forEach(dispose => dispose?.());
    };
  }, []);
  return null;
}
