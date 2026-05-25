import { useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store'
import EnergyBar from '../../components/EnergyBar'
import './index.scss'

const achievements = [
  { id: 'first_case', name: '初次破案', icon: '🎯', unlocked: true },
  { id: 'fast_case', name: '快速破案', icon: '⏱️', unlocked: true },
  { id: 'perfect_case', name: '完美推理', icon: '💎', unlocked: false },
  { id: 'serial_detective', name: '连环侦探', icon: '🔗', unlocked: false },
  { id: 'master_detective', name: '推理大师', icon: '👑', unlocked: false },
  { id: 'rule_master', name: '规则专家', icon: '📚', unlocked: false }
]

const menuItems = [
  { id: 'cases', name: '已完成案件', icon: '📋', count: 1 },
  { id: 'achievements', name: '成就', icon: '🏆', count: 2 },
  { id: 'settings', name: '设置', icon: '⚙️', count: 0 },
  { id: 'help', name: '帮助与反馈', icon: '❓', count: 0 }
]

export default function Profile() {
  const { energy, maxEnergy, coins, completedCases, achievements: userAchievements } = useSelector((state: RootState) => state.user)
  const [toast, setToast] = useState<string | null>(null)
  
  const showToast = (title: string) => {
    setToast(title)
    setTimeout(() => setToast(null), 2000)
  }
  
  const handleMenuClick = (id: string) => {
    switch (id) {
      case 'cases':
        showToast('已完成案件')
        break
      case 'achievements':
        showToast('成就系统')
        break
      case 'settings':
        showToast('设置')
        break
      case 'help':
        showToast('帮助与反馈')
        break
    }
  }
  
  const handleNavigate = (url: string) => {
    ;(window as any).navigate(url)
  }
  
  return (
    <div className="page-container">
      <div className="header">
        <div className="profile-card">
          <div className="avatar">
            <span className="avatar-text">👤</span>
          </div>
          <div className="profile-info">
            <span className="username">侦探玩家</span>
            <span className="level">Lv.1 新手侦探</span>
          </div>
          <div className="coins-badge">
            <span className="coins-icon">💰</span>
            <span className="coins-count">{coins}</span>
          </div>
        </div>
        
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-value">{completedCases.length}</span>
            <span className="stat-label">已破案件</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{userAchievements.length}</span>
            <span className="stat-label">获得成就</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">0</span>
            <span className="stat-label">连续天数</span>
          </div>
        </div>
        
        <EnergyBar current={energy} max={maxEnergy} onBuy={() => handleNavigate('/shop')} />
      </div>
      
      <div className="content">
        <div className="section">
          <span className="section-title">菜单</span>
          <div className="menu-list">
            {menuItems.map(item => (
              <div key={item.id} className="menu-item" onClick={() => handleMenuClick(item.id)}>
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-name">{item.name}</span>
                {item.count > 0 && (
                  <div className="menu-badge">
                    <span>{item.count}</span>
                  </div>
                )}
                <span className="menu-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">成就</span>
          <div className="achievements-grid">
            {achievements.map(item => (
              <div key={item.id} className={`achievement-item ${item.unlocked ? '' : 'locked'}`}>
                <span className="achievement-icon">{item.unlocked ? item.icon : '🔒'}</span>
                <span className="achievement-name">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">最近案件</span>
          <div className="recent-cases">
            <div className="recent-item">
              <div className="case-icon">✅</div>
              <div className="case-info">
                <span className="case-name">逻辑异变</span>
                <span className="case-time">今天 14:30</span>
              </div>
              <span className="case-result">已完成</span>
            </div>
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">关于游戏</span>
          <div className="about-box">
            <span className="about-title">逻辑病毒</span>
            <span className="about-version">版本 1.0.0</span>
            <span className="about-desc">一款AI驱动的推理游戏，在被AI修改规则的世界中破解案件。</span>
          </div>
        </div>
      </div>
      
      <div className="tab-bar">
        <div className="tab-item" onClick={() => handleNavigate('/')}>
          <span>📋</span>
          <span>案件</span>
        </div>
        <div className="tab-item" onClick={() => handleNavigate('/shop')}>
          <span>🛒</span>
          <span>商城</span>
        </div>
        <div className="tab-item active" onClick={() => handleNavigate('/profile')}>
          <span>👤</span>
          <span>我的</span>
        </div>
      </div>
      
      {toast && (
        <div className="toast">
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
