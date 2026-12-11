import ResponsiveHeroSpeaker from "./ResponsiveHeroSpeaker";
import HeroHighlight from "./HeroHighlight";
import RegistrationAction from "./RegistrationAction";

export default function Hero() {
  return (
    <section className="hero-kv" aria-labelledby="kv-t">
      <div className="kv-pieces" aria-hidden="true" />
      <div className="wrap hero-composition">
        <div className="kv-text">
          <p className="hero-eyebrow">WEBINAR · ONLINE</p>
          <a className="hero-launch" href="https://webinar.michiganidiomas.com.br/?utm_source=calculadora&amp;utm_medium=referral&amp;utm_campaign=webinar-budget#inscricao" aria-label="10 de novembro de 2026, das 11h às 12h, horário de Brasília. Online. Ir para a inscrição">
            <span className="hero-launch-date">
              <time dateTime="2026-11-10T11:00:00-03:00">10 NOV 2026</time>
            </span>
            <span className="hero-launch-event">
              <strong>11h às 12h</strong>
              <span>Horário de Brasília</span>
            </span>
          </a>
          <h1 className="kv-title" id="kv-t">
            <span>Quanto do seu</span>{" "}
            <span>budget de inglês</span>{" "}
            <span className="hero-title-accent">vira resultado?</span>
          </h1>
          <p className="kv-sub">
            E o <HeroHighlight /> para mudar isso
          </p>
          <p className="kv-tag">Simule seu programa de idiomas e veja quanto se perde hoje com evasão e com conteúdo que não chega ao trabalho - e o quanto é possível recuperar com um programa personalizado.</p>
          <div className="hero-conversion">
          <div className="hero-ctas">
            <RegistrationAction href="https://webinar.michiganidiomas.com.br/?utm_source=calculadora&amp;utm_medium=referral&amp;utm_campaign=webinar-budget#inscricao">
              Garanta sua vaga!
            </RegistrationAction>
            <a className="layered-action shiny-action" href="https://webinar.michiganidiomas.com.br/?utm_source=calculadora&amp;utm_medium=referral&amp;utm_campaign=webinar-budget#agenda">
              <span className="shiny-action-rim" aria-hidden="true"></span>
              <span className="shiny-action-surface" aria-hidden="true"></span>
              <span className="shiny-action-light" aria-hidden="true"></span>
              <span className="layered-action-content">
                <span>
                  {"Ver o que você vai aprender"}
                </span>
                <svg data-icon="inline-end" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14m7-7-7 7-7-7"></path>
                </svg>
              </span>
            </a>
          </div>

          </div>
          <p className="scarcity">Com a autoridade dos especialistas do Michigan Education Hub, referência em idiomas há mais de 50 anos.</p>
        </div>
        <ResponsiveHeroSpeaker />
      </div>
      <div className="kv-band" aria-hidden="true" />
    </section>
  );
}
