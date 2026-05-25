import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Clue, EntryPoint, InvestigationState } from '../types'

const initialState: InvestigationState = {
  clues: [],
  discoveredClues: [],
  interviewedNPCs: [],
  entryPoints: [],
  visitedEntryPoints: [],
  timeSpent: 0
}

const investigationSlice = createSlice({
  name: 'investigation',
  initialState,
  reducers: {
    setClues(state, action: PayloadAction<Clue[]>) {
      state.clues = action.payload
    },
    discoverClue(state, action: PayloadAction<string>) {
      if (!state.discoveredClues.includes(action.payload)) {
        state.discoveredClues.push(action.payload)
      }
    },
    discoverClues(state, action: PayloadAction<string[]>) {
      action.payload.forEach(id => {
        if (!state.discoveredClues.includes(id)) {
          state.discoveredClues.push(id)
        }
      })
    },
    interviewNPC(state, action: PayloadAction<string>) {
      if (!state.interviewedNPCs.includes(action.payload)) {
        state.interviewedNPCs.push(action.payload)
      }
    },
    setEntryPoints(state, action: PayloadAction<EntryPoint[]>) {
      state.entryPoints = action.payload
    },
    visitEntryPoint(state, action: PayloadAction<string>) {
      if (!state.visitedEntryPoints.includes(action.payload)) {
        state.visitedEntryPoints.push(action.payload)
      }
    },
    updateTimeSpent(state, action: PayloadAction<number>) {
      state.timeSpent += action.payload
    },
    resetInvestigation() {
      return initialState
    }
  }
})

export const { setClues, discoverClue, discoverClues, interviewNPC, setEntryPoints, visitEntryPoint, updateTimeSpent, resetInvestigation } = investigationSlice.actions

export default investigationSlice.reducer
