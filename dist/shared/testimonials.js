'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { LayoutGroup } from 'motion/react';
import VideoTestimonialModal from './testimonial-modal.js';
export function VideoTestimonials({ items, gallery: TestimonialAccordion, title, description, eyebrow = "Histórias em vídeo" }) {
    const [selected, setSelected] = useState(null);
    return _jsx("section", { id: "depoimentos", className: "dark grain testimonials-section corporate-testimonials", "aria-labelledby": "testimonials-title", children: _jsxs("div", { className: "wrap", children: [_jsxs("header", { className: "testimonials-heading", children: [_jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: eyebrow }), _jsx("h2", { id: "testimonials-title", children: title ?? _jsxs(_Fragment, { children: ["A experi\u00EAncia, ", _jsx("span", { className: "serif", children: "em primeira pessoa." })] }) })] }), _jsx("p", { className: "lead", children: description })] }), _jsxs(LayoutGroup, { id: "michigan-testimonials", children: [_jsx(TestimonialAccordion, { items: items, onOpen: setSelected, modalOpen: Boolean(selected) }), _jsx(VideoTestimonialModal, { item: selected, onClose: () => setSelected(null) })] })] }) });
}
