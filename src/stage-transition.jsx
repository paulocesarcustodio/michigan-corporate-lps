'use client';

import { useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion, useIsPresent } from 'motion/react';
import { campaignEase, useCampaignReducedMotion } from './campaign-motion.js';

// Short exit and eased entrance from the webinar FAQ and testimonial panels.
const variants = {
  enter: direction => ({ opacity: 0, y: direction * 12 }),
  visible: { opacity: 1, y: 0, transition: { duration: .32, ease: campaignEase } },
  exit: direction => ({ opacity: 0, y: direction * -6, transition: { duration: .16, ease: 'easeIn' } }),
};
const immediate = { opacity: 1, y: 0, transition: { duration: 0 } };
const staticVariants = { enter: immediate, visible: immediate, exit: immediate };

function StagePanel({ stageKey, direction, onEnter, children }) {
  const element = useRef(null);
  const entered = useRef(false);
  const present = useIsPresent();
  const reduced = useCampaignReducedMotion();
  useLayoutEffect(() => {
    if (present && !entered.current) {
      entered.current = true;
      onEnter?.(element.current);
    }
  }, [present, onEnter]);
  return (
    <motion.div ref={element} data-corporate-stage={stageKey}
      inert={!present} aria-hidden={present ? undefined : true}
      custom={direction} variants={reduced ? staticVariants : variants}
      initial="enter" animate="visible" exit="exit">
      {children}
    </motion.div>
  );
}

export function StageTransition({ stageKey, direction = 'forward', onEnter, children }) {
  const sign = direction === 'back' ? -1 : 1;
  return (
    <AnimatePresence initial={false} mode="wait" custom={sign}>
      <StagePanel key={stageKey} stageKey={stageKey} direction={sign} onEnter={onEnter}>
        {children}
      </StagePanel>
    </AnimatePresence>
  );
}
