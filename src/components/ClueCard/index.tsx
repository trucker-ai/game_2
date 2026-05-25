import type { Clue } from '../../types'
import './index.scss'

interface ClueCardProps {
  clue: Clue
  selected?: boolean
  onClick?: () => void
  showRelation?: boolean
}

const typeIcons: Record<string, string> = {
  physical: '🔍',
  testimonial: '💬',
  digital: '📱',
  documentary: '📄'
}

const typeLabels: Record<string, string> = {
  physical: '物证',
  testimonial: '证词',
  digital: '数字',
  documentary: '文件'
}

export default function ClueCard({ clue, selected, onClick, showRelation = false }: ClueCardProps) {
  return (
    <div className={`clue-card ${selected ? 'selected' : ''}`} onClick={onClick}>
      <div className="clue-header">
        <div className="clue-icon">{typeIcons[clue.type]}</div>
        <div className="clue-type">{typeLabels[clue.type]}</div>
        {clue.isPolluted && <div className="polluted-badge">污染</div>}
      </div>
      <span className="clue-name">{clue.name}</span>
      <span className="clue-desc">{clue.description}</span>
      <div className="clue-footer">
        <span className="clue-location">📍 {clue.location}</span>
        {showRelation && clue.relatedNPCIds.length > 0 && (
          <span className="clue-relations">关联 {clue.relatedNPCIds.length} 人</span>
        )}
      </div>
    </div>
  )
}
