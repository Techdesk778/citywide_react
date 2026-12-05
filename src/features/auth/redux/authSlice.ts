import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { UserProfile } from '@/shared/types/user';
import { MOCK_USER } from '../data/mockUser';

interface AuthState {
  currentUser: UserProfile;
}

const initialState: AuthState = {
  currentUser: MOCK_USER,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setMockUser(state, action: PayloadAction<UserProfile>) {
      state.currentUser = action.payload;
    },
  },
});

export const { setMockUser } = authSlice.actions;
export default authSlice.reducer;
