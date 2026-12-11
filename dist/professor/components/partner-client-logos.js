import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { featuredPartnerClients } from '../lib/partner-clients.js';
export function PartnerClientLogos() {
    return (_jsx("div", { className: "partner-client-logos", children: _jsx("div", { className: "partner-client-carousel partner-client-carousel-static", children: _jsx("ul", { "data-logo-row": true, children: featuredPartnerClients.map(({ name, partner, src, width, height }) => (_jsxs("li", { "data-logo-slot": true, children: [_jsx("img", { src: src, alt: name, width: width, height: height, loading: "lazy", decoding: "async" }), _jsxs("span", { className: "sr-only", children: ["\u2014 cliente do ", partner, "."] })] }, name))) }) }) }));
}
