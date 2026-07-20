import { jsx as _jsx } from "react/jsx-runtime";
/**
 * A compact quarter-turn used where a material bay rejoins the outer rail.
 * It is intentionally a Bézier curve rather than another rectangular border.
 */
export function ConcaveCorner({ className = '', side }) {
    return (_jsx("svg", { className: `dide-concave-corner ${className}`, "data-side": side, viewBox: "0 0 18 18", "aria-hidden": "true", children: _jsx("path", { d: "M0 0H18V18C18 8.06 9.94 0 0 0Z", fill: "rgba(229, 232, 232, 0.9)", stroke: "rgba(17, 20, 24, 0.25)", vectorEffect: "non-scaling-stroke" }) }));
}
//# sourceMappingURL=ConcaveCorner.js.map