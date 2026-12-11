import { ArrowUpRight } from "lucide-react";

import { Reveal } from "./Reveal";

import { ContactForm } from "../contact-form";

import { whatsapp } from "../../lib/content";

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.22 8.22 0 1 1 6.97 3.84zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}

export function Contact() {
  return (
<section className="section contact stage-textured" id="contato">
        <div className="container contact-layout">
          <Reveal className="contact-copy">
            <p className="eyebrow">06 / VAMOS CONVERSAR</p>
            <h2>
              Sua liderança.
              <br />
              Sem barreiras.
              <br />
              <em>Sem fronteiras.</em>
            </h2>
            <p className="section-description">
              Para RH, T&D e responsáveis pelo desenvolvimento de lideranças:
              converse com nossos consultores sobre os desafios internacionais
              da sua equipe e o formato adequado à sua empresa.
            </p>
            <div className="contact-details">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                <div>
                  <span>PREFERE FALAR AGORA?</span>
                  <strong>(19) 99120-9914</strong>
                </div>
                <ArrowUpRight size={21} />
              </a>
              <a href="mailto:corporate@michiganidiomas.com.br">
                <span>corporate@michiganidiomas.com.br</span>
              </a>
            </div>
            <div className="contact-assurance">
              <p>
                Uma conversa sobre os desafios da sua equipe.
                <br />
                Uma solução desenhada para o seu negócio.
              </p>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </section>
  );
}
