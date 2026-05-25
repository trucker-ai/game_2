import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store'
import type { Clue } from '../../store/types'
import './index.scss'

export default function Review({ routeParams }: { routeParams?: Record<string, string> }) {
  const [result, setResult] = useState<'success' | 'fail'>('success')
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [showRuleReveal, setShowRuleReveal] = useState(false)
  
  const { discoveredClues, clues } = useSelector((state: RootState) => state.investigation)
  const { evidenceChain } = useSelector((state: RootState) => state.inference)
  const { completedCases, coins } = useSelector((state: RootState) => state.user)
  
  const discoveredClueObjects = clues.filter((c: Clue) => discoveredClues.includes(c.id))
  const selectedClueObjects = clues.filter((c: Clue) => evidenceChain.includes(c.id))
  
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get('result') === 'fail') {
      setResult('fail')
    }
  }, [])
  
  const handleShare = () => {
    setIsShareModalOpen(true)
  }
  
  const handleBackToHome = () => {
    ;(window as any).navigate('/')
  }
  
  const handleRevealRule = () => {
    setShowRuleReveal(true)
  }
  
  const keyEvidence = ['clue_003', 'clue_004']
  const missingEvidence = keyEvidence.filter(id => !discoveredClues.includes(id))
  
  return (
    <div className="page-container">
      <div className={`header ${result === 'success' ? 'success' : 'fail'}`}>
        <span className="header-icon">{result === 'success' ? '🏆' : '📊'}</span>
        <span className="header-title">
          {result === 'success' ? '结案报告' : '复盘分析'}
        </span>
        <span className="header-subtitle">
          {result === 'success' ? '恭喜你成功破解案件！' : '分析失败原因，下次一定能成功！'}
        </span>
      </div>
      
      <div className="content">
        <div className="section">
          <div className="section-header">
            <span className="section-title">案件名称</span>
            <span className="case-difficulty">教学关卡</span>
          </div>
          <span className="case-name">逻辑异变</span>
          <span className="case-desc">AI系统产生的逻辑病毒导致时间规则被扭曲，需要在混乱的时间线中找出真相</span>
        </div>
        
        <div className="section">
          <div className="section-header">
            <span className="section-title">核心规则</span>
            {!showRuleReveal && result === 'fail' && (
              <button className="reveal-btn" onClick={handleRevealRule}>
                🔓 揭示规则
              </button>
            )}
          </div>
          
          {showRuleReveal || result === 'success' ? (
            <div className="rule-card">
              <div className="rule-icon-wrapper">
                <span className="rule-icon">⏰</span>
                <div className="rule-glow"></div>
              </div>
              <div className="rule-info">
                <span className="rule-name">时间折叠规则</span>
                <span className="rule-desc">案发时间线索全部反向，需要倒过来理解时间证据。所有时间相关的证据，其真实时间与表面时间相反。</span>
              </div>
              <div className="rule-hint">
                <span className="hint-icon">💡</span>
                <span className="hint-text">示例："8:30进入" 实际意味着 "8:30离开"</span>
              </div>
            </div>
          ) : (
            <div className="locked-rule">
              <span className="locked-icon">🔒</span>
              <span className="locked-text">点击揭示按钮查看案件核心规则</span>
            </div>
          )}
        </div>
        
        {result === 'success' ? (
          <div className="section">
            <span className="section-title">真凶</span>
            <div className="killer-card">
              <div className="killer-avatar">
                <span className="avatar-text">王</span>
                <div className="killer-badge">👑</div>
              </div>
              <div className="killer-info">
                <span className="killer-name">王五</span>
                <span className="killer-role">助理</span>
                <span className="killer-motive">因被老板发现挪用公款，故痛下杀手。利用时间折叠规则制造不在场证明。</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="section">
            <span className="section-title">失败原因分析</span>
            <div className="fail-analysis">
              <div className="analysis-section">
                <span className="analysis-title">🔍 证据收集</span>
                <div className="evidence-status">
                  <div className="evidence-summary">
                    <span className="summary-text">已发现线索</span>
                    <span className="summary-value">{discoveredClues.length} / {clues.length}</span>
                  </div>
                  {missingEvidence.length > 0 && (
                    <div className="missing-evidence">
                      <span className="missing-title">缺失关键证据：</span>
                      <div className="missing-list">
                        {missingEvidence.map(id => {
                          const clue = clues.find(c => c.id === id)
                          return clue ? (
                            <span key={id} className="missing-item">• {clue.name}</span>
                          ) : null
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="analysis-section">
                <span className="analysis-title">💡 规则理解</span>
                <div className="rule-status">
                  <div className="status-badge fail">未识别规则</div>
                  <span className="status-text">未能正确识别时间折叠规则是导致失败的主要原因</span>
                </div>
              </div>
              
              <div className="analysis-section">
                <span className="analysis-title">🎯 推理逻辑</span>
                <div className="logic-status">
                  <span className="logic-text">你的推理存在以下漏洞：</span>
                  <ul className="logic-list">
                    <li>未考虑时间证据的反向解读</li>
                    <li>嫌疑人的不在场证明需要结合时间规则重新判断</li>
                    <li>关键证据之间的时间矛盾未被发现</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="section">
          <span className="section-title">推理要点</span>
          <div className="key-points">
            <div className="point-item">
              <span className="point-num">1</span>
              <div className="point-content">
                <span className="point-title">监控异常</span>
                <span className="point-text">监控显示张三8:30进入办公室，但他声称8点下班——这是时间折叠的第一个信号</span>
              </div>
            </div>
            <div className="point-item">
              <span className="point-num">2</span>
              <div className="point-content">
                <span className="point-title">门禁记录</span>
                <span className="point-text">门禁记录显示李四7:00离开、7:30进入——时间顺序被颠倒了</span>
              </div>
            </div>
            <div className="point-item">
              <span className="point-num">3</span>
              <div className="point-content">
                <span className="point-title">关键突破</span>
                <span className="point-text">王五说7:30送咖啡，结合时间折叠规则，实际是9:30，与死亡时间吻合</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">证据链分析</span>
          <div className="evidence-analysis">
            <div className="analysis-header">
              <span className="analysis-label">发现的线索</span>
              <span className="analysis-count">{discoveredClueObjects.length} 条</span>
            </div>
            <div className="evidence-list">
              {discoveredClueObjects.map((clue: Clue) => (
                <div key={clue.id} className={`evidence-item ${evidenceChain.includes(clue.id) ? 'used' : ''}`}>
                  <span className="evidence-icon">
                    {clue.type === 'physical' ? '🔍' : clue.type === 'digital' ? '📱' : '📄'}
                  </span>
                  <div className="evidence-info">
                    <span className="evidence-name">{clue.name}</span>
                    <span className="evidence-desc">{clue.description}</span>
                  </div>
                  {evidenceChain.includes(clue.id) && (
                    <span className="evidence-used">✓ 已使用</span>
                  )}
                  {clue.anchorPoint && (
                    <span className="evidence-anchor">📍</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="section">
          <span className="section-title">游戏统计</span>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-icon">⏱️</span>
              <span className="stat-value">12</span>
              <span className="stat-label">耗时(分钟)</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">🔍</span>
              <span className="stat-value">{discoveredClues.length}</span>
              <span className="stat-label">发现线索</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">👥</span>
              <span className="stat-value">3</span>
              <span className="stat-label">访问NPC</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💡</span>
              <span className="stat-value">{evidenceChain.length}</span>
              <span className="stat-label">证据链</span>
            </div>
          </div>
        </div>
        
        {result === 'success' && (
          <div className="section">
            <span className="section-title">成就解锁</span>
            <div className="achievements">
              <div className="achievement-item">
                <span className="achievement-icon">🎯</span>
                <div className="achievement-info">
                  <span className="achievement-name">初次破案</span>
                  <span className="achievement-desc">完成第一个案件</span>
                </div>
              </div>
              <div className="achievement-item">
                <span className="achievement-icon">⏱️</span>
                <div className="achievement-info">
                  <span className="achievement-name">时间大师</span>
                  <span className="achievement-desc">破解时间折叠规则</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div className="section tips-section">
          <span className="section-title">💡 小贴士</span>
          <div className="tips">
            <div className="tip-item">
              <span className="tip-icon">🔍</span>
              <span className="tip-text">注意收集所有类型的证据，它们可能揭示不同层面的真相</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">⚠️</span>
              <span className="tip-text">带有警告标记的线索可能被规则污染，需要谨慎判断</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">📍</span>
              <span className="tip-text">锚点线索是可靠的，可以作为推理的基础</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer">
        {result === 'success' && (
          <>
            <div className="reward-info">
              <span className="reward-icon">💰</span>
              <span className="reward-text">获得奖励：50 金币</span>
              <span className="reward-total">当前：{coins} 金币</span>
            </div>
            <button className="share-btn" onClick={handleShare}>
              分享成绩
            </button>
          </>
        )}
        <button className="home-btn" onClick={handleBackToHome}>
          {result === 'success' ? '继续探索' : '重新挑战'}
        </button>
      </div>
      
      {isShareModalOpen && (
        <div className="share-modal" onClick={() => setIsShareModalOpen(false)}>
          <div className="share-content" onClick={e => e.stopPropagation()}>
            <span className="share-title">分享到</span>
            <div className="share-options">
              <div className="share-option">
                <span className="share-icon">💬</span>
                <span className="share-text">微信好友</span>
              </div>
              <div className="share-option">
                <span className="share-icon">📢</span>
                <span className="share-text">朋友圈</span>
              </div>
            </div>
            <button className="cancel-btn" onClick={() => setIsShareModalOpen(false)}>
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
