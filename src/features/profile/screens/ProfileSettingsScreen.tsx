import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { ProfilePage } from '../components/ProfilePage';
import { ProfileSettingRow } from '../components/ProfileSettingRow';
import { PROFILE_PREFERENCE_OPTIONS } from '../data/profileData';
import { setProfilePreference } from '../redux/profileSlice';
import { styles } from '../styles/Profile.styles';

export const ProfileSettingsScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // On change call PATCH /users/me/security-preferences or /notifications/preferences.
  // Example:
  // await apiRequest('/users/me/preferences', {
  //   method: 'PATCH',
  //   body: { key: option.key, enabled },
  //   idempotencyKey: crypto.randomUUID(),
  // });
  // Reconcile Redux and UI from the server response, then router.back().
  const dispatch = useAppDispatch();
  const preferences = useAppSelector((state) => state.profile.preferences);
  const sections = ['Security', 'Notifications'] as const;

  return (
    <ProfilePage
      title="Settings"
      subtitle="Choose how you secure your account and receive updates."
      backLabel="Profile"
      onBack={() => router.push('/profile')}
    >
      {sections.map((section) => (
        <View key={section} style={styles.panel}>
          <Text style={styles.panelTitle}>{section}</Text>
          {PROFILE_PREFERENCE_OPTIONS.filter((option) => option.section === section).map((option) => (
            <ProfileSettingRow
              key={option.key}
              option={option}
              enabled={preferences[option.key]}
              onChange={(enabled) => dispatch(setProfilePreference({ key: option.key, enabled }))}
            />
          ))}
        </View>
      ))}
    </ProfilePage>
  );
};
