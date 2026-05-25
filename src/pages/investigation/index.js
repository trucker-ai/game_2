import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { visitEntryPoint, discoverClues, interviewNPC, updateTimeSpent, setEntryPoints } from '../../store/slices/investigation';
import { updateEnergy } from '../../store/slices/user';
import EnergyBar from '../../components/EnergyBar';
import ClueCard from '../../components/ClueCard';
import './index.scss';
const mockDiscoveryMap = {
    investigation: {
        clues: ['clue_001', 'clue_004'],
        npcs: ['npc_wang'],
        message: '你在现场仔细搜索，发现了一些关键物证。'
    },
    interrogation: {
        clues: ['clue_002', 'clue_003'],
        npcs: ['npc_zhang', 'npc_li'],
        unlockedEntries: ['surveillance'],
        message: '通过与相关人员交谈，你获得了重要证词。'
    },
    surveillance: {
        clues: ['clue_002'],
        npcs: ['npc_zhang'],
        message: '监控录像揭示了一些有趣的时间线信息。'
    }
};
export default function Investigation({ routeParams }) {
    const dispatch = useDispatch();
    const { entryPoints, visitedEntryPoints, discoveredClues, interviewedNPCs, clues, timeSpent } = useSelector((state) => state.investigation);
    const { energy } = useSelector((state) => state.user);
    const [selectedEntry, setSelectedEntry] = useState(null);
    const [isInvestigating, setIsInvestigating] = useState(false);
    const [discoveredNow, setDiscoveredNow] = useState([]);
    const [investigationMessage, setInvestigationMessage] = useState(null);
    const [toast, setToast] = useState(null);
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 2500);
    };
    const handleEntryClick = (entryId) => {
        if (visitedEntryPoints.includes(entryId)) {
            showToast('该入口已调查过', 'warning');
            return;
        }
        const entry = entryPoints.find((e) => e.id === entryId);
        if (!entry)
            return;
        if (energy < entry.timeCost) {
            showToast('能量不足', 'error');
            return;
        }
        setSelectedEntry(entryId);
        setIsInvestigating(true);
        setTimeout(() => {
            const discovery = mockDiscoveryMap[entryId] || { clues: [], npcs: [], message: '调查完成。' };
            dispatch(updateEnergy(energy - entry.timeCost));
            dispatch(visitEntryPoint(entryId));
            dispatch(updateTimeSpent(entry.timeCost));
            const newClues = discovery.clues.filter(c => !discoveredClues.includes(c));
            if (newClues.length > 0) {
                dispatch(discoverClues(newClues));
                setDiscoveredNow(newClues);
            }
            discovery.npcs.forEach(npcId => {
                if (!interviewedNPCs.includes(npcId)) {
                    dispatch(interviewNPC(npcId));
                }
            });
            if (discovery.unlockedEntries) {
                discovery.unlockedEntries.forEach(unlockedId => {
                    const existingEntry = entryPoints.find((e) => e.id === unlockedId);
                    if (!existingEntry) {
                        const newEntry = {
                            id: unlockedId,
                            name: unlockedId === 'surveillance' ? '查监控（视频）' : '数据分析',
                            description: unlockedId === 'surveillance' ? '查看监控录像，获取时间线证据' : '分析数字证据',
                            timeCost: 3,
                            hint: '新解锁的调查入口'
                        };
                        dispatch(setEntryPoints([...entryPoints, newEntry]));
                    }
                });
            }
            setInvestigationMessage(discovery.message || null);
            setIsInvestigating(false);
            showToast('调查完成', 'success');
            setTimeout(() => {
                setInvestigationMessage(null);
                setDiscoveredNow([]);
            }, 3000);
        }, 2000);
    };
    const discoveredClueObjects = clues.filter((c) => discoveredClues.includes(c.id));
    const getClueTypeIcon = (type) => {
        switch (type) {
            case 'physical': return '🔍';
            case 'testimonial': return '💬';
            case 'digital': return '📱';
            case 'documentary': return '📄';
            default: return '📋';
        }
    };
    const handleGoToInference = () => {
        if (discoveredClues.length === 0) {
            showToast('请先收集一些线索', 'warning');
            return;
        }
        const caseId = routeParams?.caseId || 'case_tutorial_001';
        window.navigate(`/inference/${caseId}`);
    };
    const handleBack = () => {
        ;
        window.navigate('/');
    };
    const progressPercent = Math.round((visitedEntryPoints.length / entryPoints.length) * 100);
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsxs("div", { className: "header-top", children: [_jsx("div", { className: "back-btn", onClick: handleBack, children: _jsx("span", { children: "\u2190" }) }), _jsx(EnergyBar, { current: energy, max: 20, showLabel: false })] }), _jsx("span", { className: "page-title", children: "\u8C03\u67E5\u9636\u6BB5" }), _jsx("span", { className: "page-subtitle", children: "\u9009\u62E9\u8C03\u67E5\u5165\u53E3\uFF0C\u6536\u96C6\u7EBF\u7D22" })] }), _jsxs("div", { className: "progress-bar", children: [_jsx("div", { className: "progress-fill", style: { width: `${progressPercent}%` } }), _jsxs("span", { className: "progress-text", children: [visitedEntryPoints.length, " / ", entryPoints.length, " \u5165\u53E3\u5DF2\u8C03\u67E5"] })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: "section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-title", children: "\u8C03\u67E5\u5165\u53E3" }), _jsx("span", { className: "hint-badge", children: "\uD83D\uDCA1 \u4E0D\u540C\u5165\u53E3\u53EF\u80FD\u53D1\u73B0\u4E0D\u540C\u7EBF\u7D22" })] }), _jsx("div", { className: "entry-grid", children: entryPoints.map((entry) => {
                                    const isVisited = visitedEntryPoints.includes(entry.id);
                                    const isSelected = selectedEntry === entry.id && isInvestigating;
                                    return (_jsxs("div", { className: `entry-item ${isVisited ? 'visited' : ''} ${isSelected ? 'investigating' : ''}`, onClick: () => handleEntryClick(entry.id), children: [_jsxs("div", { className: "entry-icon-wrapper", children: [_jsx("span", { className: "entry-icon", children: entry.id === 'investigation' ? '🔍' : entry.id === 'interrogation' ? '💬' : entry.id === 'surveillance' ? '📹' : '💻' }), isVisited && (_jsx("div", { className: "check-mark", children: "\u2713" })), isSelected && (_jsx("div", { className: "loading-spinner" }))] }), _jsx("span", { className: "entry-name", children: entry.name }), _jsx("span", { className: "entry-desc", children: entry.description }), _jsxs("div", { className: "entry-footer", children: [_jsxs("span", { className: "entry-cost", children: ["\u26A1 ", entry.timeCost] }), entry.hint && !isVisited && (_jsxs("span", { className: "entry-hint", children: ["\uD83D\uDCA1 ", entry.hint] }))] })] }, entry.id));
                                }) }), investigationMessage && (_jsxs("div", { className: "investigation-message", children: [_jsx("span", { className: "message-icon", children: "\uD83D\uDCAC" }), _jsx("span", { className: "message-text", children: investigationMessage })] }))] }), _jsxs("div", { className: "section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-title", children: "\u5DF2\u53D1\u73B0\u7EBF\u7D22" }), _jsxs("span", { className: "clue-count", children: [discoveredClues.length, " / ", clues.length] })] }), discoveredClueObjects.length === 0 ? (_jsxs("div", { className: "empty-state", children: [_jsx("span", { className: "empty-icon", children: "\uD83D\uDCCB" }), _jsx("span", { className: "empty-text", children: "\u8FD8\u6CA1\u6709\u53D1\u73B0\u7EBF\u7D22\uFF0C\u5F00\u59CB\u8C03\u67E5\u5427\uFF01" })] })) : (_jsx("div", { className: "clues-grid", children: discoveredClueObjects.map((clue) => (_jsxs("div", { className: `clue-item-wrapper ${discoveredNow.includes(clue.id) ? 'new' : ''}`, children: [_jsx(ClueCard, { clue: clue, showRelation: true }), clue.isPolluted && (_jsx("div", { className: "polluted-badge", children: "\u26A0\uFE0F \u7EBF\u7D22\u53EF\u80FD\u88AB\u6C61\u67D3" })), clue.anchorPoint && (_jsx("div", { className: "anchor-badge", children: "\uD83D\uDCCD \u951A\u70B9\u7EBF\u7D22" }))] }, clue.id))) }))] }), _jsxs("div", { className: "section", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-title", children: "\u5DF2\u8BBF\u95EENPC" }), _jsxs("span", { className: "npc-count", children: [interviewedNPCs.length, " \u4EBA"] })] }), interviewedNPCs.length === 0 ? (_jsxs("div", { className: "empty-state", children: [_jsx("span", { className: "empty-icon", children: "\uD83D\uDC65" }), _jsx("span", { className: "empty-text", children: "\u8FD8\u6CA1\u6709\u8BBF\u95EE\u4EFB\u4F55NPC" })] })) : (_jsx("div", { className: "npc-list", children: interviewedNPCs.map((npcId) => (_jsxs("div", { className: "npc-item", children: [_jsx("span", { className: "npc-icon", children: "\uD83D\uDC64" }), _jsx("span", { className: "npc-name", children: npcId.replace('npc_', '') }), _jsx("span", { className: "npc-status", children: "\u5DF2\u8BBF\u95EE" })] }, npcId))) }))] }), _jsxs("div", { className: "section", children: [_jsx("div", { className: "section-header", children: _jsx("span", { className: "section-title", children: "\u8C03\u67E5\u63D0\u793A" }) }), _jsxs("div", { className: "tip-card", children: [_jsx("span", { className: "tip-icon", children: "\uD83D\uDCA1" }), _jsxs("div", { className: "tip-content", children: [_jsx("span", { className: "tip-title", children: "\u975E\u7EBF\u6027\u8C03\u67E5" }), _jsx("span", { className: "tip-text", children: "\u4E0D\u540C\u7684\u8C03\u67E5\u987A\u5E8F\u53EF\u80FD\u4F1A\u5F71\u54CD\u53D1\u73B0\u7684\u7EBF\u7D22\u3002\u6709\u4E9B\u7EBF\u7D22\u53EA\u6709\u5728\u7279\u5B9A\u6761\u4EF6\u4E0B\u624D\u4F1A\u51FA\u73B0\u3002\u6CE8\u610F\u89C2\u5BDF\u7EBF\u7D22\u4E4B\u95F4\u7684\u8054\u7CFB\u3002" })] })] }), _jsxs("div", { className: "tip-card", children: [_jsx("span", { className: "tip-icon", children: "\u26A0\uFE0F" }), _jsxs("div", { className: "tip-content", children: [_jsx("span", { className: "tip-title", children: "\u7EBF\u7D22\u6C61\u67D3" }), _jsx("span", { className: "tip-text", children: "\u90E8\u5206\u7EBF\u7D22\u53EF\u80FD\u53D7\u5230\u89C4\u5219\u5F71\u54CD\u800C\u88AB\u6C61\u67D3\uFF0C\u9700\u8981\u7ED3\u5408\u89C4\u5219\u8FDB\u884C\u5224\u65AD\u3002\u951A\u70B9\u7EBF\u7D22\u901A\u5E38\u662F\u53EF\u9760\u7684\u3002" })] })] })] })] }), _jsxs("div", { className: "footer", children: [_jsxs("div", { className: "stats-bar", children: [_jsxs("div", { className: "stat-item", children: [_jsx("span", { className: "stat-label", children: "\u5DF2\u7528\u65F6\u95F4" }), _jsxs("span", { className: "stat-value", children: [timeSpent, " \u80FD\u91CF"] })] }), _jsxs("div", { className: "stat-item", children: [_jsx("span", { className: "stat-label", children: "\u5269\u4F59\u80FD\u91CF" }), _jsx("span", { className: "stat-value", children: energy })] })] }), _jsx("button", { className: "inference-btn", onClick: handleGoToInference, children: "\u8FDB\u5165\u63A8\u7406\u677F" })] }), toast && (_jsx("div", { className: `toast toast-${toast.type}`, children: _jsx("span", { children: toast.message }) }))] }));
}
//# sourceMappingURL=index.js.map