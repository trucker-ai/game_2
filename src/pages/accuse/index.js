import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateEnergy, addCompletedCase, addCoins } from '../../store/slices/user';
import EnergyBar from '../../components/EnergyBar';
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
export default function Accuse({ routeParams }) {
    const dispatch = useDispatch();
    const { selectedSuspect, evidenceChain } = useSelector((state) => state.inference);
    const { clues, discoveredClues } = useSelector((state) => state.investigation);
    const { energy, completedCases, coins } = useSelector((state) => state.user);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [failureReason, setFailureReason] = useState(null);
    const selectedClues = clues.filter((c) => evidenceChain.includes(c.id));
    const suspectNames = {
        'npc_zhang': '张三',
        'npc_li': '李四',
        'npc_wang': '王五'
    };
    const handleSubmitAccuse = () => {
        if (!selectedSuspect)
            return;
        setIsSubmitting(true);
        setTimeout(() => {
            dispatch(updateEnergy(energy - 10));
            const isCorrect = selectedSuspect === 'npc_wang';
            setResult(isCorrect ? 'success' : 'fail');
            setShowResult(true);
            setIsSubmitting(false);
            if (isCorrect) {
                dispatch(addCompletedCase('case_tutorial_001'));
                dispatch(addCoins(50));
            }
            else {
                const killer = mockSuspects.find(s => s.isKiller);
                const reasons = [];
                if (!discoveredClues.includes('clue_004')) {
                    reasons.push('未发现关键证据：王五的咖啡杯');
                }
                if (!discoveredClues.includes('clue_003')) {
                    reasons.push('未发现关键证据：电梯监控异常');
                }
                if (selectedSuspect === 'npc_zhang' && discoveredClues.includes('clue_002')) {
                    reasons.push('张三的门禁记录显示他确实8点下班');
                }
                if (selectedSuspect === 'npc_li' && discoveredClues.includes('clue_003')) {
                    reasons.push('李四的不在场证明有门禁记录支持');
                }
                setFailureReason(reasons.length > 0 ? reasons.join('；') : '你的推理存在关键漏洞');
            }
        }, 2000);
    };
    const handleGoToReview = () => {
        const caseId = routeParams?.caseId || 'case_tutorial_001';
        window.navigate(`/review/${caseId}?result=${result}`);
    };
    const handleRetry = () => {
        ;
        window.navigate('/');
    };
    const handleBack = () => {
        ;
        window.navigate('/');
    };
    const handleContinue = () => {
        ;
        window.navigate('/');
    };
    if (showResult) {
        return (_jsx("div", { className: "page-container result-page", children: _jsxs("div", { className: "result-content", children: [_jsx("div", { className: `result-icon ${result === 'success' ? 'success' : 'fail'}`, children: _jsx("span", { children: result === 'success' ? '🎉' : '😢' }) }), _jsx("span", { className: "result-title", children: result === 'success' ? '指认成功！' : '指认失败' }), _jsx("span", { className: "result-desc", children: result === 'success'
                            ? '恭喜你破解了AI的规则，找到了真凶！'
                            : '你的推理存在关键漏洞，案件仍未结案。' }), result === 'success' && (_jsxs("div", { className: "success-bonus", children: [_jsx("span", { className: "bonus-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "bonus-text", children: "\u83B7\u5F97 50 \u91D1\u5E01\u5956\u52B1" })] })), result === 'fail' && failureReason && (_jsxs("div", { className: "failure-analysis", children: [_jsx("span", { className: "analysis-title", children: "\u5931\u8D25\u5206\u6790" }), _jsx("span", { className: "analysis-text", children: failureReason })] })), _jsxs("div", { className: "result-details", children: [_jsxs("div", { className: "detail-item", children: [_jsx("span", { className: "detail-label", children: "\u6307\u8BA4\u5BF9\u8C61" }), _jsx("span", { className: "detail-value", children: selectedSuspect ? suspectNames[selectedSuspect] || selectedSuspect : '未选择' })] }), _jsxs("div", { className: "detail-item", children: [_jsx("span", { className: "detail-label", children: "\u4F7F\u7528\u8BC1\u636E" }), _jsxs("span", { className: "detail-value", children: [evidenceChain.length, " \u6761"] })] }), _jsxs("div", { className: "detail-item", children: [_jsx("span", { className: "detail-label", children: "\u5269\u4F59\u80FD\u91CF" }), _jsx("span", { className: "detail-value", children: Math.max(0, energy - 10) })] })] }), _jsx("button", { className: "review-btn", onClick: handleGoToReview, children: result === 'success' ? '查看结案报告' : '查看复盘分析' }), result === 'fail' ? (_jsx("button", { className: "retry-btn", onClick: handleRetry, children: "\u91CD\u65B0\u8C03\u67E5" })) : (_jsx("button", { className: "continue-btn", onClick: handleContinue, children: "\u8FD4\u56DE\u9996\u9875" }))] }) }));
    }
    const canSubmit = selectedSuspect && evidenceChain.length > 0 && energy >= 10 && !isSubmitting;
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsxs("div", { className: "header-top", children: [_jsx("div", { className: "back-btn", onClick: handleBack, children: _jsx("span", { children: "\u2190" }) }), _jsx(EnergyBar, { current: energy, max: 20, showLabel: false })] }), _jsx("span", { className: "page-title", children: "\u6307\u8BA4\u51F6\u624B" }), _jsx("span", { className: "page-subtitle", children: "\u786E\u8BA4\u4F60\u7684\u63A8\u7406\uFF0C\u63D0\u4EA4\u6307\u63A7" })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: `warning-box ${energy < 10 ? 'warning' : ''}`, children: [_jsx("span", { className: "warning-icon", children: "\u26A0\uFE0F" }), _jsx("span", { className: "warning-text", children: energy < 10 ? '能量不足！需要10点能量提交指控' : '提交指控将消耗10点能量，请谨慎操作' })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u6307\u8BA4\u5BF9\u8C61" }), _jsxs("div", { className: "accused-suspect", children: [_jsx("div", { className: "accused-avatar", children: _jsx("span", { className: "avatar-text", children: selectedSuspect ? suspectNames[selectedSuspect]?.charAt(0) : '?' }) }), _jsxs("div", { className: "accused-info", children: [_jsx("span", { className: "accused-name", children: selectedSuspect ? suspectNames[selectedSuspect] : '未选择' }), _jsx("span", { className: "accused-role", children: "\u5ACC\u7591\u4EBA" })] })] })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u8BC1\u636E\u94FE" }), _jsxs("span", { className: "evidence-count", children: ["\u5DF2\u9009\u62E9 ", evidenceChain.length, " / ", discoveredClues.length, " \u6761\u53D1\u73B0\u7684\u7EBF\u7D22"] }), selectedClues.length === 0 ? (_jsxs("div", { className: "empty-state", children: [_jsx("span", { className: "empty-icon", children: "\uD83D\uDCCB" }), _jsx("span", { className: "empty-text", children: "\u6CA1\u6709\u9009\u62E9\u8BC1\u636E" })] })) : (_jsx("div", { className: "evidence-list", children: selectedClues.map((clue, index) => (_jsxs("div", { className: "evidence-item", children: [_jsx("span", { className: "evidence-num", children: index + 1 }), _jsxs("div", { className: "evidence-info", children: [_jsx("span", { className: "evidence-name", children: clue.name }), _jsx("span", { className: "evidence-location", children: clue.location })] }), clue.isPolluted && (_jsx("span", { className: "evidence-polluted", children: "\u26A0\uFE0F" }))] }, clue.id))) }))] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u63A8\u7406\u6458\u8981" }), _jsx("div", { className: "summary-box", children: _jsxs("span", { className: "summary-text", children: ["\u6839\u636E\u6536\u96C6\u5230\u7684\u8BC1\u636E\uFF0C\u6211\u8BA4\u4E3A ", selectedSuspect ? suspectNames[selectedSuspect] || '嫌疑人' : '嫌疑人', " \u5C31\u662F\u51F6\u624B\u3002 \u5173\u952E\u8BC1\u636E\u5305\u62EC\uFF1A", selectedClues.map((c) => c.name).join('、') || '（未选择证据）', "\u3002 \u7EFC\u5408\u5206\u6790\u540E\uFF0C\u6211\u786E\u8BA4\u6307\u63A7\u6210\u7ACB\u3002"] }) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u6848\u4EF6\u8FDB\u5EA6" }), _jsxs("div", { className: "progress-info", children: [_jsxs("div", { className: "progress-item", children: [_jsx("span", { className: "progress-label", children: "\u5DF2\u53D1\u73B0\u7EBF\u7D22" }), _jsxs("span", { className: "progress-value", children: [discoveredClues.length, " / ", clues.length] })] }), _jsxs("div", { className: "progress-item", children: [_jsx("span", { className: "progress-label", children: "\u5F53\u524D\u91D1\u5E01" }), _jsxs("span", { className: "progress-value", children: ["\uD83D\uDCB0 ", coins] })] }), _jsxs("div", { className: "progress-item", children: [_jsx("span", { className: "progress-label", children: "\u5DF2\u5B8C\u6210\u6848\u4EF6" }), _jsx("span", { className: "progress-value", children: completedCases.length })] })] })] })] }), _jsx("div", { className: "footer", children: _jsx("button", { className: `submit-btn ${!canSubmit ? 'disabled' : ''}`, onClick: handleSubmitAccuse, disabled: !canSubmit, children: isSubmitting ? '提交中...' : `提交指控 (-10⚡)` }) })] }));
}
//# sourceMappingURL=index.js.map