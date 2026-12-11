import { MichiganBrand } from "../brand";

import { Reveal } from "./Reveal";

import { ExecutivePortrait } from "./ExecutivePortrait";

import { PartnerClientLogos } from "../partner-client-logos";

export function Authority() {
  return (
<section className="section authority light-section" id="autoridade">
        <div className="container">
          <Reveal className="section-intro">
            <p className="eyebrow">04 / QUEM ESTÁ POR TRÁS</p>
            <span className="section-side-note">
              EXPERIÊNCIA QUE SUSTENTA A ENTREGA
            </span>
          </Reveal>
          <div className="authority-layout">
            <Reveal className="portrait-wrap">
              <ExecutivePortrait />
            </Reveal>
            <Reveal className="authority-copy" delay={100}>
              <p className="eyebrow">EL PROFESSOR DA ORATÓRIA</p>
              <h2>
                Giovanni
                <br />
                <em>Begossi.</em>
              </h2>
              <p className="authority-lead">
                Oratória que conquista plateias. <br />
                Comunicação que forma líderes.
              </p>
              <ul className="authority-list">
                <li>
                  Bicampeão brasileiro de oratória e juiz-chefe em dois
                  campeonatos mundiais de debate.
                </li>
                <li>
                  Mais de 20 prêmios de oratória e debate em três línguas.
                  Experiência em treinamentos em português, inglês e espanhol.
                </li>
                <li>
                  Palestrante internacional, TEDx Speaker e autor de dois
                  best-sellers, com mais de 5 milhões de seguidores.
                </li>
                <li>
                  Mentor de executivos, com treinamentos in-company e atuação
                  junto ao GATE, BOPE e Exército Brasileiro (EsAO).
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
        <div
          className="partner-clients"
          aria-labelledby="partner-clients-title"
        >
          <div className="container">
            <div className="partner-clients-heading">
              <h3 id="partner-clients-title">
                Empresas que confiam
                <br />
                <em>no Michigan e no El Professor.</em>
              </h3>
            </div>
            <PartnerClientLogos />
          </div>
        </div>
        <div className="container">
          <Reveal className="michigan-authority">
            <div>
              <MichiganBrand className="michigan-authority-logo" onLight />
              <h3>
                Tradição no idioma.
                <br />
                <em>Visão de negócio.</em>
              </h3>
            </div>
            <p>
              Mais de 50 anos de excelência, com uma estrutura especializada no
              atendimento B2B. Parceira estratégica de RHs e equipes de T&D na
              criação de programas customizados e no desenvolvimento de líderes
              em escala global.
            </p>
            <div className="michigan-years">
              <strong>
                50<span>+</span>
              </strong>
              <span>ANOS DE EXCELÊNCIA</span>
            </div>
          </Reveal>
        </div>
      </section>
  );
}
