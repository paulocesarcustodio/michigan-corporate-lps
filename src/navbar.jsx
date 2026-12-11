'use client';

import { useEffect, useRef } from 'react';
import { mountNavbar } from './mount-navbar.js';

export function Navbar({ brand, children, action, homeHref = '#topo', homeLabel = 'Michigan — início' }) {
  const navbar = useRef(null);
  const body = useRef(null);
  useEffect(() => mountNavbar(navbar.current, body.current), []);
  return (
    <header className="executive-header corporate-navbar">
      <div ref={navbar} className="top executive-navbar" data-hidden="false">
        <div ref={body} className="wrap executive-nav-body" data-compact="false">
          <a className="logo executive-nav-brand" aria-label={homeLabel} href={homeHref}>
            {brand ?? <img src="https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/webinar/assets/images/michigan-official.svg" width="145" height="29" alt="Michigan" />}
          </a>
          {children}
          {action && <div className="top-right">{action}</div>}
        </div>
      </div>
    </header>
  );
}
