import { elProfessorClients } from '../lib/el-professor-clients';

export function ElProfessorClientLogos() {
  const midpoint = Math.ceil(elProfessorClients.length / 2);
  const rows = [elProfessorClients.slice(0, midpoint), elProfessorClients.slice(midpoint)];
  return (
    <div className="client-logo-motion">
      {rows.map((logos, row) => (
        <div className="client-logo-window" key={row}>
          <div className={`client-logo-track client-logo-track-${row}`}>
            {[0, 1].map((copy) => (
              <ul
                className="client-logo-group"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {logos.map(({ name, file, width, height, blendBackground, padded }) => (
                  <li key={file} data-logo-background={blendBackground ? 'blend' : undefined} data-logo-padded={padded || undefined} data-logo-shape={width / height < 1.8 ? 'compact' : width / height > 3 ? 'wide' : undefined}>
                    <img
                      src={`/assets/el-professor-clientes/${file}`}
                      alt={copy ? '' : name}
                      width={width}
                      height={height}
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
