import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { addRuleAttempt, selectSuspect, addToEvidenceChain, removeFromEvidenceChain } from '../../store/slices/inference'
import { updateEnergy } from '../../store/slices/user'
import type { Clue, RuleAttempt, Suspect } from '../../store/types'
import EnergyBar from '../../components/EnergyBar'
import ClueCard from '../../components/ClueCard'
import SuspectCard from '../../components/SuspectCard'
import './index.scss'

const mockSuspects = [
  {
    id: 'npc_zhang',
    name: '张三',
    role: '保安',
    alibi: '我8点就下班了，怎么可能杀人？监控肯定有问题！',
    evidence: ['clue_002'],
    isKiller: false,
    personality: '暴躁、耿直',
    relationship: { npc_li: '同事', npc_wang: '朋友' } as { [key: string]: string }
  },
  {
    id: 'npc_li',
    name: '李四',
    role: '秘书',
    alibi: '我7点半就回家了，有门禁记录为证。',
    evidence: ['clue_003'],
    isKiller: false,
    personality: '冷静、细致',
    relationship: { npc_zhang: '同事', npc_wang: '前男女友' } as { [key: string]: string }
  },
  {
    id: 'npc_wang',
    name: '王五',
    role: '助理',
    alibi: '我7:30给老板送了咖啡就走了，他当时还好好的。',
    evidence: ['clue_004'],
    isKiller: true,
    personality: '温柔、体贴',
    relationship: { npc_zhang: '朋友', npc_li: '前男女友' } as { [key: string]: string }
  }
]

export default function Inference({ routeParams }: { routeParams?: Record<string, string> }) {
  const dispatch = useDispatch<AppDispatch>()
  const { discoveredClues, clues } = useSelector((state: RootState) => state.investigation)
  const { ruleAttempts, selectedSuspect, evidenceChain, contradictions } = useSelector((state: RootState) => state.inference)
  const { energy } = useSelector((state: RootState) => state.user)
  
  const [ruleInput, setRuleInput] = useState('')
  const [confidenceFeedback, setConfidenceFeedback] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  
  const showToast = (title: string) => {
    setToast(title)
    setTimeout(() => setToast(null), 2000)
  }
  
  const discoveredClueObjects = clues.filter((c: Clue) => discoveredClues.includes(c.id))
  
  const handleSubmitRule = () => {
    if (!ruleInput.trim()) {
      showToast('请输入规则假设')
      return
    }
    
    if (energy < 3) {
      showToast('能量不足')
      return
    }
    
    dispatch(updateEnergy(energy - 3))
    
    const mockConfidence = Math.floor(Math.random() * 30) + 50
    
    dispatch(addRuleAttempt({
      content: ruleInput,
      confidence: mockConfidence,
      timestamp: Date.now()
    }))
    
    setConfidenceFeedback(mockConfidence)
    setRuleInput('')
    
    showToast(`置信度: ${mockConfidence}%`)
  }
  
  const handleClueToggle = (clueId: string) => {
    if (evidenceChain.includes(clueId)) {
      dispatch(removeFromEvidenceChain(clueId))
    } else {
      dispatch(addToEvidenceChain(clueId))
    }
  }
  
  const handleGoToAccuse = () => {
    if (!selectedSuspect) {
      showToast('请先选择嫌疑人')
      return
    }
    
    if (evidenceChain.length === 0) {
      showToast('请选择证据')
      return
    }
    
    const caseId = routeParams?.caseId || 'case_tutorial_001'
    ;(window as any).navigate(`/accuse/${caseId}`)
  }
  
  const handleBack = () => {
    ;(window as any).navigate('/')
  }
  
  return (
    <div className="page-container">
      <div className="header">
        <div className="header-top">
          <div className="back-btn" onClick={handleBack}>
            <span>←</span>
          </div>
          <EnergyBar current={energy} max={20} showLabel={false} />
        </div>
        <span className="page-title">推理板</span>
        <span className="page-subtitle">分析线索，发现规则</span>
      </div>
      
      <div className="content">
        <div className="section">
          <span className="section-title">规则假设</span>
          <div className="rule-input-container">
            <input 
              className="rule-input"
              placeholder="输入你发现的规则..."
              value={ruleInput}
              onChange={(e) => setRuleInput(e.target.value)}
            />
            <button className="submit-rule-btn" onClick={handleSubmitRule}>
              验证 (消耗3能量)
            </button>
          </div>
          
          {confidenceFeedback !== null && (
            <div className="confidence-display">
              <span className="confidence-label">置信度</span>
              <div className="confidence-bar">
                <div 
                  className="confidence-fill" 
                  style={{ width: `${confidenceFeedback}%` }}
                />
              </div>
              <span className="confidence-value">{confidenceFeedback}%</span>
            </div>
          )}
          
          {ruleAttempts.length > 0 && (
            <div className="rule-history">
              <span className="history-title">历史假设</span>
              <div className="history-list">
                {ruleAttempts.slice(-3).reverse().map((attempt: RuleAttempt, index: number) => (
                  <div key={index} className="history-item">
                    <span className="history-content">{attempt.content}</span>
                    <span className={`history-confidence ${attempt.confidence >= 70 ? 'high' : 'medium'}`}>
                      {attempt.confidence}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="section">
          <div className="section-header">
            <span className="section-title">线索</span>
            <span className="evidence-count">已选 {evidenceChain.length} 条</span>
          </div>
          <div className="clues-grid">
            {discoveredClueObjects.map((clue: Clue) => (
              <ClueCard 
                key={clue.id} 
                clue={clue}
                selected={evidenceChain.includes(clue.id)}
                onClick={() => handleClueToggle(clue.id)}
              />
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">矛盾点</span>
          <div className="contradictions-list">
            {contradictions.map((contradiction: string, index: number) => (
              <div key={index} className="contradiction-item">
                <span className="contradiction-num">{index + 1}</span>
                <span className="contradiction-text">{contradiction}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">选择嫌疑人</span>
          <div className="suspects-list">
            {mockSuspects.map(suspect => (
              <SuspectCard 
                key={suspect.id} 
                suspect={suspect}
                selected={selectedSuspect === suspect.id}
                onClick={() => dispatch(selectSuspect(selectedSuspect === suspect.id ? null : suspect.id))}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="footer">
        <button className="accuse-btn" onClick={handleGoToAccuse}>
          指认凶手
        </button>
      </div>
      
      {toast && (
        <div className="toast">
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}
