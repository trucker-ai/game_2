import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { updateEnergy, spendCoins } from '../../store/slices/user'
import './index.scss'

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
]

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
]

export default function Shop() {
  const dispatch = useDispatch<AppDispatch>()
  const { coins, energy, maxEnergy } = useSelector((state: RootState) => state.user)
  const [purchaseModal, setPurchaseModal] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  
  const showToast = (title: string) => {
    setToast(title)
    setTimeout(() => setToast(null), 2000)
  }
  
  const handleBuy = (item: typeof shopItems[0]) => {
    if (coins < item.price) {
      showToast('金币不足')
      return
    }
    
    if (energy >= maxEnergy && item.id.includes('energy')) {
      showToast('能量已满')
      return
    }
    
    setPurchaseModal(item.id)
  }
  
  const confirmPurchase = (item: typeof shopItems[0]) => {
    dispatch(spendCoins(item.price))
    
    if (item.id.includes('energy')) {
      dispatch(updateEnergy(Math.min(maxEnergy, energy + item.value)))
      showToast(`成功恢复${item.value}点能量`)
    } else {
      showToast(`已购买${item.name}`)
    }
    
    setPurchaseModal(null)
  }
  
  const handleNavigate = (url: string) => {
    ;(window as any).navigate(url)
  }
  
  return (
    <div className="page-container">
      <div className="header">
        <span className="page-title">商城</span>
        <div className="coins-display">
          <span className="coins-icon">💰</span>
          <span className="coins-count">{coins}</span>
        </div>
      </div>
      
      <div className="content">
        <div className="section">
          <span className="section-title">能量补给</span>
          <span className="section-subtitle">恢复调查所需的能量</span>
          <div className="items-grid">
            {shopItems.map(item => (
              <div key={item.id} className="shop-item" onClick={() => handleBuy(item)}>
                <div className="item-icon">{item.icon}</div>
                <span className="item-name">{item.name}</span>
                <span className="item-desc">{item.description}</span>
                <div className="item-price">
                  <span className="price-icon">💰</span>
                  <span className="price-value">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">推理提示</span>
          <span className="section-subtitle">获得破解案件的关键提示</span>
          <div className="items-grid">
            {hintItems.map(item => (
              <div key={item.id} className="shop-item" onClick={() => handleBuy(item)}>
                <div className="item-icon">{item.icon}</div>
                <span className="item-name">{item.name}</span>
                <span className="item-desc">{item.description}</span>
                <div className="item-price">
                  <span className="price-icon">💰</span>
                  <span className="price-value">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">获取金币</span>
          <div className="earn-section">
            <div className="earn-item" onClick={() => showToast('功能开发中')}>
              <span className="earn-icon">📺</span>
              <div className="earn-info">
                <span className="earn-name">观看视频</span>
                <span className="earn-desc">获得3金币</span>
              </div>
              <span className="earn-arrow">→</span>
            </div>
            <div className="earn-item" onClick={() => showToast('功能开发中')}>
              <span className="earn-icon">🎯</span>
              <div className="earn-info">
                <span className="earn-name">完成案件</span>
                <span className="earn-desc">获得10金币</span>
              </div>
              <span className="earn-arrow">→</span>
            </div>
            <div className="earn-item" onClick={() => showToast('功能开发中')}>
              <span className="earn-icon">🎁</span>
              <div className="earn-info">
                <span className="earn-name">每日签到</span>
                <span className="earn-desc">获得5金币</span>
              </div>
              <span className="earn-arrow">→</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="tab-bar">
        <div className="tab-item" onClick={() => handleNavigate('/')}>
          <span>📋</span>
          <span>案件</span>
        </div>
        <div className="tab-item active" onClick={() => handleNavigate('/shop')}>
          <span>🛒</span>
          <span>商城</span>
        </div>
        <div className="tab-item" onClick={() => handleNavigate('/profile')}>
          <span>👤</span>
          <span>我的</span>
        </div>
      </div>
      
      {purchaseModal && (
        <div className="purchase-modal" onClick={() => setPurchaseModal(null)}>
          <div className="purchase-content" onClick={e => e.stopPropagation()}>
            <span className="purchase-title">确认购买</span>
            <div className="purchase-item">
              <span className="purchase-icon">💰</span>
              <span className="purchase-name">{shopItems.find(i => i.id === purchaseModal)?.name}</span>
            </div>
            <div className="purchase-price">
              <span className="price-label">价格</span>
              <div className="price-amount">
                <span className="price-icon">💰</span>
                <span className="price-value">{shopItems.find(i => i.id === purchaseModal)?.price}</span>
              </div>
            </div>
            <div className="purchase-buttons">
              <button className="cancel-btn" onClick={() => setPurchaseModal(null)}>
                取消
              </button>
              <button className="confirm-btn" onClick={() => confirmPurchase(shopItems.find(i => i.id === purchaseModal)!)}>
                确认购买
              </button>
            </div>
          </div>
        </div>
      )}
      
      {toast && (
        <div className="toast">
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
