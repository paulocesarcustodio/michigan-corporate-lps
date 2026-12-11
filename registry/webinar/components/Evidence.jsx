import CountUp from './CountUp';

export default function Evidence() {
  return (
    <section className="light" aria-labelledby="virada-t">
      <div className="wrap">
        <div className="turn-head">
          <div>
            <p className="eyebrow">
              {"O ponto cego do RH"}
            </p>
            <p className="neq" id="virada-t">
              {"Benefício "}
              <span className="sym">
                {"≠"}
              </span>
              {" "}
              <span className="serif">
                {"performance."}
              </span>
            </p>
          </div>
          <p className="lead">
            {"Na maioria das empresas, o inglês ainda é tratado como benefício: um subsídio para quem pede, sem nivelamento, sem prioridade e sem meta. Enquanto isso, o RH é cobrado para provar retorno de cada real investido em desenvolvimento."}
          </p>
        </div>
        <div className="stats">
          <div className="stat">
            <b>
              <CountUp value={1} />{"%"}
            </b>
            <p>
              {"das empresas brasileiras calcula o ROI do que investe em treinamento e desenvolvimento."}
            </p>
            <cite>
              {"ABTD · Panorama do Treinamento no Brasil 2025/2026"}
            </cite>
          </div>
          <div className="stat">
            <b className="stat-ranking">
              <CountUp value={75} delay={.11} />
              <span className="stat-ordinal-text">
                {"º"}
              </span>
              <svg className="stat-ordinal" viewBox="0 0 24 32" aria-hidden="true" focusable="false">
                <circle cx="12" cy="10" r="7"></circle>
                <path d="M5 25H19"></path>
              </svg>
            </b>
            <p>
              {"é a posição do Brasil entre 123 países em proficiência em inglês. Fala e escrita são os pontos mais fracos."}
            </p>
            <cite>
              {"EF English Proficiency Index 2025"}
            </cite>
          </div>
          <div className="stat">
            <b>
              <small>
                {"até"}
              </small>
              <CountUp value={30} delay={.22} />{"%"}
            </b>
            <p>
              {"é a taxa média de conclusão de treinamentos corporativos no formato de autoestudo."}
            </p>
            <cite>
              {"Talaera · guia de implantação de treinamento de idiomas"}
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}
