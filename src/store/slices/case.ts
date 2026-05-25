import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Case, CaseState } from '../types'

const initialState: CaseState = {
  list: [],
  currentCase: null,
  loading: false,
  error: null
}

const caseSlice = createSlice({
  name: 'case',
  initialState,
  reducers: {
    setCaseList(state, action: PayloadAction<Case[]>) {
      state.list = action.payload
    },
    setCurrentCase(state, action: PayloadAction<Case | null>) {
      state.currentCase = action.payload
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload
    },
    unlockCase(state, action: PayloadAction<string>) {
      const caseItem = state.list.find((c: Case) => c.id === action.payload)
      if (caseItem) {
        caseItem.unlocked = true
      }
    }
  }
})

export const { setCaseList, setCurrentCase, setLoading, setError, unlockCase } = caseSlice.actions

export default caseSlice.reducer
