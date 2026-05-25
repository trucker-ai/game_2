import { createSlice } from '@reduxjs/toolkit';
const initialState = {
    list: [],
    currentCase: null,
    loading: false,
    error: null
};
const caseSlice = createSlice({
    name: 'case',
    initialState,
    reducers: {
        setCaseList(state, action) {
            state.list = action.payload;
        },
        setCurrentCase(state, action) {
            state.currentCase = action.payload;
        },
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
        unlockCase(state, action) {
            const caseItem = state.list.find((c) => c.id === action.payload);
            if (caseItem) {
                caseItem.unlocked = true;
            }
        }
    }
});
export const { setCaseList, setCurrentCase, setLoading, setError, unlockCase } = caseSlice.actions;
export default caseSlice.reducer;
//# sourceMappingURL=case.js.map