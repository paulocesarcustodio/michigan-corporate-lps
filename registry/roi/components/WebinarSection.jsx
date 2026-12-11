import AnimatedTitle from './AnimatedTitle';
import ResponsiveHeroSpeaker from "./ResponsiveHeroSpeaker";
import { EventPromotion } from './EventClock';
import RegistrationAction from "./RegistrationAction";

export default function WebinarSection() {
  return (
    <EventPromotion>
    <section className="hero-kv webinar-art" id="webinar" aria-labelledby="webinar-title">
      <div className="kv-pieces" aria-hidden="true" />
      <div className="wrap hero-composition">
        <div className="kv-text">
          <p className="hero-eyebrow">Webinar gratuito</p>
          <a className="hero-launch" href="https://webinar.michiganidiomas.com.br/?utm_source=calculadora&amp;utm_medium=referral&amp;utm_campaign=webinar-budget#inscricao" aria-label="10 de novembro de 2026, das 11h às 12h, horário de Brasília. Online. Ir para a inscrição">
            <span className="hero-launch-date">
              <time dateTime="2026-11-10T11:00:00-03:00">10 NOV 2026</time>
            </span>
            <span className="hero-launch-event">
              <strong>11h às 12h</strong>
              <span>Horário de Brasília</span>
            </span>
          </a>
          <AnimatedTitle as="h2" className="kv-title" id="webinar-title">
            Você já viu o tamanho do desperdício. <span className="hero-title-accent">Agora veja como reverter.</span>
          </AnimatedTitle>
          <p className="kv-tag">Em uma hora, o framework para transformar o investimento em idiomas em resultado de negócio.</p>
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
    </EventPromotion>
  );
}
