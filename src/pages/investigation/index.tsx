import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { visitEntryPoint, discoverClues, interviewNPC, updateTimeSpent, setEntryPoints } from '../../store/slices/investigation'
import { updateEnergy } from '../../store/slices/user'
import type { Clue, EntryPoint } from '../../store/types'
import EnergyBar from '../../components/EnergyBar'
import ClueCard from '../../components/ClueCard'
import './index.scss'

interface InvestigationResult {
  clues: string[]
  npcs: string[]
  unlockedEntries?: string[]
  message?: string
}

const mockDiscoveryMap: Record<string, InvestigationResult> = {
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
}

export default function Investigation({ routeParams }: { routeParams?: Record<string, string> }) {
  const dispatch = useDispatch<AppDispatch>()
  const { entryPoints, visitedEntryPoints, discoveredClues, interviewedNPCs, clues, timeSpent } = useSelector((state: RootState) => state.investigation)
  const { energy } = useSelector((state: RootState) => state.user)
  
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null)
  const [isInvestigating, setIsInvestigating] = useState(false)
  const [discoveredNow, setDiscoveredNow] = useState<string[]>([])
  const [investigationMessage, setInvestigationMessage] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'error' } | null>(null)
  
  const showToast = (message: string, type: 'success' | 'warning' | 'error' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 2500)
  }
  
  const handleEntryClick = (entryId: string) => {
    if (visitedEntryPoints.includes(entryId)) {
      showToast('该入口已调查过', 'warning')
      return
    }
    
    const entry = entryPoints.find((e: EntryPoint) => e.id === entryId)
    if (!entry) return
    
    if (energy < entry.timeCost) {
      showToast('能量不足', 'error')
      return
    }
    
    setSelectedEntry(entryId)
    setIsInvestigating(true)
    
    setTimeout(() => {
      const discovery = mockDiscoveryMap[entryId] || { clues: [], npcs: [], message: '调查完成。' }
      
      dispatch(updateEnergy(energy - entry.timeCost))
      dispatch(visitEntryPoint(entryId))
      dispatch(updateTimeSpent(entry.timeCost))
      
      const newClues = discovery.clues.filter(c => !discoveredClues.includes(c))
      if (newClues.length > 0) {
        dispatch(discoverClues(newClues))
        setDiscoveredNow(newClues)
      }
      
      discovery.npcs.forEach(npcId => {
        if (!interviewedNPCs.includes(npcId)) {
          dispatch(interviewNPC(npcId))
        }
      })
      
      if (discovery.unlockedEntries) {
        discovery.unlockedEntries.forEach(unlockedId => {
          const existingEntry = entryPoints.find((e: EntryPoint) => e.id === unlockedId)
          if (!existingEntry) {
            const newEntry: EntryPoint = {
              id: unlockedId,
              name: unlockedId === 'surveillance' ? '查监控（视频）' : '数据分析',
              description: unlockedId === 'surveillance' ? '查看监控录像，获取时间线证据' : '分析数字证据',
              timeCost: 3,
              hint: '新解锁的调查入口'
            }
            dispatch(setEntryPoints([...entryPoints, newEntry]))
          }
        })
      }
      
      setInvestigationMessage(discovery.message || null)
      setIsInvestigating(false)
      showToast('调查完成', 'success')
      
      setTimeout(() => {
        setInvestigationMessage(null)
        setDiscoveredNow([])
      }, 3000)
    }, 2000)
  }
  
  const discoveredClueObjects = clues.filter((c: Clue) => discoveredClues.includes(c.id))
  
  const getClueTypeIcon = (type: string) => {
    switch (type) {
      case 'physical': return '🔍'
      case 'testimonial': return '💬'
      case 'digital': return '📱'
      case 'documentary': return '📄'
      default: return '📋'
    }
  }
  
  const handleGoToInference = () => {
    if (discoveredClues.length === 0) {
      showToast('请先收集一些线索', 'warning')
      return
    }
    const caseId = routeParams?.caseId || 'case_tutorial_001'
    ;(window as any).navigate(`/inference/${caseId}`)
  }
  
  const handleBack = () => {
    ;(window as any).navigate('/')
  }
  
  const progressPercent = Math.round((visitedEntryPoints.length / entryPoints.length) * 100)
  
  return (
    <div className="page-container">
      <div className="header">
        <div className="header-top">
          <div className="back-btn" onClick={handleBack}>
            <span>←</span>
          </div>
          <EnergyBar current={energy} max={20} showLabel={false} />
        </div>
        <span className="page-title">调查阶段</span>
        <span className="page-subtitle">选择调查入口，收集线索</span>
      </div>
      
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        <span className="progress-text">{visitedEntryPoints.length} / {entryPoints.length} 入口已调查</span>
      </div>
      
      <div className="content">
        <div className="section">
          <div className="section-header">
            <span className="section-title">调查入口</span>
            <span className="hint-badge">💡 不同入口可能发现不同线索</span>
          </div>
          
          <div className="entry-grid">
            {entryPoints.map((entry: EntryPoint) => {
              const isVisited = visitedEntryPoints.includes(entry.id)
              const isSelected = selectedEntry === entry.id && isInvestigating
              
              return (
                <div 
                  key={entry.id} 
                  className={`entry-item ${isVisited ? 'visited' : ''} ${isSelected ? 'investigating' : ''}`}
                  onClick={() => handleEntryClick(entry.id)}
                >
                  <div className="entry-icon-wrapper">
                    <span className="entry-icon">
                      {entry.id === 'investigation' ? '🔍' : entry.id === 'interrogation' ? '💬' : entry.id === 'surveillance' ? '📹' : '💻'}
                    </span>
                    {isVisited && (
                      <div className="check-mark">✓</div>
                    )}
                    {isSelected && (
                      <div className="loading-spinner"></div>
                    )}
                  </div>
                  <span className="entry-name">{entry.name}</span>
                  <span className="entry-desc">{entry.description}</span>
                  <div className="entry-footer">
                    <span className="entry-cost">⚡ {entry.timeCost}</span>
                    {entry.hint && !isVisited && (
                      <span className="entry-hint">💡 {entry.hint}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
          
          {investigationMessage && (
            <div className="investigation-message">
              <span className="message-icon">💬</span>
              <span className="message-text">{investigationMessage}</span>
            </div>
          )}
        </div>
        
        <div className="section">
          <div className="section-header">
            <span className="section-title">已发现线索</span>
            <span className="clue-count">{discoveredClues.length} / {clues.length}</span>
          </div>
          
          {discoveredClueObjects.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📋</span>
              <span className="empty-text">还没有发现线索，开始调查吧！</span>
            </div>
          ) : (
            <div className="clues-grid">
              {discoveredClueObjects.map((clue: Clue) => (
                <div 
                  key={clue.id} 
                  className={`clue-item-wrapper ${discoveredNow.includes(clue.id) ? 'new' : ''}`}
                >
                  <ClueCard 
                    clue={clue}
                    showRelation={true}
                  />
                  {clue.isPolluted && (
                    <div className="polluted-badge">⚠️ 线索可能被污染</div>
                  )}
                  {clue.anchorPoint && (
                    <div className="anchor-badge">📍 锚点线索</div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="section">
          <div className="section-header">
            <span className="section-title">已访问NPC</span>
            <span className="npc-count">{interviewedNPCs.length} 人</span>
          </div>
          {interviewedNPCs.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">👥</span>
              <span className="empty-text">还没有访问任何NPC</span>
            </div>
          ) : (
            <div className="npc-list">
              {interviewedNPCs.map((npcId: string) => (
                <div key={npcId} className="npc-item">
                  <span className="npc-icon">👤</span>
                  <span className="npc-name">{npcId.replace('npc_', '')}</span>
                  <span className="npc-status">已访问</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="section">
          <div className="section-header">
            <span className="section-title">调查提示</span>
          </div>
          <div className="tip-card">
            <span className="tip-icon">💡</span>
            <div className="tip-content">
              <span className="tip-title">非线性调查</span>
              <span className="tip-text">不同的调查顺序可能会影响发现的线索。有些线索只有在特定条件下才会出现。注意观察线索之间的联系。</span>
            </div>
          </div>
          <div className="tip-card">
            <span className="tip-icon">⚠️</span>
            <div className="tip-content">
              <span className="tip-title">线索污染</span>
              <span className="tip-text">部分线索可能受到规则影响而被污染，需要结合规则进行判断。锚点线索通常是可靠的。</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer">
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-label">已用时间</span>
            <span className="stat-value">{timeSpent} 能量</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">剩余能量</span>
            <span className="stat-value">{energy}</span>
          </div>
        </div>
        <button className="inference-btn" onClick={handleGoToInference}>
          进入推理板
        </button>
      </div>
      
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  )
}
