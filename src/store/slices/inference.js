import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    rules: [],
    ruleAttempts: [],
    contradictions: [],
    selectedSuspect: null,
    evidenceChain: []
};
const inferenceSlice = createSlice({
    name: 'inference',
    initialState,
    reducers: {
        setRules(state, action) {
            state.rules = action.payload;
        },
        addRuleAttempt(state, action) {
            state.ruleAttempts.push(action.payload);
        },
        setContradictions(state, action) {
            state.contradictions = action.payload;
        },
        addContradiction(state, action) {
            if (!state.contradictions.includes(action.payload)) {
                state.contradictions.push(action.payload);
            }
        },
        selectSuspect(state, action) {
            state.selectedSuspect = action.payload;
        },
        addToEvidenceChain(state, action) {
            if (!state.evidenceChain.includes(action.payload)) {
                state.evidenceChain.push(action.payload);
            }
        },
        removeFromEvidenceChain(state, action) {
            state.evidenceChain = state.evidenceChain.filter((id) => id !== action.payload);
        },
        clearEvidenceChain(state) {
            state.evidenceChain = [];
        },
        resetInference() {
            return initialState;
        }
    }
});
export const { setRules, addRuleAttempt, setContradictions, addContradiction, selectSuspect, addToEvidenceChain, removeFromEvidenceChain, clearEvidenceChain, resetInference } = inferenceSlice.actions;
export default inferenceSlice.reducer;
//# sourceMappingURL=inference.js.map