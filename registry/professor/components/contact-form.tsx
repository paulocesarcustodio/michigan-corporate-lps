'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import StarBorder from './StarBorder';
import { whatsapp } from '../lib/content';
import { applyBonusOrigin, BONUS_FORM_ID, LANDING_FORM_ID } from '../lib/rd-form-origin';

const SCRIPT_URL =
  'https://d335luupugsy2.cloudfront.net/js/rdstation-forms/stable/rdstation-forms.min.js';
declare global {
  interface Window {
    RDStationForms?: new (id: string) => { createForm: () => void };
  }
}

export function ContactForm({ bonus = false }: { bonus?: boolean }) {
  const formId = bonus ? BONUS_FORM_ID : LANDING_FORM_ID;
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'waiting' | 'loading' | 'ready' | 'error'>(
    'waiting',
  );
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let requested = false;
    let timeout: ReturnType<typeof setTimeout>;
    const updateForm = () => {
      const form = element.querySelector('form');
      if (!form) return;
      if (bonus) applyBonusOrigin(form);
      // RD Station's button uses the default submit type without an attribute.
      const submit = form.querySelector<HTMLButtonElement>(
        '.bricks-form__submit button, button[type="submit"]',
      );
      if (
        submit &&
        /^garantir\s+minha\s+vaga$/i.test(submit.textContent?.trim() ?? '')
      ) {
        submit.textContent = 'Conversar agora';
      }
      setState('ready');
      clearTimeout(timeout);
    };
    const check = new MutationObserver(updateForm);
    check.observe(element, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    updateForm();
    // Capture runs before RD's submit handler serializes the form, including Enter.
    const identifySubmission = (event: Event) => {
      if (bonus && event.target instanceof HTMLFormElement) {
        applyBonusOrigin(event.target);
      }
    };
    element.addEventListener('submit', identifySubmission, true);
    const init = () => {
      if (cancelled || element.dataset.initialized === 'true') return;
      if (!window.RDStationForms) {
        setState('error');
        return;
      }
      try {
        element.dataset.initialized = 'true';
        new window.RDStationForms(formId).createForm();
      } catch {
        delete element.dataset.initialized;
        setState('error');
      }
    };
    const load = () => {
      if (requested || cancelled) return;
      requested = true;
      setState('loading');
      timeout = setTimeout(() => {
        if (!cancelled && !element.querySelector('form')) setState('error');
      }, 16000);
      if (window.RDStationForms) {
        init();
        return;
      }
      let script = document.querySelector<HTMLScriptElement>(
        'script[data-rdstation]',
      );
      if (!script) {
        script = document.createElement('script');
        script.src = SCRIPT_URL;
        script.async = true;
        script.dataset.rdstation = 'true';
        document.body.appendChild(script);
      }
      script.addEventListener('load', init, { once: true });
      script.addEventListener(
        'error',
        () => {
          if (!cancelled) setState('error');
        },
        { once: true },
      );
    };
    const viewport = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          viewport.disconnect();
        }
      },
      { rootMargin: '500px' },
    );
    viewport.observe(element);
    return () => {
      cancelled = true;
      viewport.disconnect();
      check.disconnect();
      element.removeEventListener('submit', identifySubmission, true);
      clearTimeout(timeout);
    };
  }, [bonus, formId]);
  return (
    <StarBorder
      as="div"
      className="contact-form-frame"
      color="#ffdb8e"
      speed="8s"
      thickness={2}
      backgroundColor="var(--paper)"
      textColor="var(--ink)"
      borderColor="transparent"
    >
      <div className="contact-form">
        <div className="form-heading">
          {bonus ? (
            <>
              <h1>Bônus para os primeiros inscritos</h1>
              <dl className="bonus-offers">
                <div>
                  <dt>5 primeiros</dt>
                  <dd>3 horas de aula individual de inglês + assessment de nível gratuito.</dd>
                </div>
                <div>
                  <dt>10 primeiros</dt>
                  <dd>6 meses de acesso grátis à plataforma de autoestudo “Michigan by English Pass” + assessment de nível gratuito.</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <span className="eyebrow">CONVERSA ESTRATÉGICA</span>
              <h3>O próximo passo é seu.</h3>
              <p>
                Conte com nossos especialistas para encontrar o formato ideal para
                sua equipe.
              </p>
            </>
          )}
        </div>
        <div className="rd-host" id={formId} ref={host} />
        {(state === 'waiting' || state === 'loading') && (
          <div className="form-loading" role="status">
            <span className="sr-only">Carregando formulário de contato</span>
            {['Nome', 'E-mail corporativo', 'Empresa', 'Celular'].map(
              (label) => (
                <div key={label}>
                  <span>{label}</span>
                  <Skeleton className="h-12 w-full" />
                </div>
              ),
            )}
            <Skeleton className="h-12 w-full" />
          </div>
        )}
        {state === 'error' && (
          <div className="form-error" role="status">
            <p>Não foi possível carregar o formulário agora.</p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="cta"
            >
              Conversar pelo WhatsApp <ArrowUpRight size={18} />
            </a>
          </div>
        )}
        <noscript>
          <p>
            Para conversar com nossos especialistas,{' '}
            <a href={whatsapp}>acesse nosso WhatsApp</a> ou escreva para
            corporate@michiganidiomas.com.br.
          </p>
        </noscript>
      </div>
    </StarBorder>
  );
}
