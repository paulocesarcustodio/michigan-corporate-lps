import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Brand() {
    return (_jsxs("span", { className: "brand", children: [_jsx(MichiganBrand, {}), _jsx("span", { className: "brand-divider", "aria-hidden": "true" }), _jsx(ElProfessorBrand, {})] }));
}
export function MichiganBrand({ className = '', onLight = false, }) {
    return (_jsx("img", { className: `michigan-official-brand ${className}`, src: onLight
            ? 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/michigan-official-dark.svg'
            : 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/michigan-official.svg', alt: "Michigan", width: 145, height: 29 }));
}
export function ElProfessorBrand({ onLight = false }) {
    return (_jsx("img", { className: "el-professor-official", src: onLight ? 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/el-professor-on-light.svg' : 'https://zgv5demb91zbm2qk.public.blob.vercel-storage.com/corporate-lps/0dc7e686cd9b07c1/professor/assets/el-professor-oficial.svg', alt: "El Professor", width: 1200, height: 574 }));
}
