import './index.scss'

interface EnergyBarProps {
  current: number
  max: number
  onBuy?: () => void
  showLabel?: boolean
}

export default function EnergyBar({ current, max, onBuy, showLabel = true }: EnergyBarProps) {
  const percentage = (current / max) * 100
  
  return (
    <div className="energy-bar">
      {showLabel && <span className="energy-label">能量</span>}
      <div className="energy-hearts">
        {Array.from({ length: max }).map((_, index) => (
          <span 
            key={index} 
            className={`heart ${index < current ? 'active' : ''}`}
          >
            ♥
          </span>
        ))}
      </div>
      {showLabel && (
        <span className="energy-count">
          {current}/{max}
        </span>
      )}
      {onBuy && current < max && (
        <div className="buy-btn" onClick={onBuy}>
          <span>充值</span>
        </div>
      )}
    </div>
  )
}
