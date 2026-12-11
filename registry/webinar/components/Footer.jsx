
export default function Footer() {
  return (
    <footer className="michigan-footer" id="rodape">
      <div className="container">
        <div className="michigan-footer-columns">
          <div className="michigan-footer-company">
            <a href="https://www.michiganidiomas.com.br/" aria-label="Site oficial Michigan">
              <img className="michigan-official-brand" src="/assets/images/michigan-official.svg" alt="Michigan" width="145" height="29" />
            </a>
            <p>
              {"© Michigan. Todos os direitos reservados"}
            </p>
          </div>
          <div className="michigan-footer-social-group">
            <h2 id="footer-social-title">
              {"Redes Sociais"}
            </h2>
            <div className="michigan-footer-social-columns">
              <nav aria-labelledby="footer-social-michigan">
                <h3 id="footer-social-michigan">
                  {"Michigan"}
                </h3>
                <ul className="michigan-footer-socials">
                  <li>
                    <a href="https://br.linkedin.com/company/michigan-idiomas" target="_blank" rel="noopener" aria-label="LinkedIn — Michigan">
                      <img src="/assets/michigan-footer/linkedin.svg" width="24" height="24" alt="" />
                      {"LinkedIn"}
                    </a>
                  </li>
                  <li>
                    <a href="https://www.instagram.com/michiganidiomas/" target="_blank" rel="noopener" aria-label="Instagram — Michigan">
                      <img src="/assets/michigan-footer/instagram.svg" width="24" height="24" alt="" />
                      {"Instagram"}
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/channel/UCuKSmcEn2UlYC4Yyy4TAh0Q" target="_blank" rel="noopener" aria-label="YouTube — Michigan">
                      <img src="/assets/michigan-footer/youtube.svg" width="24" height="24" alt="" />
                      {"YouTube"}
                    </a>
                  </li>
                  <li>
                    <a href="https://www.facebook.com/MichiganIdiomasValinhos/?locale=pt_BR" target="_blank" rel="noopener" aria-label="Facebook — Michigan">
                      <img src="/assets/michigan-footer/facebook.svg" width="24" height="24" alt="" />
                      {"Facebook"}
                    </a>
                  </li>
                  <li>
                    <a href="https://www.tiktok.com/@michiganidiomas" target="_blank" rel="noopener" aria-label="TikTok — Michigan">
                      <img src="/assets/michigan-footer/tiktok.svg" width="24" height="24" alt="" />
                      {"TikTok"}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <nav aria-labelledby="footer-sitemap-title">
            <h2 id="footer-sitemap-title">
              {"Sitemap"}
            </h2>
            <ul>
              <li>
                <a href="https://www.michiganidiomas.com.br/" target="_blank" rel="noopener">
                  {"Início"}
                </a>
              </li>
              <li>
                <a href="https://www.michiganidiomas.com.br/in-person" target="_blank" rel="noopener">
                  {"Soluções"}
                </a>
              </li>
              <li>
                <a href="https://www.michiganidiomas.com.br/sobre" target="_blank" rel="noopener">
                  {"Sobre"}
                </a>
              </li>
              <li>
                <a href="https://www.michiganidiomas.com.br/unidade" target="_blank" rel="noopener">
                  {"Unidades"}
                </a>
              </li>
              <li>
                <a href="https://www.michiganidiomas.com.br/contato" target="_blank" rel="noopener">
                  {"Contato"}
                </a>
              </li>
              <li>
                <a href="https://www.michiganidiomas.com.br/politicas-de-privacidade" target="_blank" rel="noopener">
                  {"Política de Privacidade Michigan"}
                </a>
              </li>
            </ul>
          </nav>
          <div className="michigan-footer-contact">
            <h2>
              {"Contato"}
            </h2>
            <a href="tel:+5519991209914">
              {"(19) 99120-9914"}
            </a>
            <a href="mailto:corporate@michiganidiomas.com.br">
              {"corporate@michiganidiomas.com.br"}
            </a>
          </div>
        </div>
        <img className="michigan-footer-watermark" src="/assets/michigan-footer/wordmark.svg" width="1342" height="310" alt="" aria-hidden="true" />
      </div>
    </footer>
  );
}
