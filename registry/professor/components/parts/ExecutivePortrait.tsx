'use client';

import { lazy } from "react";

export function ExecutivePortrait() {
  return (
    <div className="executive-portrait-body">
      <div className="executive-portrait-photo">
        <img
          src="/assets/giovanni-retrato-oficial.webp"
          alt="Giovanni Begossi, El Professor da Oratória, em retrato executivo"
          width={1100}
          height={1650}
          loading="lazy"
        />
      </div>
      <div className="executive-portrait-name">
        <span>EL PROFESSOR</span>
        <strong>
          Comunicação que
          <br />
          convence.
        </strong>
      </div>
      <div className="executive-portrait-award">
        <strong>2×</strong>
        <span>
          CAMPEÃO BRASILEIRO
          <br />
          DE ORATÓRIA
        </span>
      </div>
    </div>
  );
}
