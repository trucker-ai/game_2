import { get, post } from '../utils/request'
import type { Case, Clue, Suspect, EntryPoint, Rule } from '../types'

export interface CaseDetailResponse {
  code: number
  data: {
    case: Case
    evidence: Clue[]
    suspects: Suspect[]
    entryPoints: EntryPoint[]
    contradictions: string[]
  }
  message: string
}

export interface InvestigationResponse {
  code: number
  data: {
    clues: Clue[]
    npcs: string[]
    timeCost: number
    energyCost: number
  }
  message: string
}

export interface RuleValidationResponse {
  code: number
  data: {
    confidence: number
    feedback: string
    matchedRule?: Rule
  }
  message: string
}

export interface AccuseResponse {
  code: number
  data: {
    success: boolean
    message: string
    correctRule?: Rule
    correctKiller?: string
  }
  message: string
}

export async function getCaseList(): Promise<Case[]> {
  const response = await get<{ code: number; data: Case[]; message: string }>('/cases')
  return response.data
}

export async function getCaseDetail(id: string): Promise<CaseDetailResponse['data']> {
  const response = await get<CaseDetailResponse>(`/cases/${id}`)
  return response.data
}

export async function investigate(caseId: string, entryPoint: string): Promise<InvestigationResponse['data']> {
  const response = await post<InvestigationResponse>('/investigate', { caseId, entryPoint })
  return response.data
}

export async function validateRule(caseId: string, ruleText: string, clues: string[]): Promise<RuleValidationResponse['data']> {
  const response = await post<RuleValidationResponse>('/inference/rule', { caseId, ruleText, clues })
  return response.data
}

export async function accuse(caseId: string, suspectId: string, evidenceIds: string[], ruleId?: string): Promise<AccuseResponse['data']> {
  const response = await post<AccuseResponse>('/inference/accuse', { caseId, suspectId, evidenceIds, ruleId })
  return response.data
}
