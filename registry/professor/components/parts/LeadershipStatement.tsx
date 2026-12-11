'use client';

import ScrollReveal from "../ScrollReveal";

export function LeadershipStatement() {
  return (
    <div className="leadership-statement">
      <ScrollReveal
        baseOpacity={0.6}
        baseRotation={0}
        wordOffset={10}
        enableBlur={false}
        wordAnimationEnd="top 40%"
        containerClassName="leadership-scroll"
        textClassName="leadership-scroll-text"
      >
        Fluência ≠ influência
      </ScrollReveal>
    </div>
  );
}
