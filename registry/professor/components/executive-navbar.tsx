'use client';

import { ArrowUpRight } from 'lucide-react';
import { Brand } from './brand';
import { MobileMenu } from './site-interactions';
import { Navbar, NavBody, NavItems } from './ui/resizable-navbar';

const links = [
  { name: 'A parceria', link: '#parceria' },
  { name: 'O método', link: '#competencias' },
  { name: 'Formatos', link: '#formatos' },
];

export function ExecutiveNavbar() {
  return (
    <header className="executive-header">
      <Navbar className="executive-navbar">
        <NavBody className="executive-nav-body">
          <a
            className="executive-nav-brand"
            href="#inicio"
            aria-label="Michigan e El Professor — início"
          >
            <Brand />
          </a>
          <nav className="executive-nav-links" aria-label="Menu principal">
            <NavItems items={links} className="executive-nav-items" />
          </nav>
          <a href="#contato" className="executive-nav-cta">
            Vamos conversar <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <MobileMenu />
        </NavBody>
      </Navbar>
    </header>
  );
}
