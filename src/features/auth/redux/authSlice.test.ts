import { describe, expect, it } from '@jest/globals';
import { MOCK_USER } from '../data/mockUser';
import reducer, { logout, setMockUser } from './authSlice';

describe('mock auth state', () => {
  it('starts with the shared demo profile', () => {
    expect(reducer(undefined, { type: 'unknown' }).currentUser).toEqual(MOCK_USER);
  });

  it('updates the profile used by authenticated screens', () => {
    const user = { firstName: 'Avery', lastName: 'Wright', initials: 'AW', tier: 'Tier 2' };
    expect(reducer(undefined, setMockUser(user)).currentUser).toEqual(user);
  });

  it('returns to the default profile on logout', () => {
    const loggedIn = reducer(undefined, setMockUser({
      firstName: 'Avery',
      lastName: 'Wright',
      initials: 'AW',
      tier: 'Tier 2',
    }));
    expect(reducer(loggedIn, logout()).currentUser).toEqual(MOCK_USER);
  });
});
