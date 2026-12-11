'use client';

import { ArrowUpRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const questions = [
  {
    id: 'ingles',
    title: 'É preciso ter um nível específico de inglês?',
    answer:
      'A solução é desenhada para profissionais com nível B1 ou superior de inglês. A Michigan realiza uma avaliação de proficiência para confirmar a adequação de cada participante ao programa e orientar a composição da turma. Em níveis iniciais, a experiência pode não oferecer as condições necessárias para que o participante aproveite plenamente as atividades práticas em inglês.',
  },
  {
    id: 'formato',
    title: 'O treinamento é presencial, online ou gravado?',
    answer:
      'A experiência foi pensada prioritariamente para o formato presencial, justamente para maximizar a interação, a prática e o desenvolvimento de comunicação e oratória. O Workshop pode ser realizado online ao vivo, conforme o contexto e a necessidade da empresa. A Imersão é presencial, dada a duração total e atividades do programa. Nenhum dos formatos é gravado ou disponibilizado sob demanda.',
  },
  {
    id: 'participantes',
    title: 'Quantas pessoas podem participar de cada turma?',
    answer:
      'Os formatos são estruturados para turmas fechadas de até 15 líderes, preservando a qualidade da experiência, das práticas e dos feedbacks individuais. Em situações específicas, a composição da turma pode ser avaliada comercialmente de acordo com o contexto da empresa. Como trabalhamos com turmas fechadas e número limitado de participantes, novas turmas são organizadas de acordo com a demanda e a disponibilidade de agenda. Caso a procura supere a capacidade das próximas turmas, nossa equipe estrutura uma lista de espera e agenda novas experiências conforme a viabilidade.',
  },
  {
    id: 'contratacao',
    title: 'Como funciona a contratação?',
    answer:
      'A empresa entra em contato com a equipe Michigan para apresentar seu contexto, objetivos e perfil dos participantes. A partir dessas informações, nosso time estabelece uma proposta adequada para os elementos mapeados.',
  },
];

export function PlanningFaq() {
  return (
    <Accordion className="planning-faq-questions" multiple={false}>
      {questions.map((question, index) => (
        <AccordionItem
          className="planning-faq-item"
          value={question.id}
          key={question.id}
        >
          <AccordionTrigger className="planning-faq-trigger">
            <span className="planning-faq-number" aria-hidden="true">
              0{index + 1}
            </span>
            <span className="planning-faq-question">{question.title}</span>
          </AccordionTrigger>
          <AccordionContent className="planning-faq-answer" keepMounted>
            <p>{question.answer}</p>
            {question.id === 'contratacao' && (
              <a href="#contato" className="text-link">
                Conversar sobre minha turma{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
