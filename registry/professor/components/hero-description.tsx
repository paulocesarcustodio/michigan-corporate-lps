'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Highlight } from './aceternity/hero-highlight';

export function HeroDescription() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="hero-description">
      <p className="hero-description-intro">
        O inglês do Michigan. A oratória do El Professor.
      </p>
      <motion.p
        className="hero-promise"
        initial={{ opacity: reducedMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.55,
          delay: reducedMotion ? 0 : 0.65,
        }}
      >
        Juntos, para transformar sua{' '}
        <Highlight>
          fluência em <strong className="hero-influence">influência</strong>
        </Highlight>.
      </motion.p>
    </div>
  );
}
