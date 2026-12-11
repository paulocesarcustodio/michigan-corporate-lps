import { useId } from 'react';
export function ClientLogos({ items, title, label = "Empresas clientes" }) {
  const titleId = useId();
  return (
    <div className="michigan-clients corporate-client-logos" style={{ "--corporate-desktop-rows": Math.max(1, Math.ceil(items.length / 6)), "--corporate-mobile-rows": Math.max(1, Math.ceil(items.length / 3)) }} role="region" aria-labelledby={titleId}>
      <h2 id={titleId} className="michigan-clients-title">
        {title ?? <>Empresas que confiam <br /><em>no Michigan.</em></>}
      </h2>
      <ul className="michigan-client-grid" aria-label={label}>
        {items.map(({ name, src, width, height }) => (
          <li key={name}>
            <img
              src={src}
              alt={name}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
