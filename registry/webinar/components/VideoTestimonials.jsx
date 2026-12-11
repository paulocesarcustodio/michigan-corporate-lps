'use client';

import { useState } from 'react';
import { LayoutGroup } from 'motion/react';
import TestimonialAccordion from './reactbits/TestimonialAccordion';
import VideoTestimonialModal from './VideoTestimonialModal';

const mediaBase = 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/webinar/2026-10/depoimentos';
const webinarTestimonials = [
  { id: 'deise-barreto', title: 'Deise Barreto', company: 'BASF', duration: '0:26', aspectRatio: 640 / 352 },
  { id: 'mariana-junqueira', title: 'Mariana Junqueira', company: 'BEES', duration: '4:08', aspectRatio: 1 },
  { id: 'renato-rocha', title: 'Renato Rocha', company: 'BASF', duration: '1:46', aspectRatio: 720 / 1280 },
  { id: 'nataly', title: 'Nataly Souza', company: 'BASF', duration: '1:01', aspectRatio: 1 },
  { id: 'kleber', title: 'Kleber Tammerik', company: 'BASF', duration: '1:16', aspectRatio: 1 },
].map(item => ({
  ...item,
  poster: `${mediaBase}/${item.id}-art-v2.webp`,
  width: 1200,
  height: 900,
  position: '50% 22%',
  src: `${mediaBase}/${item.id}.mp4`,
  description: `${item.title} · ${item.company}`,
}));

export default function VideoTestimonials({ items: testimonials = webinarTestimonials } = {}) {
  const [selected, setSelected] = useState(null);
  return <section id="depoimentos" className="dark grain testimonials-section" aria-labelledby="testimonials-title">
    <div className="wrap">
      <header className="testimonials-heading">
        <div>
          <p className="eyebrow">Histórias em vídeo</p>
          <h2 id="testimonials-title">A experiência, <span className="serif">em primeira pessoa.</span></h2>
        </div>
        <p className="lead">Conheça as pessoas e as histórias por trás de cada jornada.</p>
      </header>
      <LayoutGroup id="michigan-testimonials">
        <TestimonialAccordion items={testimonials} onOpen={setSelected} modalOpen={Boolean(selected)} />
        <VideoTestimonialModal item={selected} onClose={() => setSelected(null)} />
      </LayoutGroup>
    </div>
  </section>;
}
