import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

// API INTEGRATION:
// Load profile fields from GET /users/me and preferences from
// GET /users/me/preferences. Update one option with
// PATCH /users/me/preferences/{key}.
// Example:
// await apiRequest(`/users/me/preferences/${key}`, {
//   method: 'PATCH',
//   body: { enabled },
//   idempotencyKey: crypto.randomUUID(),
// });

type ProfileIconName = ComponentProps<typeof Ionicons>['name'];

export type ProfilePreferenceKey =
  | 'biometricLogin'
  | 'loginAlerts'
  | 'transactionAlerts'
  | 'paymentReminders'
  | 'productUpdates';

export interface ProfilePreferenceOption {
  key: ProfilePreferenceKey;
  section: 'Security' | 'Notifications';
  title: string;
  description: string;
  icon: ProfileIconName;
}

export const PROFILE_PREFERENCE_OPTIONS: ProfilePreferenceOption[] = [
  {
    key: 'biometricLogin',
    section: 'Security',
    title: 'Biometric sign-in',
    description: 'Use Face ID or your fingerprint to sign in.',
    icon: 'finger-print',
  },
  {
    key: 'loginAlerts',
    section: 'Security',
    title: 'Login alerts',
    description: 'Get notified when your account is accessed.',
    icon: 'shield-checkmark-outline',
  },
  {
    key: 'transactionAlerts',
    section: 'Notifications',
    title: 'Transaction alerts',
    description: 'Receive an alert for wallet and card activity.',
    icon: 'notifications-outline',
  },
  {
    key: 'paymentReminders',
    section: 'Notifications',
    title: 'Payment reminders',
    description: 'Get reminders before a payment is due.',
    icon: 'calendar-outline',
  },
  {
    key: 'productUpdates',
    section: 'Notifications',
    title: 'Product updates',
    description: 'Hear about new Citywide features and offers.',
    icon: 'megaphone-outline',
  },
];
