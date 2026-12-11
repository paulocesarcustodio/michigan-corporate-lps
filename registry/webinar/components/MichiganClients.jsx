import { michiganClients } from '../lib/michigan-clients';

export default function MichiganClients() {
  return (
    <div className="michigan-clients" role="region" aria-labelledby="michigan-clients-title">
      <h2 id="michigan-clients-title" className="michigan-clients-title">
        Empresas que confiam <br />
        <em>no Michigan.</em>
      </h2>
      <ul className="michigan-client-grid" aria-label="Principais empresas clientes do Michigan">
        {michiganClients.map(({ name, file, width, height }) => (
          <li key={name}>
            <img
              src={`/assets/michigan-clients-gold/${file}.svg?v=2`}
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
