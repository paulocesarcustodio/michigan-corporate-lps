import { jsx as _jsx } from "react/jsx-runtime";
export function Divider({ orientation = 'horizontal', tone = 'dark' }) {
    return _jsx("span", { "aria-hidden": "true", className: "corporate-divider", "data-orientation": orientation, "data-tone": tone });
}
