import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateEnergy, spendCoins } from '../../store/slices/user';
import './index.scss';
const shopItems = [
    {
        id: 'energy_small',
        name: '能量小瓶',
        description: '恢复10点能量',
        price: 6,
        icon: '💊',
        value: 10
    },
    {
        id: 'energy_medium',
        name: '能量中瓶',
        description: '恢复30点能量',
        price: 15,
        icon: '🧪',
        value: 30
    },
    {
        id: 'energy_large',
        name: '能量大瓶',
        description: '恢复50点能量',
        price: 25,
        icon: '⚗️',
        value: 50
    }
];
const hintItems = [
    {
        id: 'hint_rule',
        name: '规则提示',
        description: '揭示当前案件的规则类型',
        price: 3,
        icon: '💡',
        value: 0
    },
    {
        id: 'hint_evidence',
        name: '证据提示',
        description: '指出一个关键证据',
        price: 3,
        icon: '🔍',
        value: 0
    },
    {
        id: 'hint_killer',
        name: '凶手提示',
        description: '排除一个无辜嫌疑人',
        price: 5,
        icon: '🕵️',
        value: 0
    }
];
export default function Shop() {
    const dispatch = useDispatch();
    const { coins, energy, maxEnergy } = useSelector((state) => state.user);
    const [purchaseModal, setPurchaseModal] = useState(null);
    const [toast, setToast] = useState(null);
    const showToast = (title) => {
        setToast(title);
        setTimeout(() => setToast(null), 2000);
    };
    const handleBuy = (item) => {
        if (coins < item.price) {
            showToast('金币不足');
            return;
        }
        if (energy >= maxEnergy && item.id.includes('energy')) {
            showToast('能量已满');
            return;
        }
        setPurchaseModal(item.id);
    };
    const confirmPurchase = (item) => {
        dispatch(spendCoins(item.price));
        if (item.id.includes('energy')) {
            dispatch(updateEnergy(Math.min(maxEnergy, energy + item.value)));
            showToast(`成功恢复${item.value}点能量`);
        }
        else {
            showToast(`已购买${item.name}`);
        }
        setPurchaseModal(null);
    };
    const handleNavigate = (url) => {
        ;
        window.navigate(url);
    };
    return (_jsxs("div", { className: "page-container", children: [_jsxs("div", { className: "header", children: [_jsx("span", { className: "page-title", children: "\u5546\u57CE" }), _jsxs("div", { className: "coins-display", children: [_jsx("span", { className: "coins-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "coins-count", children: coins })] })] }), _jsxs("div", { className: "content", children: [_jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u80FD\u91CF\u8865\u7ED9" }), _jsx("span", { className: "section-subtitle", children: "\u6062\u590D\u8C03\u67E5\u6240\u9700\u7684\u80FD\u91CF" }), _jsx("div", { className: "items-grid", children: shopItems.map(item => (_jsxs("div", { className: "shop-item", onClick: () => handleBuy(item), children: [_jsx("div", { className: "item-icon", children: item.icon }), _jsx("span", { className: "item-name", children: item.name }), _jsx("span", { className: "item-desc", children: item.description }), _jsxs("div", { className: "item-price", children: [_jsx("span", { className: "price-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "price-value", children: item.price })] })] }, item.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u63A8\u7406\u63D0\u793A" }), _jsx("span", { className: "section-subtitle", children: "\u83B7\u5F97\u7834\u89E3\u6848\u4EF6\u7684\u5173\u952E\u63D0\u793A" }), _jsx("div", { className: "items-grid", children: hintItems.map(item => (_jsxs("div", { className: "shop-item", onClick: () => handleBuy(item), children: [_jsx("div", { className: "item-icon", children: item.icon }), _jsx("span", { className: "item-name", children: item.name }), _jsx("span", { className: "item-desc", children: item.description }), _jsxs("div", { className: "item-price", children: [_jsx("span", { className: "price-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "price-value", children: item.price })] })] }, item.id))) })] }), _jsxs("div", { className: "section", children: [_jsx("span", { className: "section-title", children: "\u83B7\u53D6\u91D1\u5E01" }), _jsxs("div", { className: "earn-section", children: [_jsxs("div", { className: "earn-item", onClick: () => showToast('功能开发中'), children: [_jsx("span", { className: "earn-icon", children: "\uD83D\uDCFA" }), _jsxs("div", { className: "earn-info", children: [_jsx("span", { className: "earn-name", children: "\u89C2\u770B\u89C6\u9891" }), _jsx("span", { className: "earn-desc", children: "\u83B7\u5F973\u91D1\u5E01" })] }), _jsx("span", { className: "earn-arrow", children: "\u2192" })] }), _jsxs("div", { className: "earn-item", onClick: () => showToast('功能开发中'), children: [_jsx("span", { className: "earn-icon", children: "\uD83C\uDFAF" }), _jsxs("div", { className: "earn-info", children: [_jsx("span", { className: "earn-name", children: "\u5B8C\u6210\u6848\u4EF6" }), _jsx("span", { className: "earn-desc", children: "\u83B7\u5F9710\u91D1\u5E01" })] }), _jsx("span", { className: "earn-arrow", children: "\u2192" })] }), _jsxs("div", { className: "earn-item", onClick: () => showToast('功能开发中'), children: [_jsx("span", { className: "earn-icon", children: "\uD83C\uDF81" }), _jsxs("div", { className: "earn-info", children: [_jsx("span", { className: "earn-name", children: "\u6BCF\u65E5\u7B7E\u5230" }), _jsx("span", { className: "earn-desc", children: "\u83B7\u5F975\u91D1\u5E01" })] }), _jsx("span", { className: "earn-arrow", children: "\u2192" })] })] })] })] }), _jsxs("div", { className: "tab-bar", children: [_jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/'), children: [_jsx("span", { children: "\uD83D\uDCCB" }), _jsx("span", { children: "\u6848\u4EF6" })] }), _jsxs("div", { className: "tab-item active", onClick: () => handleNavigate('/shop'), children: [_jsx("span", { children: "\uD83D\uDED2" }), _jsx("span", { children: "\u5546\u57CE" })] }), _jsxs("div", { className: "tab-item", onClick: () => handleNavigate('/profile'), children: [_jsx("span", { children: "\uD83D\uDC64" }), _jsx("span", { children: "\u6211\u7684" })] })] }), purchaseModal && (_jsx("div", { className: "purchase-modal", onClick: () => setPurchaseModal(null), children: _jsxs("div", { className: "purchase-content", onClick: e => e.stopPropagation(), children: [_jsx("span", { className: "purchase-title", children: "\u786E\u8BA4\u8D2D\u4E70" }), _jsxs("div", { className: "purchase-item", children: [_jsx("span", { className: "purchase-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "purchase-name", children: shopItems.find(i => i.id === purchaseModal)?.name })] }), _jsxs("div", { className: "purchase-price", children: [_jsx("span", { className: "price-label", children: "\u4EF7\u683C" }), _jsxs("div", { className: "price-amount", children: [_jsx("span", { className: "price-icon", children: "\uD83D\uDCB0" }), _jsx("span", { className: "price-value", children: shopItems.find(i => i.id === purchaseModal)?.price })] })] }), _jsxs("div", { className: "purchase-buttons", children: [_jsx("button", { className: "cancel-btn", onClick: () => setPurchaseModal(null), children: "\u53D6\u6D88" }), _jsx("button", { className: "confirm-btn", onClick: () => confirmPurchase(shopItems.find(i => i.id === purchaseModal)), children: "\u786E\u8BA4\u8D2D\u4E70" })] })] }) })), toast && (_jsx("div", { className: "toast", children: _jsx("span", { children: toast }) }))] }));
}
//# sourceMappingURL=index.js.map