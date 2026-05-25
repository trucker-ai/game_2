export interface Case {
  id: string
  name: string
  description: string
  difficulty: 'tutorial' | 'easy' | 'intermediate' | 'advanced'
  rules: string[]
  estimatedMinutes: number
  unlocked: boolean
  icon?: string
  scenario?: string
}

export interface Clue {
  id: string
  name: string
  type: 'physical' | 'testimonial' | 'digital' | 'documentary'
  description: string
  location: string
  relatedNPCIds: string[]
  isPolluted?: boolean
  pollutedRuleId?: string
  anchorPoint?: boolean
}

export interface Suspect {
  id: string
  name: string
  role: string
  alibi: string
  evidence: string[]
  isKiller?: boolean
  personality?: string
  relationship?: Record<string, string>
}

export interface EntryPoint {
  id: string
  name: string
  description: string
  timeCost: number
  hint?: string
}

export interface Rule {
  id: string
  name: string
  description: string
}

export interface RuleAttempt {
  content: string
  confidence: number
  timestamp: number
}

export interface User {
  id: string
  energy: number
  maxEnergy: number
  coins: number
  completedCases: string[]
  achievements: string[]
}

export interface CaseState {
  list: Case[]
  currentCase: Case | null
  loading: boolean
  error: string | null
}

export interface InvestigationState {
  clues: Clue[]
  discoveredClues: string[]
  interviewedNPCs: string[]
  entryPoints: EntryPoint[]
  visitedEntryPoints: string[]
  timeSpent: number
}

export interface InferenceState {
  rules: Rule[]
  ruleAttempts: RuleAttempt[]
  contradictions: string[]
  selectedSuspect: string | null
  evidenceChain: string[]
}

export interface UserState {
  id: string
  energy: number
  maxEnergy: number
  coins: number
  completedCases: string[]
  achievements: string[]
}
