import { Reveal } from "./Reveal";

import { LeadershipStatement } from "./LeadershipStatement";

export function LeadershipGap() {
  return (
<section className="section gap-section stage-textured" id="lacuna">
        <div className="container">
          <Reveal className="section-intro">
            <p className="eyebrow">01 / O PONTO DE VIRADA</p>
          </Reveal>
          <div className="gap-layout">
            <Reveal>
              <LeadershipStatement />
            </Reveal>
            <Reveal className="gap-copy" delay={100}>
              <p className="lead">
                Ser compreendido é o começo. <br />
                Conquistar adesão exige mais.
              </p>
              <p>
                Um líder pode dominar o idioma e ainda ter dificuldade para
                defender uma proposta, contornar objeções ou mobilizar uma
                equipe internacional.
              </p>
              <p>
                Para influenciar, é preciso estruturar argumentos, transmitir
                confiança e adaptar a mensagem a quem ouve. Competências que vão
                além do vocabulário e da gramática.
              </p>
              <div className="gap-takeaway">
                <p>
                  Inglês corporativo e oratória no mesmo treinamento.
                  <br />
                  <strong>
                    Para desenvolver fluência e influência, juntas.
                  </strong>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
  );
}
