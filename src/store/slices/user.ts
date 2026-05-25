import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { User, UserState } from '../types'

const initialState: UserState = {
  id: '',
  name: '侦探',
  level: 1,
  energy: 20,
  maxEnergy: 20,
  coins: 100,
  completedCases: [],
  achievements: []
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      Object.assign(state, action.payload)
    },
    updateEnergy(state, action: PayloadAction<number>) {
      state.energy = Math.max(0, Math.min(state.maxEnergy, action.payload))
    },
    addCoins(state, action: PayloadAction<number>) {
      state.coins += action.payload
    },
    spendCoins(state, action: PayloadAction<number>) {
      state.coins = Math.max(0, state.coins - action.payload)
    },
    addCompletedCase(state, action: PayloadAction<string>) {
      if (!state.completedCases.includes(action.payload)) {
        state.completedCases.push(action.payload)
      }
    },
    addAchievement(state, action: PayloadAction<string>) {
      if (!state.achievements.includes(action.payload)) {
        state.achievements.push(action.payload)
      }
    }
  }
})

export const { setUser, updateEnergy, addCoins, spendCoins, addCompletedCase, addAchievement } = userSlice.actions

export default userSlice.reducer
