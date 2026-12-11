'use client';

import { useState } from "react";

import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "../ui/button";

import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "../ui/sheet";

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
