'use client';

import { useReducedMotion } from "motion/react";

import BlurText from "../BlurText";

export function SignatureText() {
  const reduced = useReducedMotion();
  return (
    <div className="signature-text">
      {reduced ? (
        <p>Muito além de falar inglês.</p>
      ) : (
        <BlurText
          text="Muito além de falar inglês."
          delay={90}
          direction="bottom"
          stepDuration={0.25}
          className="blur-signature"
        />
      )}
    </div>
  );
}
