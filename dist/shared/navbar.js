'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef } from 'react';
import { mountNavbar } from './mount-navbar.js';
export function Navbar({ brand, children, action, homeHref = '#topo', homeLabel = 'Michigan — início' }) {
    const navbar = useRef(null);
    const body = useRef(null);
    useEffect(() => mountNavbar(navbar.current, body.current), []);
    return (_jsx("header", { className: "executive-header corporate-navbar", children: _jsx("div", { ref: navbar, className: "top executive-navbar", "data-hidden": "false", children: _jsxs("div", { ref: body, className: "wrap executive-nav-body", "data-compact": "false", children: [_jsx("a", { className: "logo executive-nav-brand", "aria-label": homeLabel, href: homeHref, children: brand ?? _jsx("img", { src: "https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/webinar/assets/images/michigan-official.svg", width: "145", height: "29", alt: "Michigan" }) }), children, action && _jsx("div", { className: "top-right", children: action })] }) }) }));
}
