import { AudienceGuide } from "../audience-guide";

import { PartnershipStory } from "../partnership-story";

export function Partnership() {
  return (
<section className="partnership" id="parceria">
        <div className="section light-section partnership-editorial">
          <div className="container">
            <PartnershipStory />
          </div>
        </div>
        <div className="section light-section partnership-audience">
          <div className="container">
            <AudienceGuide />
          </div>
        </div>
      </section>
  );
}
