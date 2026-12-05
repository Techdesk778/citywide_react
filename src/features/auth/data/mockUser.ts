import type { UserProfile } from '@/shared/types/user';

// API INTEGRATION: replace this seeded profile with GET /users/me.
// Example: const profile = await apiClient.get('/users/me');
export const MOCK_USER: UserProfile = {
  firstName: 'John',
  lastName: 'Okafor',
  initials: 'JO',
  tier: 'Tier 2',
  email: 'john.okafor@example.com',
  phoneNumber: '8012345678',
};
