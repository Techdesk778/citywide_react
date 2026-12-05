import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// API INTEGRATION:
// Preferences should be hydrated from GET /users/me/preferences.
// Each toggle should call PATCH /users/me/preferences/{key}, then dispatch
// setProfilePreferences(serverPayload) only after the server response.
import type { ProfilePreferenceKey } from '../data/profileData';

type ProfilePreferences = Record<ProfilePreferenceKey, boolean>;

interface ProfileState {
  preferences: ProfilePreferences;
}

const initialState: ProfileState = {
  preferences: {
    biometricLogin: true,
    loginAlerts: true,
    transactionAlerts: true,
    paymentReminders: true,
    productUpdates: false,
  },
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfilePreference(
      state,
      action: PayloadAction<{ key: ProfilePreferenceKey; enabled: boolean }>,
    ) {
      state.preferences[action.payload.key] = action.payload.enabled;
    },
  },
});

export const { setProfilePreference } = profileSlice.actions;
export default profileSlice.reducer;
