import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useSelector } from 'react-redux';
import EnergyBar from '../../components/EnergyBar';
import './index.scss';
const achievements = [
    { id: 'first_case', name: '初次破案', icon: '🎯', unlocked: true },
    { id: 'fast_case', name: '快速破案', icon: '⏱️', unlocked: true },
    { id: 'perfect_case', name: '完美推理', icon: '💎', unlocked: false },
    { id: 'serial_detective', name: '连环侦探', icon: '🔗', unlocked: false },
    { id: 'master_detective', name: '推理大师', icon: '👑', unlocked: false },
    { id: 'rule_master', name: '规则专家', icon: '📚', unlocked: false }
];
const menuItems = [
    { id: 'cases', name: '已完成案件', icon: '📋', count: 1 },
    { id: 'achievements', name: '成就', icon: '🏆', count: 2 },
    { id: 'settings', name: '设置', icon: '⚙️', count: 0 },
    { id: 'help', name: '帮助与反馈', icon: '❓', count: 0 }
];
export default function Profile() {
    const { energy, maxEnergy, coins, completedCases, achievements: userAchievements } = useSelector((state) => state.user);
    const [toast, setToast] = useState(null);
    const showToast = (title) => {
        setToast(title);
        setTimeout(() => setToast(null), 2000);
    };
    const handleMenuClick = (id) => {
        switch (id) {
            case 'cases':
                showToast('已完成案件');
                break;
            case 'achievements':
                showToast('成就系统');
                break;
            case 'settings':
                showToast('设置');
                break;
            case 'help':
                showToast('帮助与反馈');
                break;
        }
    };
    const handleNavigate = (url) => {
        ;
        window.navigate(url);
    };
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsxs("div", { className: "profile-card", children: [_jsx("div", { className: "avatar", children: _jsx("span", { className: "avatar-text", children: "\uD83D\uDC64" }) }), _jsxs("div", { className: "profile-info", children: [_jsx("span", { className: "username", children: "\u4FA6\u63A2\u73A9\u5BB6" }), _jsx("span", { className: "level", children: "Lv.1 \u65B0\u624B\u4FA6\u63A2" })] }), _jsxs("div", { className: "coins-badge", children: [_jsx("span", { className: "coins-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "coins-count", children: coins })] })] }), _jsxs("div", { className: "stats-row", children: [_jsxs("div", { className: "stat-card", children: [_jsx("span", { className: "stat-value", children: completedCases.length }), _jsx("span", { className: "stat-label", children: "\u5DF2\u7834\u6848\u4EF6" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("span", { className: "stat-value", children: userAchievements.length }), _jsx("span", { className: "stat-label", children: "\u83B7\u5F97\u6210\u5C31" })] }), _jsxs("div", { className: "stat-card", children: [_jsx("span", { className: "stat-value", children: "0" }), _jsx("span", { className: "stat-label", children: "\u8FDE\u7EED\u5929\u6570" })] })] }), _jsx(EnergyBar, { current: energy, max: maxEnergy, onBuy: () => handleNavigate('/shop') })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u83DC\u5355" }), _jsx("div", { className: "menu-list", children: menuItems.map(item => (_jsxs("div", { className: "menu-item", onClick: () => handleMenuClick(item.id), children: [_jsx("span", { className: "menu-icon", children: item.icon }), _jsx("span", { className: "menu-name", children: item.name }), item.count > 0 && (_jsx("div", { className: "menu-badge", children: _jsx("span", { children: item.count }) })), _jsx("span", { className: "menu-arrow", children: "\u2192" })] }, item.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u6210\u5C31" }), _jsx("div", { className: "achievements-grid", children: achievements.map(item => (_jsxs("div", { className: `achievement-item ${item.unlocked ? '' : 'locked'}`, children: [_jsx("span", { className: "achievement-icon", children: item.unlocked ? item.icon : '🔒' }), _jsx("span", { className: "achievement-name", children: item.name })] }, item.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u6700\u8FD1\u6848\u4EF6" }), _jsx("div", { className: "recent-cases", children: _jsxs("div", { className: "recent-item", children: [_jsx("div", { className: "case-icon", children: "\u2705" }), _jsxs("div", { className: "case-info", children: [_jsx("span", { className: "case-name", children: "\u903B\u8F91\u5F02\u53D8" }), _jsx("span", { className: "case-time", children: "\u4ECA\u5929 14:30" })] }), _jsx("span", { className: "case-result", children: "\u5DF2\u5B8C\u6210" })] }) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u5173\u4E8E\u6E38\u620F" }), _jsxs("div", { className: "about-box", children: [_jsx("span", { className: "about-title", children: "\u903B\u8F91\u75C5\u6BD2" }), _jsx("span", { className: "about-version", children: "\u7248\u672C 1.0.0" }), _jsx("span", { className: "about-desc", children: "\u4E00\u6B3EAI\u9A71\u52A8\u7684\u63A8\u7406\u6E38\u620F\uFF0C\u5728\u88ABAI\u4FEE\u6539\u89C4\u5219\u7684\u4E16\u754C\u4E2D\u7834\u89E3\u6848\u4EF6\u3002" })] })] })] }), _jsxs("div", { className: "tab-bar", children: [_jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/'), children: [_jsx("span", { children: "\uD83D\uDCCB" }), _jsx("span", { children: "\u6848\u4EF6" })] }), _jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/shop'), children: [_jsx("span", { children: "\uD83D\uDED2" }), _jsx("span", { children: "\u5546\u57CE" })] }), _jsxs("div", { className: "tab-item active", onClick: () => handleNavigate('/profile'), children: [_jsx("span", { children: "\uD83D\uDC64" }), _jsx("span", { children: "\u6211\u7684" })] })] }), toast && (_jsx("div", { className: "toast", children: _jsx("span", { children: toast }) }))] }));
}
//# sourceMappingURL=index.js.map