import ResponsiveHeroSpeaker from "./ResponsiveHeroSpeaker";
import HeroHighlight from "./HeroHighlight";

export default function Hero() {
  return (
    <section className="hero-kv" aria-labelledby="kv-t">
      <div className="kv-pieces" aria-hidden="true" />
      <div className="wrap hero-composition">
        <div className="kv-text">
          <p className="hero-eyebrow">WEBINAR · ONLINE</p>
          <h1 className="kv-title" id="kv-t">
            <span>Por que sua empresa</span>{" "}
            <span className="hero-title-accent">queima budget</span>{" "}
            <span>com idiomas</span>
          </h1>
          <p className="kv-sub">
            E o <HeroHighlight /> para mudar isso
          </p>
          <p className="kv-tag">Uma sessão prática de diagnóstico para RH e T&D. Não é uma palestra.</p>
          <div className="hero-conversion">
            <div className="hero-ctas hero-closed-notice">
              <div className="hero-closed-copy">
                <p className="hero-closed-title">Inscrições encerradas</p>
                <p className="hero-closed-note">Novos temas em breve</p>
              </div>
              <a className="hero-agenda-link" href="#agenda">
                <span>Ver o que você vai aprender</span>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14m7-7-7 7-7-7"></path>
                </svg>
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
