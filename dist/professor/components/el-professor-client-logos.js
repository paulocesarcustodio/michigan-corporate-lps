import { jsx as _jsx } from "react/jsx-runtime";
import { elProfessorClients } from '../lib/el-professor-clients.js';
export function ElProfessorClientLogos() {
    const midpoint = Math.ceil(elProfessorClients.length / 2);
    const rows = [elProfessorClients.slice(0, midpoint), elProfessorClients.slice(midpoint)];
    return (_jsx("div", { className: "client-logo-motion", children: rows.map((logos, row) => (_jsx("div", { className: "client-logo-window", children: _jsx("div", { className: `client-logo-track client-logo-track-${row}`, children: [0, 1].map((copy) => (_jsx("ul", { className: "client-logo-group", "aria-hidden": copy === 1 ? true : undefined, children: logos.map(({ name, file, width, height, blendBackground, padded }) => (_jsx("li", { "data-logo-background": blendBackground ? 'blend' : undefined, "data-logo-padded": padded || undefined, "data-logo-shape": width / height < 1.8 ? 'compact' : width / height > 3 ? 'wide' : undefined, children: _jsx("img", { src: `https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/el-professor-clientes/${file}`, alt: copy ? '' : name, width: width, height: height, loading: "lazy" }) }, file))) }, copy))) }) }, row))) }));
}
