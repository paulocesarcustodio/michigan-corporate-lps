import { jsx as _jsx } from "react/jsx-runtime";
export function ClosingSurface({ children, className = '', ...props }) {
    return _jsx("div", { ...props, className: `corporate-ending ${className}`.trim(), children: children });
}
