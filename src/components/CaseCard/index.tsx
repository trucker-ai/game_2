import type { Case } from '../../types'
import './index.scss'

interface CaseCardProps {
  caseItem: Case
  onClick?: () => void
}

const difficultyLabels: Record<string, { label: string; color: string; bg: string }> = {
  tutorial: { label: '教学', color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.15)' },
  easy: { label: '初级', color: '#60A5FA', bg: 'rgba(96, 165, 250, 0.15)' },
  intermediate: { label: '中级', color: '#FB923C', bg: 'rgba(251, 146, 60, 0.15)' },
  advanced: { label: '高级', color: '#F87171', bg: 'rgba(248, 113, 113, 0.15)' }
}

export default function CaseCard({ caseItem, onClick }: CaseCardProps) {
  const difficulty = difficultyLabels[caseItem.difficulty]
  
  return (
    <div className={`case-card ${caseItem.unlocked ? '' : 'locked'}`} onClick={onClick}>
      {!caseItem.unlocked && (
        <div className="lock-overlay">
          <span className="lock-icon">🔒</span>
        </div>
      )}
      <div className="case-header">
        <div className="case-icon">
          <span>🔍</span>
        </div>
        <div className="case-badges">
          <span className="difficulty-badge" style={{ color: difficulty.color, background: difficulty.bg }}>
            {difficulty.label}
          </span>
          <span className="time-badge">⏱️ {caseItem.estimatedMinutes}分钟</span>
        </div>
      </div>
      <span className="case-name">{caseItem.name}</span>
      <span className="case-desc">{caseItem.description}</span>
      <div className="case-footer">
        <span className="case-rules">规则: {caseItem.rules.length}条</span>
      </div>
    </div>
  )
}
