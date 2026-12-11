import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../lib/utils.js';
export function GradientButton({ className, children, ...props }) {
    return (_jsxs("a", { className: cn('layered-action gradient-action', className), ...props, children: [_jsx("span", { className: "gradient-action-surface", "aria-hidden": "true" }), _jsx("span", { className: "gradient-action-accent", "aria-hidden": "true" }), _jsx("span", { className: "gradient-action-light", "aria-hidden": "true" }), _jsx("span", { className: "layered-action-content", children: children })] }));
}
