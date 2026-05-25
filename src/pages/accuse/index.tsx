import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { updateEnergy, addCompletedCase, addCoins } from '../../store/slices/user'
import type { Clue, Suspect } from '../../store/types'
import EnergyBar from '../../components/EnergyBar'
import './index.scss'

const mockSuspects: Suspect[] = [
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
]

export default function Accuse({ routeParams }: { routeParams?: Record<string, string> }) {
  const dispatch = useDispatch<AppDispatch>()
  const { selectedSuspect, evidenceChain } = useSelector((state: RootState) => state.inference)
  const { clues, discoveredClues } = useSelector((state: RootState) => state.investigation)
  const { energy, completedCases, coins } = useSelector((state: RootState) => state.user)
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<'success' | 'fail' | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [failureReason, setFailureReason] = useState<string | null>(null)
  
  const selectedClues = clues.filter((c: Clue) => evidenceChain.includes(c.id))
  
  const suspectNames: Record<string, string> = {
    'npc_zhang': '张三',
    'npc_li': '李四',
    'npc_wang': '王五'
  }
  
  const handleSubmitAccuse = () => {
    if (!selectedSuspect) return
    
    setIsSubmitting(true)
    
    setTimeout(() => {
      dispatch(updateEnergy(energy - 10))
      
      const isCorrect = selectedSuspect === 'npc_wang'
      setResult(isCorrect ? 'success' : 'fail')
      setShowResult(true)
      setIsSubmitting(false)
      
      if (isCorrect) {
        dispatch(addCompletedCase('case_tutorial_001'))
        dispatch(addCoins(50))
      } else {
        const killer = mockSuspects.find(s => s.isKiller)
        const reasons: string[] = []
        
        if (!discoveredClues.includes('clue_004')) {
          reasons.push('未发现关键证据：王五的咖啡杯')
        }
        if (!discoveredClues.includes('clue_003')) {
          reasons.push('未发现关键证据：电梯监控异常')
        }
        if (selectedSuspect === 'npc_zhang' && discoveredClues.includes('clue_002')) {
          reasons.push('张三的门禁记录显示他确实8点下班')
        }
        if (selectedSuspect === 'npc_li' && discoveredClues.includes('clue_003')) {
          reasons.push('李四的不在场证明有门禁记录支持')
        }
        
        setFailureReason(reasons.length > 0 ? reasons.join('；') : '你的推理存在关键漏洞')
      }
    }, 2000)
  }
  
  const handleGoToReview = () => {
    const caseId = routeParams?.caseId || 'case_tutorial_001'
    ;(window as any).navigate(`/review/${caseId}?result=${result}`)
  }
  
  const handleRetry = () => {
    ;(window as any).navigate('/')
  }
  
  const handleBack = () => {
    ;(window as any).navigate('/')
  }
  
  const handleContinue = () => {
    ;(window as any).navigate('/')
  }
  
  if (showResult) {
    return (
      <div className="page-container result-page">
        <div className="result-content">
          <div className={`result-icon ${result === 'success' ? 'success' : 'fail'}`}>
            <span>{result === 'success' ? '🎉' : '😢'}</span>
          </div>
          <span className="result-title">
            {result === 'success' ? '指认成功！' : '指认失败'}
          </span>
          <span className="result-desc">
            {result === 'success' 
              ? '恭喜你破解了AI的规则，找到了真凶！' 
              : '你的推理存在关键漏洞，案件仍未结案。'}
          </span>
          
          {result === 'success' && (
            <div className="success-bonus">
              <span className="bonus-icon">💰</span>
              <span className="bonus-text">获得 50 金币奖励</span>
            </div>
          )}
          
          {result === 'fail' && failureReason && (
            <div className="failure-analysis">
              <span className="analysis-title">失败分析</span>
              <span className="analysis-text">{failureReason}</span>
            </div>
          )}
          
          <div className="result-details">
            <div className="detail-item">
              <span className="detail-label">指认对象</span>
              <span className="detail-value">{selectedSuspect ? suspectNames[selectedSuspect] || selectedSuspect : '未选择'}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">使用证据</span>
              <span className="detail-value">{evidenceChain.length} 条</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">剩余能量</span>
              <span className="detail-value">{Math.max(0, energy - 10)}</span>
            </div>
          </div>
          
          <button className="review-btn" onClick={handleGoToReview}>
            {result === 'success' ? '查看结案报告' : '查看复盘分析'}
          </button>
          
          {result === 'fail' ? (
            <button className="retry-btn" onClick={handleRetry}>
              重新调查
            </button>
          ) : (
            <button className="continue-btn" onClick={handleContinue}>
              返回首页
            </button>
          )}
        </div>
      </div>
    )
  }
  
  const canSubmit = selectedSuspect && evidenceChain.length > 0 && energy >= 10 && !isSubmitting
  
  return (
    <div className="page-container">
      <div className="header">
        <div className="header-top">
          <div className="back-btn" onClick={handleBack}>
            <span>←</span>
          </div>
          <EnergyBar current={energy} max={20} showLabel={false} />
        </div>
        <span className="page-title">指认凶手</span>
        <span className="page-subtitle">确认你的推理，提交指控</span>
      </div>
      
      <div className="content">
        <div className={`warning-box ${energy < 10 ? 'warning' : ''}`}>
          <span className="warning-icon">⚠️</span>
          <span className="warning-text">
            {energy < 10 ? '能量不足！需要10点能量提交指控' : '提交指控将消耗10点能量，请谨慎操作'}
          </span>
        </div>
        
        <div className="section">
          <span className="section-title">指认对象</span>
          <div className="accused-suspect">
            <div className="accused-avatar">
              <span className="avatar-text">
                {selectedSuspect ? suspectNames[selectedSuspect]?.charAt(0) : '?'}
              </span>
            </div>
            <div className="accused-info">
              <span className="accused-name">
                {selectedSuspect ? suspectNames[selectedSuspect] : '未选择'}
              </span>
              <span className="accused-role">嫌疑人</span>
            </div>
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">证据链</span>
          <span className="evidence-count">已选择 {evidenceChain.length} / {discoveredClues.length} 条发现的线索</span>
          {selectedClues.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📋</span>
              <span className="empty-text">没有选择证据</span>
            </div>
          ) : (
            <div className="evidence-list">
              {selectedClues.map((clue: Clue, index: number) => (
                <div key={clue.id} className="evidence-item">
                  <span className="evidence-num">{index + 1}</span>
                  <div className="evidence-info">
                    <span className="evidence-name">{clue.name}</span>
                    <span className="evidence-location">{clue.location}</span>
                  </div>
                  {clue.isPolluted && (
                    <span className="evidence-polluted">⚠️</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="section">
          <span className="section-title">推理摘要</span>
          <div className="summary-box">
            <span className="summary-text">
              根据收集到的证据，我认为 {selectedSuspect ? suspectNames[selectedSuspect] || '嫌疑人' : '嫌疑人'} 就是凶手。
              关键证据包括：{selectedClues.map((c: Clue) => c.name).join('、') || '（未选择证据）'}。
              综合分析后，我确认指控成立。
            </span>
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">案件进度</span>
          <div className="progress-info">
            <div className="progress-item">
              <span className="progress-label">已发现线索</span>
              <span className="progress-value">{discoveredClues.length} / {clues.length}</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">当前金币</span>
              <span className="progress-value">💰 {coins}</span>
            </div>
            <div className="progress-item">
              <span className="progress-label">已完成案件</span>
              <span className="progress-value">{completedCases.length}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer">
        <button 
          className={`submit-btn ${!canSubmit ? 'disabled' : ''}`} 
          onClick={handleSubmitAccuse}
          disabled={!canSubmit}
        >
          {isSubmitting ? '提交中...' : `提交指控 (-10⚡)`}
        </button>
      </div>
    </div>
  )
}
