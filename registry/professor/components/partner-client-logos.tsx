import { featuredPartnerClients } from '../lib/partner-clients';

export function PartnerClientLogos() {
  return (
    <div className="partner-client-logos">
      <div className="partner-client-carousel partner-client-carousel-static">
        <ul data-logo-row>
          {featuredPartnerClients.map(({ name, partner, src, width, height }) => (
            <li data-logo-slot key={name}>
              <img
                src={src}
                alt={name}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
              />
              <span className="sr-only">— cliente do {partner}.</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
