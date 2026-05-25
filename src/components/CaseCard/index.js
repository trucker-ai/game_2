import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './index.scss';
const difficultyLabels = {
    tutorial: { label: '教学', color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.15)' },
    easy: { label: '初级', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.15)' },
    intermediate: { label: '中级', color: '#FB923C', bg: 'rgba(251, 146, 60, 0.15)' },
    advanced: { label: '高级', color: '#F87171', bg: 'rgba(248, 113, 113, 0.15)' }
};
export default function CaseCard({ caseItem, onClick }) {
    const difficulty = difficultyLabels[caseItem.difficulty];
    return (_jsxs("div", { className: `case-card ${caseItem.unlocked ? '' : 'locked'}`, onClick: onClick, children: [!caseItem.unlocked && (_jsx("div", { className: "lock-overlay", children: _jsx("span", { className: "lock-icon", children: "\uD83D\uDD12" }) })), _jsxs("div", { className: "case-header", children: [_jsx("div", { className: "case-icon", children: _jsx("span", { children: "\uD83D\uDD0D" }) }), _jsxs("div", { className: "case-badges", children: [_jsx("span", { className: "difficulty-badge", style: { color: difficulty.color, background: difficulty.bg }, children: difficulty.label }), _jsxs("span", { className: "time-badge", children: ["\u23F1\uFE0F ", caseItem.estimatedMinutes, "\u5206\u949F"] })] })] }), _jsx("span", { className: "case-name", children: caseItem.name }), _jsx("span", { className: "case-desc", children: caseItem.description }), _jsx("div", { className: "case-footer", children: _jsxs("span", { className: "case-rules", children: ["\u89C4\u5219: ", caseItem.rules.length, "\u6761"] }) })] }));
}
//# sourceMappingURL=index.js.map