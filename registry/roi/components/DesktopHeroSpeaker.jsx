'use client';

import HeroAtmosphere from './HeroAtmosphere';
import HeroImage from './HeroImage';

export default function DesktopHeroSpeaker() {
  return <>
    <HeroAtmosphere />
    <figure className="hero-speaker">
    <div className="hero-speaker-image">
      <HeroImage src="/assets/images/andre-hero-cutout.png" width="1088" height="1445" alt="André Genovese falando ao microfone durante um evento." fetchPriority="high" decoding="async" />
    </div>
    </figure>
  </>;
}
