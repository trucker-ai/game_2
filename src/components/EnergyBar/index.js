import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './index.scss';
export default function EnergyBar({ current, max, onBuy, showLabel = true }) {
    const percentage = (current / max) * 100;
    return (_jsxs("div", { className: "energy-bar", children: [showLabel && _jsx("span", { className: "energy-label", children: "\u80FD\u91CF" }), _jsx("div", { className: "energy-hearts", children: Array.from({ length: max }).map((_, index) => (_jsx("span", { className: `heart ${index < current ? 'active' : ''}`, children: "\u2665" }, index))) }), showLabel && (_jsxs("span", { className: "energy-count", children: [current, "/", max] })), onBuy && current < max && (_jsx("div", { className: "buy-btn", onClick: onBuy, children: _jsx("span", { children: "\u5145\u503C" }) }))] }));
}
//# sourceMappingURL=index.js.map