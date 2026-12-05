import { describe, expect, it } from '@jest/globals';
import { PROFILE_PREFERENCE_OPTIONS } from '../data/profileData';
import reducer, { setProfilePreference } from './profileSlice';

describe('profile preferences', () => {
  it('provides a default for every available settings toggle', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(Object.keys(state.preferences).sort()).toEqual(
      PROFILE_PREFERENCE_OPTIONS.map((option) => option.key).sort(),
    );
  });

  it('updates only the selected preference', () => {
    const initial = reducer(undefined, { type: 'unknown' });
    const next = reducer(initial, setProfilePreference({ key: 'transactionAlerts', enabled: false }));
    expect(next.preferences.transactionAlerts).toBe(false);
    expect(next.preferences.loginAlerts).toBe(true);
  });
});
