import { PlanningFaq } from "../planning-faq";

export function Planning() {
  return (
<section
        className="planning-faq"
        id="duvidas"
        aria-labelledby="planning-faq-title"
      >
        <div className="container planning-faq-layout">
          <div>
            <p className="eyebrow">PARA RH E T&D</p>
            <h2 id="planning-faq-title">
              Antes de reunir
              <br />
              <em>sua turma.</em>
            </h2>
          </div>
          <PlanningFaq />
        </div>
      </section>
  );
}
