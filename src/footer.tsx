import type { ReactNode } from 'react';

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

const sitemap = [
  ['Início', '/#hero'],
  ['Soluções', '/in-person'],
  ['Sobre', '/sobre'],
  ['Unidades', '/unidade'],
  ['Contato', '/contato'],
  ['Política de Privacidade Michigan', '/politicas-de-privacidade'],
] as const;

type SocialGroup = { id: string; name: string; links: ReadonlyArray<readonly [string, string, string]> };
export interface FooterProps {
  partnerGroups?: SocialGroup[];
  brand?: ReactNode;
  iconBase?: string;
  contactHref?: string;
}
const institutional = { id: 'michigan', name: 'Michigan', links: michiganSocialLinks };
export function MichiganFooter({
  partnerGroups = [], brand, iconBase = 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/webinar/assets/michigan-footer',
  contactHref = 'https://wa.me/5519991209914',
}: FooterProps = {}) {
  const socialGroups = [institutional, ...partnerGroups];
  return (
    <footer className="michigan-footer corporate-footer" id="rodape">
      <div className="container">
        <div className="michigan-footer-columns">
          <div className="michigan-footer-company">
            <a
              href="https://www.michiganidiomas.com.br/"
              aria-label="Site oficial Michigan"
            >
              {brand ?? <img className="michigan-official-brand" src="https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/michigan-official.svg" alt="Michigan" width={145} height={29} />}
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
                            src={`${iconBase}/${icon}.svg`}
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
              href={contactHref}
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
          src={`${iconBase}/wordmark.svg`}
          width={1342}
          height={310}
          alt=""
          aria-hidden="true"
        />
      </div>
    </footer>
  );
}
