import { EventPromotion } from './EventClock';
import HeroImage from './HeroImage';
import WebinarSeal from './WebinarSeal';

export default function WebinarHeroScene() {
  return <EventPromotion>
    <div className="webinar-hero-scene">
      <div className="webinar-hero-scenery" aria-hidden="true" />
      <div className="webinar-hero-portrait">
        <HeroImage src="/assets/images/andre-hero-cutout.png" width="1088" height="1445"
          alt="André Genovese falando ao microfone durante um evento." decoding="async" fetchPriority="high" />
      </div>
      <WebinarSeal />
    </div>
  </EventPromotion>;
}
