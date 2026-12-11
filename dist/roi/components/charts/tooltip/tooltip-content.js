"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
;
import { cn } from "../../../lib/utils.js";
import { intFmt } from "../chart-formatters.js";
/**
 * Popover-style header row: medium-weight label separated from the body by a
 * full-width border. Use it at the top of custom `ChartTooltip` `content`.
 */
export function TooltipHeader({ children, className }) {
    return (_jsx("div", { className: cn("border-b px-3.5 py-2.5 text-left font-medium text-chart-tooltip-foreground text-sm", className), children: children }));
}
TooltipHeader.displayName = "TooltipHeader";
export function TooltipContent({ title, rows, children }) {
    const hasBody = rows.length > 0 || Boolean(children);
    return (_jsxs("div", { children: [title && _jsx(TooltipHeader, { children: title }), hasBody && (_jsxs("div", { className: "px-3.5 py-3", children: [rows.length > 0 && (_jsx("div", { className: "space-y-2", children: rows.map((row) => (_jsxs("div", { className: "flex items-center justify-between gap-6", children: [_jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [_jsx("span", { className: "size-2 shrink-0 rounded-full", style: { backgroundColor: row.color } }), _jsx("span", { className: "truncate text-chart-tooltip-muted text-sm", children: row.label })] }), _jsx("span", { className: "text-right font-medium text-chart-tooltip-foreground text-sm tabular-nums", children: typeof row.value === "number"
                                        ? intFmt(row.value)
                                        : row.value })] }, `${row.label}-${row.color}`))) })), children && (_jsx("div", { className: cn("transition-opacity duration-200 ease-out", rows.length > 0 && "mt-2"), children: children }))] }))] }));
}
TooltipContent.displayName = "TooltipContent";
export default TooltipContent;
