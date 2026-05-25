import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addRuleAttempt, selectSuspect, addToEvidenceChain, removeFromEvidenceChain } from '../../store/slices/inference';
import { updateEnergy } from '../../store/slices/user';
import EnergyBar from '../../components/EnergyBar';
import ClueCard from '../../components/ClueCard';
import SuspectCard from '../../components/SuspectCard';
import './index.scss';
const mockSuspects = [
    {
        id: 'npc_zhang',
        name: '张三',
        role: '保安',
        alibi: '我8点就下班了，怎么可能杀人？监控肯定有问题！',
        evidence: ['clue_002'],
        isKiller: false,
        personality: '暴躁、耿直',
        relationship: { npc_li: '同事', npc_wang: '朋友' }
    },
    {
        id: 'npc_li',
        name: '李四',
        role: '秘书',
        alibi: '我7点半就回家了，有门禁记录为证。',
        evidence: ['clue_003'],
        isKiller: false,
        personality: '冷静、细致',
        relationship: { npc_zhang: '同事', npc_wang: '前男女友' }
    },
    {
        id: 'npc_wang',
        name: '王五',
        role: '助理',
        alibi: '我7:30给老板送了咖啡就走了，他当时还好好的。',
        evidence: ['clue_004'],
        isKiller: true,
        personality: '温柔、体贴',
        relationship: { npc_zhang: '朋友', npc_li: '前男女友' }
    }
];
export default function Inference({ routeParams }) {
    const dispatch = useDispatch();
    const { discoveredClues, clues } = useSelector((state) => state.investigation);
    const { ruleAttempts, selectedSuspect, evidenceChain, contradictions } = useSelector((state) => state.inference);
    const { energy } = useSelector((state) => state.user);
    const [ruleInput, setRuleInput] = useState('');
    const [confidenceFeedback, setConfidenceFeedback] = useState(null);
    const [toast, setToast] = useState(null);
    const showToast = (title) => {
        setToast(title);
        setTimeout(() => setToast(null), 2000);
    };
    const discoveredClueObjects = clues.filter((c) => discoveredClues.includes(c.id));
    const handleSubmitRule = () => {
        if (!ruleInput.trim()) {
            showToast('请输入规则假设');
            return;
        }
        if (energy < 3) {
            showToast('能量不足');
            return;
        }
        dispatch(updateEnergy(energy - 3));
        const mockConfidence = Math.floor(Math.random() * 30) + 50;
        dispatch(addRuleAttempt({
            content: ruleInput,
            confidence: mockConfidence,
            timestamp: Date.now()
        }));
        setConfidenceFeedback(mockConfidence);
        setRuleInput('');
        showToast(`置信度: ${mockConfidence}%`);
    };
    const handleClueToggle = (clueId) => {
        if (evidenceChain.includes(clueId)) {
            dispatch(removeFromEvidenceChain(clueId));
        }
        else {
            dispatch(addToEvidenceChain(clueId));
        }
    };
    const handleGoToAccuse = () => {
        if (!selectedSuspect) {
            showToast('请先选择嫌疑人');
            return;
        }
        if (evidenceChain.length === 0) {
            showToast('请选择证据');
            return;
        }
        const caseId = routeParams?.caseId || 'case_tutorial_001';
        window.navigate(`/accuse/${caseId}`);
    };
    const handleBack = () => {
        ;
        window.navigate('/');
    };
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsxs("div", { className: "header-top", children: [_jsx("div", { className: "back-btn", onClick: handleBack, children: _jsx("span", { children: "\u2190" }) }), _jsx(EnergyBar, { current: energy, max: 20, showLabel: false })] }), _jsx("span", { className: "page-title", children: "\u63A8\u7406\u677F" }), _jsx("span", { className: "page-subtitle", children: "\u5206\u6790\u7EBF\u7D22\uFF0C\u53D1\u73B0\u89C4\u5219" })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u89C4\u5219\u5047\u8BBE" }), _jsxs("div", { className: "rule-input-container", children: [_jsx("input", { className: "rule-input", placeholder: "\u8F93\u5165\u4F60\u53D1\u73B0\u7684\u89C4\u5219...", value: ruleInput, onChange: (e) => setRuleInput(e.target.value) }), _jsx("button", { className: "submit-rule-btn", onClick: handleSubmitRule, children: "\u9A8C\u8BC1 (\u6D88\u80173\u80FD\u91CF)" })] }), confidenceFeedback !== null && (_jsxs("div", { className: "confidence-display", children: [_jsx("span", { className: "confidence-label", children: "\u7F6E\u4FE1\u5EA6" }), _jsx("div", { className: "confidence-bar", children: _jsx("div", { className: "confidence-fill", style: { width: `${confidenceFeedback}%` } }) }), _jsxs("span", { className: "confidence-value", children: [confidenceFeedback, "%"] })] })), ruleAttempts.length > 0 && (_jsxs("div", { className: "rule-history", children: [_jsx("span", { className: "history-title", children: "\u5386\u53F2\u5047\u8BBE" }), _jsx("div", { className: "history-list", children: ruleAttempts.slice(-3).reverse().map((attempt, index) => (_jsxs("div", { className: "history-item", children: [_jsx("span", { className: "history-content", children: attempt.content }), _jsxs("span", { className: `history-confidence ${attempt.confidence >= 70 ? 'high' : 'medium'}`, children: [attempt.confidence, "%"] })] }, index))) })] }))] }), _jsxs("div", { className: "section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-title", children: "\u7EBF\u7D22" }), _jsxs("span", { className: "evidence-count", children: ["\u5DF2\u9009 ", evidenceChain.length, " \u6761"] })] }), _jsx("div", { className: "clues-grid", children: discoveredClueObjects.map((clue) => (_jsx(ClueCard, { clue: clue, selected: evidenceChain.includes(clue.id), onClick: () => handleClueToggle(clue.id) }, clue.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u77DB\u76FE\u70B9" }), _jsx("div", { className: "contradictions-list", children: contradictions.map((contradiction, index) => (_jsxs("div", { className: "contradiction-item", children: [_jsx("span", { className: "contradiction-num", children: index + 1 }), _jsx("span", { className: "contradiction-text", children: contradiction })] }, index))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u9009\u62E9\u5ACC\u7591\u4EBA" }), _jsx("div", { className: "suspects-list", children: mockSuspects.map(suspect => (_jsx(SuspectCard, { suspect: suspect, selected: selectedSuspect === suspect.id, onClick: () => dispatch(selectSuspect(selectedSuspect === suspect.id ? null : suspect.id)) }, suspect.id))) })] })] }), _jsx("div", { className: "footer", children: _jsx("button", { className: "accuse-btn", onClick: handleGoToAccuse, children: "\u6307\u8BA4\u51F6\u624B" }) }), toast && (_jsx("div", { className: "toast", children: _jsx("span", { children: toast }) }))] }));
}
//# sourceMappingURL=index.js.map