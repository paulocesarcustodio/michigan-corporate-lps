import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { GradientButton } from './kokonutui/gradient-button';
import { ShinyButton } from './ui/shiny-button';

export function HeroActions() {
  return (
    <div className="hero-actions">
      <GradientButton href="#contato">
        <span>Falar com um especialista</span>
        <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
      </GradientButton>
      <ShinyButton href="#parceria">
        <span>Conheça a parceria</span>
        <ArrowDown data-icon="inline-end" aria-hidden="true" />
      </ShinyButton>
    </div>
  );
}
