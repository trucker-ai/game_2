import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { AppDispatch, RootState } from '../../store'
import { setCaseList, setLoading } from '../../store/slices/case'
import type { Case } from '../../store/types'
import CaseCard from '../../components/CaseCard'
import EnergyBar from '../../components/EnergyBar'
import './index.scss'

const mockCases = [
  {
    id: 'case_tutorial_001',
    name: '逻辑异变',
    description: 'AI修改了时间规则，一切都变得颠倒了...',
    difficulty: 'tutorial' as const,
    rules: ['rule_time_fold'],
    estimatedMinutes: 10,
    unlocked: true
  },
  {
    id: 'case_normal_001',
    name: '镜像迷局',
    description: '嫌疑人的证词似乎在重复你的话...',
    difficulty: 'intermediate' as const,
    rules: ['rule_mirror_testimony'],
    estimatedMinutes: 15,
    unlocked: true
  },
  {
    id: 'case_normal_002',
    name: '身份错位',
    description: '受害者与嫌疑人的证据被互换了...',
    difficulty: 'intermediate' as const,
    rules: ['rule_identity_swap'],
    estimatedMinutes: 18,
    unlocked: true
  },
  {
    id: 'case_normal_003',
    name: '沉默的真相',
    description: '嫌疑人总是欲言又止，真相藏在沉默之后...',
    difficulty: 'intermediate' as const,
    rules: ['rule_silence_law'],
    estimatedMinutes: 16,
    unlocked: true
  },
  {
    id: 'case_normal_004',
    name: '因果迷途',
    description: '动机和结果似乎被颠倒了...',
    difficulty: 'intermediate' as const,
    rules: ['rule_reverse_causality'],
    estimatedMinutes: 18,
    unlocked: false
  },
  {
    id: 'case_normal_005',
    name: '幽灵证据',
    description: '只有凶手能看到的证据...',
    difficulty: 'advanced' as const,
    rules: ['rule_evidence_ghost'],
    estimatedMinutes: 20,
    unlocked: false
  },
  {
    id: 'case_normal_006',
    name: '镜面世界',
    description: '一切都是相反的...',
    difficulty: 'advanced' as const,
    rules: ['rule_logic_mirror'],
    estimatedMinutes: 22,
    unlocked: false
  },
  {
    id: 'case_normal_007',
    name: '金钱陷阱',
    description: '金钱线索指向错误的人...',
    difficulty: 'easy' as const,
    rules: ['rule_money_reverse'],
    estimatedMinutes: 14,
    unlocked: false
  },
  {
    id: 'case_normal_008',
    name: '双重污染',
    description: '两条规则同时生效，真相更加扑朔迷离...',
    difficulty: 'advanced' as const,
    rules: ['rule_time_fold', 'rule_identity_swap'],
    estimatedMinutes: 25,
    unlocked: false
  }
]

export default function Index() {
  const dispatch = useDispatch<AppDispatch>()
  const { list: cases, loading } = useSelector((state: RootState) => state.case)
  const { energy, maxEnergy } = useSelector((state: RootState) => state.user)
  
  useEffect(() => {
    dispatch(setLoading(true))
    setTimeout(() => {
      dispatch(setCaseList(mockCases))
      dispatch(setLoading(false))
    }, 500)
  }, [dispatch])
  
  const handleCaseClick = (caseId: string) => {
    ;(window as any).navigate(`/case/${caseId}`)
  }

  const handleNavigate = (url: string) => {
    ;(window as any).navigate(url)
  }
  
  return (
    <div className="page-container">
      <div className="header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo">🦠</span>
            <div className="title-section">
              <span className="title">逻辑病毒</span>
              <span className="subtitle">AI推理游戏</span>
            </div>
          </div>
          <EnergyBar current={energy} max={maxEnergy} onBuy={() => handleNavigate('/shop')} />
        </div>
      </div>
      
      <div className="tab-bar">
        <div className="tab-item active" onClick={() => handleNavigate('/')}>
          <span>📋</span>
          <span>案件</span>
        </div>
        <div className="tab-item" onClick={() => handleNavigate('/shop')}>
          <span>🛒</span>
          <span>商城</span>
        </div>
        <div className="tab-item" onClick={() => handleNavigate('/profile')}>
          <span>👤</span>
          <span>我的</span>
        </div>
      </div>
      
      <div className="case-list">
        <div className="section-header">
          <span className="section-title">案件列表</span>
          <span className="section-subtitle">破解AI扭曲的规则，找出真相</span>
        </div>
        
        {loading ? (
          <div className="loading">
            <span className="loading-text">加载中...</span>
          </div>
        ) : (
          <div className="case-grid">
            {cases.map((caseItem: Case) => (
              <CaseCard 
                key={caseItem.id} 
                caseItem={caseItem} 
                onClick={() => handleCaseClick(caseItem.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
