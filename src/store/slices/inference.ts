import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Rule, RuleAttempt, InferenceState } from '../types'

const initialState: InferenceState = {
  rules: [],
  ruleAttempts: [],
  contradictions: [],
  selectedSuspect: null,
  evidenceChain: []
}

const inferenceSlice = createSlice({
  name: 'inference',
  initialState,
  reducers: {
    setRules(state, action: PayloadAction<Rule[]>) {
      state.rules = action.payload
    },
    addRuleAttempt(state, action: PayloadAction<RuleAttempt>) {
      state.ruleAttempts.push(action.payload)
    },
    setContradictions(state, action: PayloadAction<string[]>) {
      state.contradictions = action.payload
    },
    addContradiction(state, action: PayloadAction<string>) {
      if (!state.contradictions.includes(action.payload)) {
        state.contradictions.push(action.payload)
      }
    },
    selectSuspect(state, action: PayloadAction<string | null>) {
      state.selectedSuspect = action.payload
    },
    addToEvidenceChain(state, action: PayloadAction<string>) {
      if (!state.evidenceChain.includes(action.payload)) {
        state.evidenceChain.push(action.payload)
      }
    },
    removeFromEvidenceChain(state, action: PayloadAction<string>) {
      state.evidenceChain = state.evidenceChain.filter((id: string) => id !== action.payload)
    },
    clearEvidenceChain(state) {
      state.evidenceChain = []
    },
    resetInference() {
      return initialState
    }
  }
})

export const { setRules, addRuleAttempt, setContradictions, addContradiction, selectSuspect, addToEvidenceChain, removeFromEvidenceChain, clearEvidenceChain, resetInference } = inferenceSlice.actions

export default inferenceSlice.reducer
