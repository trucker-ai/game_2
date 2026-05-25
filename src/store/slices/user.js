import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    id: '',
    name: '侦探',
    level: 1,
    energy: 20,
    maxEnergy: 20,
    coins: 100,
    completedCases: [],
    achievements: []
};
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(state, action) {
            Object.assign(state, action.payload);
        },
        updateEnergy(state, action) {
            state.energy = Math.max(0, Math.min(state.maxEnergy, action.payload));
        },
        addCoins(state, action) {
            state.coins += action.payload;
        },
        spendCoins(state, action) {
            state.coins = Math.max(0, state.coins - action.payload);
        },
        addCompletedCase(state, action) {
            if (!state.completedCases.includes(action.payload)) {
                state.completedCases.push(action.payload);
            }
        },
        addAchievement(state, action) {
            if (!state.achievements.includes(action.payload)) {
                state.achievements.push(action.payload);
            }
        }
    }
});
export const { setUser, updateEnergy, addCoins, spendCoins, addCompletedCase, addAchievement } = userSlice.actions;
export default userSlice.reducer;
//# sourceMappingURL=user.js.map