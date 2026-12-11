'use client';

import { useReducedMotion } from "motion/react";

import { GlowingEffect } from "../ui/glowing-effect";

export function GoldGlow() {
  const reduced = useReducedMotion();
  return (
    <GlowingEffect
      spread={55}
      borderWidth={2}
      proximity={85}
      inactiveZone={0.12}
      disabled={!!reduced}
      movementDuration={0.8}
      className="executive-glow"
    />
  );
}
