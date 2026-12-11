import MichiganClients from './MichiganClients';


export default function Speaker() {
  return (
    <section className="dark deep grain" id="andre" aria-labelledby="ab-t">
      <div className="wrap">
        <div className="about-grid speaker-profile">
          <figure className="portrait speaker-portrait">
            <div className="speaker-photo">
              <img src="/assets/images/andre-genovese.jpg" alt="André Genovese falando ao microfone em um palco" width="853" height="1066" />
            </div>
            <figcaption className="speaker-caption">
              <blockquote className="quote">
                {"“Fluência é um dos maiores legados que um RH pode deixar para a vida de um executivo.”"}
              </blockquote>
            </figcaption>
          </figure>
          <div className="speaker-bio">
            <p className="eyebrow">
              {"Quem conduz"}
            </p>
            <h2 id="ab-t">
              {"André "}
              <span>
                {"Genovese"}
              </span>
            </h2>
            <p className="speaker-role">
              {"CEO do Michigan Education Hub"}
            </p>
            <p className="lead">
              {"Há 15 anos à frente do Michigan, liderou o reposicionamento da empresa para o mercado corporativo. Constrói programas de idiomas customizados, híbridos e consultivos, com foco em acelerar a fluência de líderes e conectar o idioma à jornada de desenvolvimento executivo."}
            </p>
            <p className="lead">
              {"Também é sócio da Share People Hub e da Humanship, comunidade de líderes de RH, e professor da Escola de Negócios do Colégio Porto Seguro."}
            </p>
          </div>
          <div className="facts speaker-facts">
            <div>
              <b>
                {"50+"}
              </b>
              <span>
                {"anos de Michigan Education Hub"}
              </span>
            </div>
            <div>
              <b>
                {"15"}
              </b>
              <span>
                {"anos à frente do Michigan"}
              </span>
            </div>
            <div>
              <b>
                {"10"}
              </b>
              <span>
                {"anos como sócio da Share People Hub"}
              </span>
            </div>
          </div>
        </div>
        <MichiganClients />
      </div>
    </section>
  );
}
