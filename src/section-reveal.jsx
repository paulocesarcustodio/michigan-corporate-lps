'use client';

import { Reveal } from '@michigan/corporate-lps/professor/parts/Reveal';

export function SectionReveal({ children, className = '', delay = 0 }) {
  return <Reveal className={`corporate-section-reveal ${className}`.trim()} delay={delay}>{children}</Reveal>;
}
