import { configureStore } from '@reduxjs/toolkit';
import caseReducer from './slices/case';
import userReducer from './slices/user';
import investigationReducer from './slices/investigation';
import inferenceReducer from './slices/inference';
export const store = configureStore({
    reducer: {
        case: caseReducer,
        user: userReducer,
        investigation: investigationReducer,
        inference: inferenceReducer
    }
});
//# sourceMappingURL=index.js.map