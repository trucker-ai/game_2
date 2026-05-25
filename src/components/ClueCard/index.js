import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './index.scss';
const typeIcons = {
    physical: '🔍',
    testimonial: '💬',
    digital: '📱',
    documentary: '📄'
};
const typeLabels = {
    physical: '物证',
    testimonial: '证词',
    digital: '数字',
    documentary: '文件'
};
export default function ClueCard({ clue, selected, onClick, showRelation = false }) {
    return (_jsxs("div", { className: `clue-card ${selected ? 'selected' : ''}`, onClick: onClick, children: [_jsxs("div", { className: "clue-header", children: [_jsx("div", { className: "clue-icon", children: typeIcons[clue.type] }), _jsx("div", { className: "clue-type", children: typeLabels[clue.type] }), clue.isPolluted && _jsx("div", { className: "polluted-badge", children: "\u6C61\u67D3" })] }), _jsx("span", { className: "clue-name", children: clue.name }), _jsx("span", { className: "clue-desc", children: clue.description }), _jsxs("div", { className: "clue-footer", children: [_jsxs("span", { className: "clue-location", children: ["\uD83D\uDCCD ", clue.location] }), showRelation && clue.relatedNPCIds.length > 0 && (_jsxs("span", { className: "clue-relations", children: ["\u5173\u8054 ", clue.relatedNPCIds.length, " \u4EBA"] }))] })] }));
}
//# sourceMappingURL=index.js.map