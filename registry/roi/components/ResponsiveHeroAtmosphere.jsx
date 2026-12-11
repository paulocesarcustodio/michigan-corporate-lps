'use client';

import { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

const HeroAtmosphere = dynamic(() => import('./HeroAtmosphere'), { ssr: false });
const desktopQuery = '(min-width: 1001px)';
const subscribe = notify => {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
};
const getSnapshot = () => window.matchMedia(desktopQuery).matches;
const getServerSnapshot = () => false;

// Match the webinar's desktop-only atmosphere. Grainient handles reduced motion.
export default function ResponsiveHeroAtmosphere() {
  const isDesktop = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return isDesktop ? <HeroAtmosphere /> : null;
}
