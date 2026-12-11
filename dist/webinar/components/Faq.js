'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'motion/react';
const motionQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotionPreference(notify) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener('change', notify);
    return () => media.removeEventListener('change', notify);
}
const getMotionPreference = () => window.matchMedia(motionQuery).matches;
const getServerMotionPreference = () => true;
const questions = [
    {
        question: 'O webinar é gratuito?',
        answer: 'Sim. A inscrição é gratuita e as vagas são limitadas, para manter a sessão interativa.',
    },
    {
        question: 'O webinar vai ficar gravado?',
        answer: 'A gravação é enviada para quem participar ao vivo. Por isso vale reservar o horário na agenda.',
    },
    {
        question: 'Posso convidar alguém do meu time?',
        answer: 'Pode e deve. Trazer um líder de área para assistir junto ajuda a levar o tema para dentro da empresa. Cada pessoa faz a própria inscrição.',
    },
];
// Independent implementation of the public Aceternity FAQ preview:
// split layout, one open answer, height/opacity reveal and a rotating +/-.
export default function Faq() {
    const [openIndex, setOpenIndex] = useState(null);
    const reducedMotion = useSyncExternalStore(subscribeMotionPreference, getMotionPreference, getServerMotionPreference);
    const id = useId();
    const triggers = useRef([]);
    function moveFocus(event, index) {
        const last = questions.length - 1;
        const destinations = {
            ArrowDown: (index + 1) % questions.length,
            ArrowUp: (index + last) % questions.length,
            Home: 0,
            End: last,
        };
        if (!(event.key in destinations))
            return;
        event.preventDefault();
        triggers.current[destinations[event.key]]?.focus();
    }
    return (_jsx("section", { className: "light faq-section", id: "faq", "aria-labelledby": "faq-t", children: _jsxs("div", { className: "wrap faq-layout", children: [_jsxs("header", { className: "faq-heading", children: [_jsx("p", { className: "eyebrow", children: "Perguntas frequentes" }), _jsx("h2", { id: "faq-t", children: "Antes de se inscrever" })] }), _jsx("div", { className: "faq", children: questions.map(({ question, answer }, index) => {
                        const open = openIndex === index;
                        const triggerId = `${id}-question-${index}`;
                        const panelId = `${id}-answer-${index}`;
                        return (_jsxs("div", { className: "faq-item", "data-open": open, children: [_jsx("h3", { children: _jsxs("button", { className: "faq-trigger", type: "button", id: triggerId, "aria-expanded": open, "aria-controls": panelId, ref: element => { triggers.current[index] = element; }, onKeyDown: event => moveFocus(event, index), onClick: () => setOpenIndex(current => current === index ? null : index), children: [_jsxs("span", { className: "faq-icon", "aria-hidden": "true", children: [_jsx("svg", { className: "faq-icon-plus", viewBox: "0 0 24 24", fill: "none", children: _jsx("path", { d: "M12 5v14M5 12h14" }) }), _jsx("svg", { className: "faq-icon-minus", viewBox: "0 0 24 24", fill: "none", children: _jsx("path", { d: "M5 12h14" }) })] }), _jsx("span", { children: question })] }) }), _jsx(motion.div, { className: "faq-answer", id: panelId, role: "region", "aria-labelledby": triggerId, "aria-hidden": !open, inert: !open, initial: false, animate: { height: open ? 'auto' : 0, opacity: open ? 1 : 0 }, transition: reducedMotion ? { duration: 0 } : {
                                        height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                                        opacity: { duration: open ? 0.24 : 0.16 },
                                    }, children: _jsx("p", { children: answer }) })] }, question));
                    }) })] }) }));
}
