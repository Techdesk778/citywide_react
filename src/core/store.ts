import { configureStore } from '@reduxjs/toolkit';
import appReducer from './appSlice';
import authReducer from '@/features/auth/redux/authSlice';
import escrowReducer from '@/features/escrow/redux/escrowSlice';
import creditFlowReducer from '@/features/creditFlow/redux/creditFlowSlice';
import accountReducer from '@/features/account/redux/accountSlice';
import profileReducer from '@/features/profile/redux/profileSlice';

// API INTEGRATION: keep these reducers for UI state, but hydrate server-owned
// account, escrow, card, credit, and profile data from typed API loaders.
// Example:
// export const loadProfile = createAsyncThunk('auth/loadProfile', async () =>
//   apiRequest<UserProfile>('/users/me'),
// );
// extraReducers: (builder) => builder.addCase(loadProfile.fulfilled, (state, action) => {
//   state.currentUser = action.payload;
// });
export const store = configureStore({
  reducer: {
    app: appReducer,
    auth: authReducer,
    escrow: escrowReducer,
    creditFlow: creditFlowReducer,
    account: accountReducer,
    profile: profileReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
