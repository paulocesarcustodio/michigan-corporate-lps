import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
export function ClientLogos({ items, title, label = "Empresas clientes" }) {
    const titleId = useId();
    return (_jsxs("div", { className: "michigan-clients corporate-client-logos", style: { "--corporate-desktop-rows": Math.max(1, Math.ceil(items.length / 6)), "--corporate-mobile-rows": Math.max(1, Math.ceil(items.length / 3)) }, role: "region", "aria-labelledby": titleId, children: [_jsx("h2", { id: titleId, className: "michigan-clients-title", children: title ?? _jsxs(_Fragment, { children: ["Empresas que confiam ", _jsx("br", {}), _jsx("em", { children: "no Michigan." })] }) }), _jsx("ul", { className: "michigan-client-grid", "aria-label": label, children: items.map(({ name, src, width, height }) => (_jsx("li", { children: _jsx("img", { src: src, alt: name, width: width, height: height, loading: "lazy", decoding: "async" }) }, name))) })] }));
}
