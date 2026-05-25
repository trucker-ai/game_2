import { configureStore } from '@reduxjs/toolkit'
import caseReducer from './slices/case'
import userReducer from './slices/user'
import investigationReducer from './slices/investigation'
import inferenceReducer from './slices/inference'

export const store = configureStore({
  reducer: {
    case: caseReducer,
    user: userReducer,
    investigation: investigationReducer,
    inference: inferenceReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
