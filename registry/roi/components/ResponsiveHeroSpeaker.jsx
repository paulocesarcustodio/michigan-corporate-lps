'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import CompactHeroSpeaker from './CompactHeroSpeaker';

const desktopQuery = '(min-width: 1001px)';
const subscribe = callback => {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const getSnapshot = () => window.matchMedia(desktopQuery).matches;
const getServerSnapshot = () => null;
const DesktopHeroSpeaker = dynamic(() => import('./DesktopHeroSpeaker'), {
  ssr: false,
  loading: () => null,
});

export default function ResponsiveHeroSpeaker() {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // The server returns identity text without requesting either photo. The viewport
  // determines which image and, on desktop only, which GPU bundle is mounted.
  return <div className="hero-speaker-slot" data-speaker-view={isDesktop === null ? 'pending' : isDesktop ? 'desktop' : 'compact'}>
    {isDesktop && <DesktopHeroSpeaker />}
    {/* Keep identity and seal mounted through hydration and viewport changes. */}
    <CompactHeroSpeaker withAvatar={isDesktop === false} />
  </div>;
}
