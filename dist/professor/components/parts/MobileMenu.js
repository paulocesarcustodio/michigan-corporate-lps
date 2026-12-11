'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "../ui/button.js";
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from "../ui/sheet.js";
export function MobileMenu() {
    const [open, setOpen] = useState(false);
    return (_jsx("div", { className: "mobile-menu", children: _jsxs(Sheet, { open: open, onOpenChange: setOpen, children: [_jsx(SheetTrigger, { render: _jsx(Button, { variant: "ghost", size: "icon-lg", "aria-label": "Abrir menu" }), children: _jsx(Menu, {}) }), _jsxs(SheetContent, { showCloseButton: false, className: "p-7", children: [_jsx(SheetTitle, { children: "Michigan \u00D7 El Professor" }), _jsx(SheetDescription, { children: "Comunica\u00E7\u00E3o executiva em ingl\u00EAs" }), _jsx(SheetClose, { render: _jsx(Button, { variant: "ghost", size: "icon-lg", className: "absolute right-4 top-4", "aria-label": "Fechar menu" }), children: _jsx(X, {}) }), _jsx("nav", { "aria-label": "Menu principal no celular", className: "mobile-links", children: [
                                ['A parceria', 'parceria'],
                                ['O método', 'competencias'],
                                ['Quem está por trás', 'autoridade'],
                                ['Formatos', 'formatos'],
                                ['Vamos conversar', 'contato'],
                            ].map(([label, id], i) => (_jsxs("a", { href: `#${id}`, onClick: () => setOpen(false), children: [_jsxs("span", { children: ["0", i + 1] }), label, _jsx(ArrowUpRight, { size: 17 })] }, id))) }), _jsxs("p", { className: "mobile-menu-note", children: ["Sua autoridade.", _jsx("br", {}), "Em qualquer idioma."] })] })] }) }));
}
