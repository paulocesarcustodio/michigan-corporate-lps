import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MichiganBrand } from './brand.js';
const michiganSocialLinks = [
    ['LinkedIn', 'linkedin', 'https://br.linkedin.com/company/michigan-idiomas'],
    ['Instagram', 'instagram', 'https://www.instagram.com/michiganidiomas/'],
    [
        'YouTube',
        'youtube',
        'https://www.youtube.com/channel/UCuKSmcEn2UlYC4Yyy4TAh0Q',
    ],
    [
        'Facebook',
        'facebook',
        'https://www.facebook.com/MichiganIdiomasValinhos/?locale=pt_BR',
    ],
    ['TikTok', 'tiktok', 'https://www.tiktok.com/@michiganidiomas'],
];
const giovanniSocialLinks = [
    ['LinkedIn', 'linkedin', 'https://www.linkedin.com/in/giovannibegossi/'],
    ['Instagram', 'instagram', 'https://www.instagram.com/elprofessordaoratoria/'],
    ['YouTube', 'youtube', 'https://www.youtube.com/@elprofessordaoratoria'],
    ['TikTok', 'tiktok', 'https://www.tiktok.com/@elprofessordaoratoria'],
];
const socialGroups = [
    { id: 'michigan', name: 'Michigan', links: michiganSocialLinks },
    { id: 'giovanni', name: 'Giovanni Begossi', links: giovanniSocialLinks },
];
const sitemap = [
    ['Início', '/#hero'],
    ['Soluções', '/in-person'],
    ['Sobre', '/sobre'],
    ['Unidades', '/unidade'],
    ['Contato', '/contato'],
    ['Política de Privacidade Michigan', '/politicas-de-privacidade'],
];
export function MichiganFooter() {
    return (_jsx("footer", { className: "michigan-footer", id: "rodape", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "michigan-footer-columns", children: [_jsxs("div", { className: "michigan-footer-company", children: [_jsx("a", { href: "https://www.michiganidiomas.com.br/", "aria-label": "Site oficial Michigan", children: _jsx(MichiganBrand, {}) }), _jsx("p", { children: "\u00A9 Michigan. Todos os direitos reservados" })] }), _jsxs("div", { className: "michigan-footer-social-group", children: [_jsx("h2", { id: "footer-social-title", children: "Redes Sociais" }), _jsx("div", { className: "michigan-footer-social-columns", children: socialGroups.map(({ id, name, links }) => (_jsxs("nav", { "aria-labelledby": `footer-social-${id}`, children: [_jsx("h3", { id: `footer-social-${id}`, children: name }), _jsx("ul", { className: "michigan-footer-socials", children: links.map(([label, icon, href]) => (_jsx("li", { children: _jsxs("a", { href: href, target: "_blank", rel: "noopener noreferrer", "aria-label": `${label} — ${name}`, children: [_jsx("img", { src: `https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/michigan-footer/${icon}.svg`, width: 24, height: 24, alt: "" }), label] }) }, icon))) })] }, id))) })] }), _jsxs("nav", { "aria-labelledby": "footer-sitemap-title", children: [_jsx("h2", { id: "footer-sitemap-title", children: "Sitemap" }), _jsx("ul", { children: sitemap.map(([label, path]) => (_jsx("li", { children: _jsx("a", { href: `https://www.michiganidiomas.com.br${path}`, children: label }) }, label))) })] }), _jsxs("div", { className: "michigan-footer-contact", children: [_jsx("h2", { children: "Contato" }), _jsx("a", { href: "https://wa.me/5519991209914?text=Ol%C3%A1!%20Vim%20pela%20p%C3%A1gina%20Michigan%20%C3%97%20El%20Professor%20e%20gostaria%20de%20falar%20com%20um%20especialista%2E", target: "_blank", rel: "noopener noreferrer", children: "(19) 99120-9914" }), _jsx("a", { href: "mailto:corporate@michiganidiomas.com.br", children: "corporate@michiganidiomas.com.br" })] })] }), _jsx("img", { className: "michigan-footer-watermark", src: "https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/michigan-footer/wordmark.svg", width: 1342, height: 310, alt: "", "aria-hidden": "true" })] }) }));
}
