'use client';

import { useState } from 'react';
import { LayoutGroup } from 'motion/react';
import VideoTestimonialModal from './testimonial-modal.jsx';

export function VideoTestimonials({ items, gallery: TestimonialAccordion, title, description, eyebrow = "Histórias em vídeo" }) {
  const [selected, setSelected] = useState(null);
  return <section id="depoimentos" className="dark grain testimonials-section corporate-testimonials" aria-labelledby="testimonials-title">
    <div className="wrap">
      <header className="testimonials-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="testimonials-title">{title ?? <>A experiência, <span className="serif">em primeira pessoa.</span></>}</h2>
        </div>
        <p className="lead">{description}</p>
      </header>
      <LayoutGroup id="michigan-testimonials">
        <TestimonialAccordion items={items} onOpen={setSelected} modalOpen={Boolean(selected)} />
        <VideoTestimonialModal item={selected} onClose={() => setSelected(null)} />
      </LayoutGroup>
    </div>
  </section>;
}
