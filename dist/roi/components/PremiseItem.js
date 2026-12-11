import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function PremiseItem({ title, value, suffix, label, children }) {
    return (_jsxs("li", { className: "premise-item", children: [_jsx("h3", { children: title }), _jsxs("div", { className: "premise-value", children: [_jsxs("span", { className: "premise-number", children: [value, _jsx("span", { className: "premise-suffix", children: suffix })] }), label && _jsx("span", { className: "premise-value-label", children: label })] }), _jsx("p", { className: "premise-description", children: children })] }));
}
