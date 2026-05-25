import type { Suspect } from '../../types'
import './index.scss'

interface SuspectCardProps {
  suspect: Suspect
  selected?: boolean
  onClick?: () => void
  showEvidence?: boolean
}

export default function SuspectCard({ suspect, selected, onClick, showEvidence = false }: SuspectCardProps) {
  return (
    <div className={`suspect-card ${selected ? 'selected' : ''}`} onClick={onClick}>
      <div className="suspect-avatar">
        <span className="avatar-text">{suspect.name.charAt(0)}</span>
        {suspect.isKiller && <div className="killer-badge">👑</div>}
      </div>
      <div className="suspect-info">
        <div className="suspect-header">
          <span className="suspect-name">{suspect.name}</span>
          <span className="suspect-role">{suspect.role}</span>
        </div>
        <span className="suspect-alibi">{suspect.alibi}</span>
        {showEvidence && suspect.evidence.length > 0 && (
          <span className="suspect-evidence">关联证据: {suspect.evidence.length} 条</span>
        )}
        {suspect.personality && (
          <span className="suspect-personality">性格: {suspect.personality}</span>
        )}
      </div>
    </div>
  )
}
