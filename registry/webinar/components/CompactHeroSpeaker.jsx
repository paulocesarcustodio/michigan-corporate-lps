import HeroSpeakerIdentity from './HeroSpeakerIdentity';
import WebinarSeal from './WebinarSeal';
import HeroImage from './HeroImage';

export default function CompactHeroSpeaker({ withAvatar = true }) {
  return <div className="hero-speaker-compact">
    <a className="hero-compact-presenter" href="#andre" aria-label="Conheça André Genovese, CEO do Michigan Education Hub">
      <span className="hero-compact-avatar">
        {withAvatar && <HeroImage src="/assets/images/speaker-avatar.jpg" width="400" height="400" alt="" decoding="async" />}
      </span>
      <HeroSpeakerIdentity />
    </a>
    <WebinarSeal />
  </div>;
}
