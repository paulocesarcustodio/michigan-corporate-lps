import { MichiganBrand } from './brand';

const michiganSocialLinks = [
  ['LinkedIn', 'linkedin', 'https://br.linkedin.com/company/michigan-idiomas'],
  ['Instagram', 'instagram', 'https://www.instagram.com/michiganidiomas/'],
  [
    'YouTube',
    'youtube',
    'https://www.youtube.com/channel/UCuKSmcEn2UlYC4Yyy4TAh0Q',
  ],
  [
    'Facebook',
    'facebook',
    'https://www.facebook.com/MichiganIdiomasValinhos/?locale=pt_BR',
  ],
  ['TikTok', 'tiktok', 'https://www.tiktok.com/@michiganidiomas'],
] as const;

const giovanniSocialLinks = [
  ['LinkedIn', 'linkedin', 'https://www.linkedin.com/in/giovannibegossi/'],
  ['Instagram', 'instagram', 'https://www.instagram.com/elprofessordaoratoria/'],
  ['YouTube', 'youtube', 'https://www.youtube.com/@elprofessordaoratoria'],
  ['TikTok', 'tiktok', 'https://www.tiktok.com/@elprofessordaoratoria'],
] as const;

const socialGroups = [
  { id: 'michigan', name: 'Michigan', links: michiganSocialLinks },
  { id: 'giovanni', name: 'Giovanni Begossi', links: giovanniSocialLinks },
] as const;

const sitemap = [
  ['Início', '/#hero'],
  ['Soluções', '/in-person'],
  ['Sobre', '/sobre'],
  ['Unidades', '/unidade'],
  ['Contato', '/contato'],
  ['Política de Privacidade Michigan', '/politicas-de-privacidade'],
] as const;

export function MichiganFooter() {
  return (
    <footer className="michigan-footer" id="rodape">
      <div className="container">
        <div className="michigan-footer-columns">
          <div className="michigan-footer-company">
            <a
              href="https://www.michiganidiomas.com.br/"
              aria-label="Site oficial Michigan"
            >
              <MichiganBrand />
            </a>
            <p>© Michigan. Todos os direitos reservados</p>
          </div>
          <div className="michigan-footer-social-group">
            <h2 id="footer-social-title">Redes Sociais</h2>
            <div className="michigan-footer-social-columns">
              {socialGroups.map(({ id, name, links }) => (
                <nav key={id} aria-labelledby={`footer-social-${id}`}>
                  <h3 id={`footer-social-${id}`}>{name}</h3>
                  <ul className="michigan-footer-socials">
                    {links.map(([label, icon, href]) => (
                      <li key={icon}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${label} — ${name}`}
                        >
                          <img
                            src={`/assets/michigan-footer/${icon}.svg`}
                            width={24}
                            height={24}
                            alt=""
                          />
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <nav aria-labelledby="footer-sitemap-title">
            <h2 id="footer-sitemap-title">Sitemap</h2>
            <ul>
              {sitemap.map(([label, path]) => (
                <li key={label}>
                  <a href={`https://www.michiganidiomas.com.br${path}`}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="michigan-footer-contact">
            <h2>Contato</h2>
            <a
              href="https://wa.me/5519991209914?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20Michigan%20%C3%97%20El%20Professor%20e%20gostaria%20de%20falar%20com%20um%20especialista%2E"
              target="_blank"
              rel="noopener noreferrer"
            >
              (19) 99120-9914
            </a>
            <a href="mailto:corporate@michiganidiomas.com.br">
              corporate@michiganidiomas.com.br
            </a>
          </div>
        </div>
        <img
          className="michigan-footer-watermark"
          src="/assets/michigan-footer/wordmark.svg"
          width={1342}
          height={310}
          alt=""
          aria-hidden="true"
        />
      </div>
    </footer>
  );
}
