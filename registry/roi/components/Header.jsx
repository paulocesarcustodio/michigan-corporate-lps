import { EventPromotion, NavCountdown } from './EventClock';
import RegistrationAction from './RegistrationAction';

export default function Header({ registrationHref = '#inscricao' }) {
  return (
    <header className="executive-header">
      <div className="top executive-navbar" data-hidden="false">
        <div className="wrap executive-nav-body" data-compact="false">
          <a className="logo executive-nav-brand" aria-label="Michigan — início" href="#topo">
            <img className="michigan-official-brand" src="/assets/images/michigan-official.svg" alt="Michigan" width="145" height="29" />
          </a>
          <NavCountdown />
          <div className="top-right">
          <EventPromotion fallback={
            <RegistrationAction className="executive-nav-cta solutions-cta" href="https://www.michiganidiomas.com.br/para-sua-empresa">
              Conheça nossas soluções
            </RegistrationAction>
          }>
            <RegistrationAction className="executive-nav-cta" href={registrationHref}>
              Garanta sua vaga
            </RegistrationAction>
          </EventPromotion>
          </div>
        </div>
      </div>
    </header>
  );
}
