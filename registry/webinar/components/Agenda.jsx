import AgendaEntrance from './AgendaEntrance';

export default function Agenda() {
  return (
    <section className="light agenda-section" id="agenda" aria-labelledby="ag-t">
      <div className="wrap">
        <AgendaEntrance intro={
          <div className="agenda-intro">
            <p className="eyebrow">O que vai acontecer</p>
            <div className="agenda-title-anchor">
              <h2 id="ag-t">Uma hora, <span className="serif">sem enrolação</span>.</h2>
            </div>
            <p className="lead">
              Separe papel e caneta. A sessão é interativa e focada em problemas reais – e a gente conta com a sua participação ativa.
            </p>
          </div>
        }>
          <ol className="agenda-moments" aria-label="Os quatro momentos da sessão">
            <li className="agenda-moment">
              <span className="agenda-marker" aria-hidden="true" />
              <div className="agenda-moment-copy">
                <div className="agenda-moment-meta">
                  <span className="agenda-moment-number">Momento 01</span>
                </div>
                <h3>Descubra o real problema</h3>
                <p>Por que o investimento em idiomas não vira performance, e quais públicos priorizar.</p>
              </div>
            </li>
            <li className="agenda-moment">
              <span className="agenda-marker" aria-hidden="true" />
              <div className="agenda-moment-copy">
                <div className="agenda-moment-meta">
                  <span className="agenda-moment-number">Momento 02</span><span className="agenda-case-label">Case real</span>
                </div>
                <h3>Validação na prática</h3>
                <p>Um caso real de empresa que transformou o programa de idiomas em resultado.</p>
              </div>
            </li>
            <li className="agenda-moment">
              <span className="agenda-marker" aria-hidden="true" />
              <div className="agenda-moment-copy">
                <div className="agenda-moment-meta">
                  <span className="agenda-moment-number">Momento 03</span>
                </div>
                <h3>Como resolver</h3>
                <p>O caminho para sair do subsídio genérico e chegar a um programa ligado a indicadores.</p>
              </div>
            </li>
            <li className="agenda-moment">
              <span className="agenda-marker" aria-hidden="true" />
              <div className="agenda-moment-copy">
                <div className="agenda-moment-meta">
                  <span className="agenda-moment-number">Momento 04</span>
                </div>
                <h3>Perguntas abertas</h3>
                <p>Espaço para trazer os desafios da sua empresa e tirar dúvidas ao vivo.</p>
              </div>
            </li>
          </ol>
        </AgendaEntrance>
      </div>
    </section>
  );
}
