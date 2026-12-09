import { describe, expect, it } from '@jest/globals';
import reducer, {
  completeKycStep,
  KYC_VERIFICATION_STEPS,
  markKycVerified,
  resetKyc,
  restoreKycSnapshot,
} from './kycSlice';

describe('KYC verification', () => {
  it('starts with all five checks incomplete and no verified status', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(state.status).toBe('not_started');
    expect(Object.values(state.verification)).toEqual([false, false, false, false, false]);
  });

  it('does not mark an account verified until every check is complete', () => {
    const pending = reducer(undefined, markKycVerified());
    expect(pending.status).toBe('not_started');

    const verified = KYC_VERIFICATION_STEPS.reduce(
      (state, step) => reducer(state, completeKycStep(step)),
      pending,
    );
    expect(verified.status).toBe('pending');
    expect(reducer(verified, markKycVerified()).status).toBe('verified');
  });

  it('restores a verified account and clears it on logout', () => {
    const restored = reducer(undefined, restoreKycSnapshot({
      status: 'verified',
      homeAddress: { streetAddress: '12 Adeola Odeku St', city: 'Victoria Island, Lagos' },
      verification: {
        bvn: true,
        nin: true,
        address: true,
        utilityBill: true,
        face: true,
      },
    }));
    expect(restored.status).toBe('verified');
    expect(restored.homeAddress).toEqual({
      streetAddress: '12 Adeola Odeku St',
      city: 'Victoria Island, Lagos',
    });
    expect(reducer(restored, resetKyc()).status).toBe('not_started');
  });
});
