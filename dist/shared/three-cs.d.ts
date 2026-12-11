import type { ReactElement } from 'react';

export interface ThreeCsChoice {
  name: string;
  description: string;
  headline: string;
  feedback: string;
  reflection: string;
  competency: string;
}
export const threeCsChoices: readonly ThreeCsChoice[];
export function ThreeCsDiagram(props: {
  selected?: number;
  highlighted?: number;
  onChoose?: (index: number) => void;
  className?: string;
}): ReactElement;
