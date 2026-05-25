import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCaseList, setLoading } from '../../store/slices/case';
import CaseCard from '../../components/CaseCard';
import EnergyBar from '../../components/EnergyBar';
import './index.scss';
const mockCases = [
    {
        id: 'case_tutorial_001',
        name: '逻辑异变',
        description: 'AI修改了时间规则，一切都变得颠倒了...',
        difficulty: 'tutorial',
        rules: ['rule_time_fold'],
        estimatedMinutes: 10,
        unlocked: true
    },
    {
        id: 'case_normal_001',
        name: '镜像迷局',
        description: '嫌疑人的证词似乎在重复你的话...',
        difficulty: 'intermediate',
        rules: ['rule_mirror_testimony'],
        estimatedMinutes: 15,
        unlocked: true
    },
    {
        id: 'case_normal_002',
        name: '身份错位',
        description: '受害者与嫌疑人的证据被互换了...',
        difficulty: 'intermediate',
        rules: ['rule_identity_swap'],
        estimatedMinutes: 18,
        unlocked: true
    },
    {
        id: 'case_normal_003',
        name: '沉默的真相',
        description: '嫌疑人总是欲言又止，真相藏在沉默之后...',
        difficulty: 'intermediate',
        rules: ['rule_silence_law'],
        estimatedMinutes: 16,
        unlocked: true
    },
    {
        id: 'case_normal_004',
        name: '因果迷途',
        description: '动机和结果似乎被颠倒了...',
        difficulty: 'intermediate',
        rules: ['rule_reverse_causality'],
        estimatedMinutes: 18,
        unlocked: false
    },
    {
        id: 'case_normal_005',
        name: '幽灵证据',
        description: '只有凶手能看到的证据...',
        difficulty: 'advanced',
        rules: ['rule_evidence_ghost'],
        estimatedMinutes: 20,
        unlocked: false
    },
    {
        id: 'case_normal_006',
        name: '镜面世界',
        description: '一切都是相反的...',
        difficulty: 'advanced',
        rules: ['rule_logic_mirror'],
        estimatedMinutes: 22,
        unlocked: false
    },
    {
        id: 'case_normal_007',
        name: '金钱陷阱',
        description: '金钱线索指向错误的人...',
        difficulty: 'easy',
        rules: ['rule_money_reverse'],
        estimatedMinutes: 14,
        unlocked: false
    },
    {
        id: 'case_normal_008',
        name: '双重污染',
        description: '两条规则同时生效，真相更加扑朔迷离...',
        difficulty: 'advanced',
        rules: ['rule_time_fold', 'rule_identity_swap'],
        estimatedMinutes: 25,
        unlocked: false
    }
];
export default function Index() {
    const dispatch = useDispatch();
    const { list: cases, loading } = useSelector((state) => state.case);
    const { energy, maxEnergy } = useSelector((state) => state.user);
    useEffect(() => {
        dispatch(setLoading(true));
        setTimeout(() => {
            dispatch(setCaseList(mockCases));
            dispatch(setLoading(false));
        }, 500);
    }, [dispatch]);
    const handleCaseClick = (caseId) => {
        ;
        window.navigate(`/case/${caseId}`);
    };
    const handleNavigate = (url) => {
        ;
        window.navigate(url);
    };
    return (_jsxs("div", { className: "page-container", children: [_jsx("div", { className: "header", children: _jsxs("div", { className: "header-content", children: [_jsxs("div", { className: "logo-section", children: [_jsx("span", { className: "logo", children: "\uD83E\uDDA0" }), _jsxs("div", { className: "title-section", children: [_jsx("span", { className: "title", children: "\u903B\u8F91\u75C5\u6BD2" }), _jsx("span", { className: "subtitle", children: "AI\u63A8\u7406\u6E38\u620F" })] })] }), _jsx(EnergyBar, { current: energy, max: maxEnergy, onBuy: () => handleNavigate('/shop') })] }) }), _jsxs("div", { className: "tab-bar", children: [_jsxs("div", { className: "tab-item active", onClick: () => handleNavigate('/'), children: [_jsx("span", { children: "\uD83D\uDCCB" }), _jsx("span", { children: "\u6848\u4EF6" })] }), _jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/shop'), children: [_jsx("span", { children: "\uD83D\uDED2" }), _jsx("span", { children: "\u5546\u57CE" })] }), _jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/profile'), children: [_jsx("span", { children: "\uD83D\uDC64" }), _jsx("span", { children: "\u6211\u7684" })] })] }), _jsxs("div", { className: "case-list", children: [_jsxs("div", { className: "section-header", children: [_jsx("span", { className: "section-title", children: "\u6848\u4EF6\u5217\u8868" }), _jsx("span", { className: "section-subtitle", children: "\u7834\u89E3AI\u626D\u66F2\u7684\u89C4\u5219\uFF0C\u627E\u51FA\u771F\u76F8" })] }), loading ? (_jsx("div", { className: "loading", children: _jsx("span", { className: "loading-text", children: "\u52A0\u8F7D\u4E2D..." }) })) : (_jsx("div", { className: "case-grid", children: cases.map((caseItem) => (_jsx(CaseCard, { caseItem: caseItem, onClick: () => handleCaseClick(caseItem.id) }, caseItem.id))) }))] })] }));
}
//# sourceMappingURL=index.js.map