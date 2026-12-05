import { configureStore } from '@reduxjs/toolkit';
import appReducer from './appSlice';
import authReducer from '@/features/auth/redux/authSlice';
import escrowReducer from '@/features/escrow/redux/escrowSlice';
import creditFlowReducer from '@/features/creditFlow/redux/creditFlowSlice';
import accountReducer from '@/features/account/redux/accountSlice';
import profileReducer from '@/features/profile/redux/profileSlice';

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
