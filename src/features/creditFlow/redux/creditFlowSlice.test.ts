import { describe, expect, it } from '@jest/globals';
import reducer, {
  approveCreditCard,
  canViewCreditScore,
  completeCardRequest,
  completeVerificationStep,
} from './creditFlowSlice';

describe('credit card verification progress', () => {
  it('requires BVN, NIN, address and utility bill for a first-time card request', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(state.approvalStatus).toBe('notRequested');
    expect(state.verification).toEqual({
      bvn: false,
      nin: false,
      address: false,
      utilityBill: false,
    });
  });

  it('marks each completed verification step without completing the remaining checks', () => {
    const state = reducer(undefined, completeVerificationStep('bvn'));
    expect(state.verification.bvn).toBe(true);
    expect(state.verification.nin).toBe(false);
    expect(state.verification.address).toBe(false);
    expect(state.verification.utilityBill).toBe(false);
  });

  it('only unlocks the score after verification or for an active cardholder', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(canViewCreditScore(false, state.verification)).toBe(false);
    expect(canViewCreditScore(true, state.verification)).toBe(true);

    const verified = (['bvn', 'nin', 'address', 'utilityBill'] as const).reduce(
      (current, step) => reducer(current, completeVerificationStep(step)),
      state,
    );
    expect(canViewCreditScore(false, verified.verification)).toBe(true);
  });

  it('records a successful request separately from card approval', () => {
    const state = reducer(undefined, completeCardRequest());
    expect(state.hasRequestedCard).toBe(true);
    expect(state.hasActiveCard).toBe(false);
    expect(state.approvalStatus).toBe('pending');
    expect(canViewCreditScore(state.hasActiveCard, state.verification)).toBe(false);
  });

  it('marks a request approved when the demo approval action is used', () => {
    const requested = reducer(undefined, completeCardRequest());
    const approved = reducer(requested, approveCreditCard());
    expect(approved.hasActiveCard).toBe(true);
    expect(approved.approvalStatus).toBe('approved');
  });
});
