'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetClose,
} from './ui/sheet';
import BlurText from './BlurText';

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 30 });
  return (
    <motion.div
      className="reading-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-menu">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon-lg" aria-label="Abrir menu" />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent showCloseButton={false} className="p-7">
          <SheetTitle>Michigan × El Professor</SheetTitle>
          <SheetDescription>Comunicação executiva em inglês</SheetDescription>
          <SheetClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="absolute right-4 top-4"
                aria-label="Fechar menu"
              />
            }
          >
            <X />
          </SheetClose>
          <nav aria-label="Menu principal no celular" className="mobile-links">
            {[
              ['A parceria', 'parceria'],
              ['O método', 'competencias'],
              ['Quem está por trás', 'autoridade'],
              ['Formatos', 'formatos'],
              ['Vamos conversar', 'contato'],
            ].map(([label, id], i) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                <span>0{i + 1}</span>
                {label}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </nav>
          <p className="mobile-menu-note">
            Sua autoridade.
            <br />
            Em qualquer idioma.
          </p>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight) return;
    node.dataset.reveal = 'pending';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.reveal = 'visible';
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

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
