import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { michiganClients } from '../lib/michigan-clients.js';
export default function MichiganClients() {
    return (_jsxs("div", { className: "michigan-clients", role: "region", "aria-labelledby": "michigan-clients-title", children: [_jsxs("h2", { id: "michigan-clients-title", className: "michigan-clients-title", children: ["Empresas que confiam ", _jsx("br", {}), _jsx("em", { children: "no Michigan." })] }), _jsx("ul", { className: "michigan-client-grid", "aria-label": "Principais empresas clientes do Michigan", children: michiganClients.map(({ name, file, width, height }) => (_jsx("li", { children: _jsx("img", { src: `https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/webinar/assets/michigan-clients-gold/${file}.svg?v=2`, alt: name, width: width, height: height, loading: "lazy", decoding: "async" }) }, name))) })] }));
}
