export interface Case {
  id: string
  name: string
  description: string
  difficulty: 'tutorial' | 'easy' | 'intermediate' | 'advanced'
  rules: string[]
  estimatedMinutes: number
  unlocked: boolean
  scenario?: string
}

export interface CaseState {
  list: Case[]
  currentCase: Case | null
  loading: boolean
  error: string | null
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

export interface EntryPoint {
  id: string
  name: string
  description: string
  timeCost: number
  hint?: string
}

export interface InvestigationState {
  entryPoints: EntryPoint[]
  visitedEntryPoints: string[]
  discoveredClues: string[]
  interviewedNPCs: string[]
  clues: Clue[]
  timeSpent: number
}

export interface Rule {
  id: string
  name: string
  description: string
  category: string
}

export interface RuleAttempt {
  content: string
  confidence: number
  timestamp: number
}

export interface InferenceState {
  rules: Rule[]
  ruleAttempts: RuleAttempt[]
  selectedSuspect: string | null
  evidenceChain: string[]
  contradictions: string[]
}

export interface Suspect {
  id: string
  name: string
  role: string
  alibi: string
  evidence: string[]
  isKiller: boolean
  personality?: string
  relationship?: { [key: string]: string }
}

export interface User {
  id: string
  name: string
  level: number
  coins: number
  energy: number
  maxEnergy: number
  completedCases: string[]
  achievements: string[]
}

export interface UserState {
  id: string
  name: string
  level: number
  coins: number
  energy: number
  maxEnergy: number
  completedCases: string[]
  achievements: string[]
}
