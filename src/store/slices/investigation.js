import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    clues: [],
    discoveredClues: [],
    interviewedNPCs: [],
    entryPoints: [],
    visitedEntryPoints: [],
    timeSpent: 0
};
const investigationSlice = createSlice({
    name: 'investigation',
    initialState,
    reducers: {
        setClues(state, action) {
            state.clues = action.payload;
        },
        discoverClue(state, action) {
            if (!state.discoveredClues.includes(action.payload)) {
                state.discoveredClues.push(action.payload);
            }
        },
        discoverClues(state, action) {
            action.payload.forEach(id => {
                if (!state.discoveredClues.includes(id)) {
                    state.discoveredClues.push(id);
                }
            });
        },
        interviewNPC(state, action) {
            if (!state.interviewedNPCs.includes(action.payload)) {
                state.interviewedNPCs.push(action.payload);
            }
        },
        setEntryPoints(state, action) {
            state.entryPoints = action.payload;
        },
        visitEntryPoint(state, action) {
            if (!state.visitedEntryPoints.includes(action.payload)) {
                state.visitedEntryPoints.push(action.payload);
            }
        },
        updateTimeSpent(state, action) {
            state.timeSpent += action.payload;
        },
        resetInvestigation() {
            return initialState;
        }
    }
});
export const { setClues, discoverClue, discoverClues, interviewNPC, setEntryPoints, visitEntryPoint, updateTimeSpent, resetInvestigation } = investigationSlice.actions;
export default investigationSlice.reducer;
//# sourceMappingURL=investigation.js.map