import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentCase } from '../../store/slices/case';
import { resetInvestigation, setEntryPoints, setClues } from '../../store/slices/investigation';
import { resetInference, setContradictions } from '../../store/slices/inference';
import { updateEnergy } from '../../store/slices/user';
import EnergyBar from '../../components/EnergyBar';
import SuspectCard from '../../components/SuspectCard';
import './index.scss';
const mockCaseDetail = {
    case: {
        id: 'case_tutorial_001',
        name: '逻辑异变',
        description: 'AI修改了时间规则，一切都变得颠倒了...',
        difficulty: 'tutorial',
        rules: ['rule_time_fold'],
        estimatedMinutes: 10,
        unlocked: true,
        scenario: '一家科技公司的CEO被发现死于办公室。现场没有强行闯入的痕迹，死者手中握着一个破碎的手表，时间停在了8:30。但所有嫌疑人的证词都指向一个奇怪的方向——时间似乎被颠倒了。'
    },
    evidence: [
        {
            id: 'clue_001',
            name: '死亡时间报告',
            type: 'documentary',
            description: '法医鉴定死亡时间为晚上9点，但手表显示的时间是8:30。',
            location: '法医办公室',
            relatedNPCIds: [],
            isPolluted: true,
            pollutedRuleId: 'rule_time_fold',
            anchorPoint: true
        },
        {
            id: 'clue_002',
            name: '保安监控记录',
            type: 'digital',
            description: '监控显示张三在8:30进入办公室，8:00离开。',
            location: '监控室',
            relatedNPCIds: ['npc_zhang'],
            isPolluted: true,
            pollutedRuleId: 'rule_time_fold'
        },
        {
            id: 'clue_003',
            name: '门禁记录',
            type: 'digital',
            description: '李四的门禁卡记录显示他7:00离开公司，7:30进入。',
            location: '前台',
            relatedNPCIds: ['npc_li'],
            isPolluted: true,
            pollutedRuleId: 'rule_time_fold'
        },
        {
            id: 'clue_004',
            name: '咖啡杯',
            type: 'physical',
            description: '桌上的咖啡杯还有余温，上面有王五的指纹。',
            location: '办公室',
            relatedNPCIds: ['npc_wang']
        }
    ],
    suspects: [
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
    ],
    entryPoints: [
        { id: 'investigation', name: '搜证（现场）', description: '进入案发现场，发现物证', timeCost: 3, hint: '现场调查可以发现物理证据和文件证据' },
        { id: 'interrogation', name: '问话（人物）', description: '直接进入NPC访谈', timeCost: 5, hint: '问话可以获得证词和人物关系信息' },
        { id: 'surveillance', name: '查监控（视频）', description: '查看监控录像', timeCost: 2, hint: '监控可以提供时间线和数字证据' }
    ],
    contradictions: [
        '监控显示张三8:30进入办公室，但他说8点就下班了',
        '王五说7:30送咖啡，但死亡时间是9点',
        '门禁记录显示李四7:00离开，7:30进入'
    ]
};
export default function CaseDetail({ routeParams }) {
    const dispatch = useDispatch();
    const { energy } = useSelector((state) => state.user);
    const [caseData, setCaseData] = useState(null);
    const [toast, setToast] = useState(null);
    useEffect(() => {
        const caseId = routeParams?.id || 'case_tutorial_001';
        setTimeout(() => {
            setCaseData(mockCaseDetail);
            dispatch(setCurrentCase(mockCaseDetail.case));
            dispatch(setEntryPoints(mockCaseDetail.entryPoints));
            dispatch(setClues(mockCaseDetail.evidence));
            dispatch(setContradictions(mockCaseDetail.contradictions));
        }, 300);
    }, [dispatch, routeParams]);
    const showToast = (title) => {
        setToast(title);
        setTimeout(() => setToast(null), 2000);
    };
    const handleStartInvestigation = () => {
        if (energy < 2) {
            showToast('能量不足');
            return;
        }
        dispatch(resetInvestigation());
        dispatch(resetInference());
        dispatch(updateEnergy(energy - 2));
        window.navigate(`/investigation/${caseData?.case.id}`);
    };
    const handleBack = () => {
        ;
        window.navigate('/');
    };
    if (!caseData) {
        return (_jsx("div", { className: "page-container", children: _jsx("div", { className: "loading", children: _jsx("span", { className: "loading-text", children: "\u52A0\u8F7D\u4E2D..." }) }) }));
    }
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsxs("div", { className: "header-top", children: [_jsx("div", { className: "back-btn", onClick: handleBack, children: _jsx("span", { children: "\u2190" }) }), _jsx(EnergyBar, { current: energy, max: 20, showLabel: false })] }), _jsxs("div", { className: "case-title-section", children: [_jsx("span", { className: "case-title", children: caseData.case.name }), _jsx("span", { className: "case-difficulty", children: "\u6559\u5B66\u6848\u4EF6" })] })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u6848\u4EF6\u6982\u8FF0" }), _jsx("span", { className: "scenario-text", children: caseData.case.scenario })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u8C03\u67E5\u5165\u53E3" }), _jsx("div", { className: "entry-points", children: caseData.entryPoints.map(entry => (_jsxs("div", { className: "entry-card", children: [_jsx("span", { className: "entry-icon", children: "\uD83D\uDD0D" }), _jsxs("div", { className: "entry-info", children: [_jsx("span", { className: "entry-name", children: entry.name }), _jsx("span", { className: "entry-desc", children: entry.description })] }), _jsxs("span", { className: "entry-cost", children: ["\u6D88\u8017 ", entry.timeCost, " \u80FD\u91CF"] })] }, entry.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u5ACC\u7591\u4EBA" }), _jsx("div", { className: "suspects-list", children: caseData.suspects.map(suspect => (_jsx(SuspectCard, { suspect: suspect }, suspect.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u5DF2\u77E5\u77DB\u76FE" }), _jsx("div", { className: "contradictions-list", children: caseData.contradictions.map((contradiction, index) => (_jsxs("div", { className: "contradiction-item", children: [_jsx("span", { className: "contradiction-num", children: index + 1 }), _jsx("span", { className: "contradiction-text", children: contradiction })] }, index))) })] })] }), _jsx("div", { className: "footer", children: _jsx("button", { className: "start-btn", onClick: handleStartInvestigation, children: "\u5F00\u59CB\u8C03\u67E5" }) }), toast && (_jsx("div", { className: "toast", children: _jsx("span", { children: toast }) }))] }));
}
//# sourceMappingURL=index.js.map