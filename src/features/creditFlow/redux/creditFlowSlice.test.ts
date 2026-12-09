import { describe, expect, it } from '@jest/globals';
import reducer, {
  approveCreditCard,
  canViewCreditScore,
  completeCardRequest,
  recordCardExpense,
  recordCreditRepayment,
  requestHigherCreditLimit,
  setApprovedCreditLimit,
  setDemoCreditAssessment,
  setDeliveryDetails,
  setCreditTransactions,
} from './creditFlowSlice';
import {
  CARD_TRANSACTIONS,
  createDemoCreditAssessment,
} from '../data/creditFlowData';

const demoAssessment = { preApprovedLimit: 500_000, creditScore: 720 };

const activeCardState = () => {
  const assessed = reducer(undefined, setDemoCreditAssessment(demoAssessment));
  const requested = reducer(assessed, completeCardRequest());
  return reducer(requested, approveCreditCard('2026-12-01T10:00:00.000Z'));
};

const repayment = (id: string, amount: number) => ({
  id,
  merchant: 'Credit card repayment',
  category: 'Repayment',
  date: 'Dec 1 · 10:00',
  sortDate: '2026-12-01T10:00:00.000Z',
  amount,
  status: 'Settled' as const,
  type: 'repayment' as const,
});

describe('credit card verification progress', () => {
  it('starts without an active card or request', () => {
    const state = reducer(undefined, { type: 'unknown' });
    expect(state.approvalStatus).toBe('notRequested');
    expect(state.hasActiveCard).toBe(false);
    expect(state.hasRequestedCard).toBe(false);
    expect(state.preApprovedLimit).toBeNull();
    expect(state.creditLimit).toBe(0);
  });

  it('creates a bounded randomized demo limit and score', () => {
    const assessment = createDemoCreditAssessment();
    expect(assessment.preApprovedLimit).toBeGreaterThanOrEqual(100_000);
    expect(assessment.preApprovedLimit).toBeLessThanOrEqual(1_500_000);
    expect((assessment.preApprovedLimit - 100_000) % 50_000).toBe(0);
    expect(assessment.creditScore).toBeGreaterThanOrEqual(550);
    expect(assessment.creditScore).toBeLessThanOrEqual(850);
  });

  it('assigns the demo assessment only once', () => {
    const assessed = reducer(undefined, setDemoCreditAssessment(demoAssessment));
    const repeated = reducer(
      assessed,
      setDemoCreditAssessment({ preApprovedLimit: 1_500_000, creditScore: 850 }),
    );
    expect(assessed.creditLimit).toBe(500_000);
    expect(assessed.creditScore).toBe(720);
    expect(repeated).toEqual(assessed);
  });

  it('only unlocks the score after verification or for an active cardholder', () => {
    expect(canViewCreditScore(false, 'not_started')).toBe(false);
    expect(canViewCreditScore(false, 'pending')).toBe(false);
    expect(canViewCreditScore(false, 'verified')).toBe(true);
    expect(canViewCreditScore(true, 'not_started')).toBe(true);
  });

  it('records a successful request separately from card approval', () => {
    const unassessed = reducer(undefined, completeCardRequest());
    expect(unassessed.hasRequestedCard).toBe(false);

    const assessed = reducer(undefined, setDemoCreditAssessment(demoAssessment));
    const state = reducer(assessed, completeCardRequest());
    expect(state.hasRequestedCard).toBe(true);
    expect(state.hasActiveCard).toBe(false);
    expect(state.approvalStatus).toBe('pending');
    expect(canViewCreditScore(state.hasActiveCard, 'not_started')).toBe(false);
  });

  it('marks a request approved when the demo approval action is used', () => {
    const assessed = reducer(undefined, setDemoCreditAssessment(demoAssessment));
    const requested = reducer(assessed, completeCardRequest());
    const approved = reducer(requested, approveCreditCard('2026-12-01T10:00:00.000Z'));
    expect(approved.hasActiveCard).toBe(true);
    expect(approved.approvalStatus).toBe('approved');
    expect(approved.accountOpenedAt).toBe('2026-12-01T10:00:00.000Z');
  });

  it('records each repayment and updates the remaining balance', () => {
    const initial = reducer(undefined, setCreditTransactions(CARD_TRANSACTIONS));
    const partial = reducer(initial, recordCreditRepayment(repayment('repay-1', 4_000)));
    expect(partial.outstandingBalance).toBe(256_000);
    expect(partial.paidBack).toBe(4_000);

    const settled = reducer(
      partial,
      recordCreditRepayment(repayment('repay-2', 256_000)),
    );
    expect(settled.outstandingBalance).toBe(0);
    expect(settled.paidBack).toBe(260_000);
    expect(settled.transactions.slice(0, 2).map((transaction) => transaction.id)).toEqual([
      'repay-2',
      'repay-1',
    ]);
  });

  it('updates credit usage when a new card purchase is recorded', () => {
    const initial = activeCardState();
    const purchase = reducer(initial, recordCardExpense({
      id: 'purchase-new',
      merchant: 'Grocery store',
      category: 'Retail',
      date: 'Dec 1 · 10:00',
      sortDate: '2026-12-01T10:00:00.000Z',
      amount: 5_000,
      status: 'Settled',
      type: 'purchase',
    }));

    expect(purchase.outstandingBalance).toBe(initial.outstandingBalance + 5_000);
    expect(purchase.transactions[0].id).toBe('purchase-new');
  });

  it('rejects invalid repayments and purchases above the remaining limit', () => {
    const initial = reducer(
      activeCardState(),
      setCreditTransactions(CARD_TRANSACTIONS),
    );
    const invalidRepayment = reducer(
      initial,
      recordCreditRepayment(repayment('too-much', 300_000)),
    );
    expect(invalidRepayment).toEqual(initial);

    const invalidPurchase = reducer(
      initial,
      recordCardExpense({
        ...repayment('over-limit', 1),
        type: 'purchase',
        merchant: 'Purchase',
        category: 'Retail',
        status: 'Settled',
        amount: initial.creditLimit - initial.outstandingBalance + 1,
      }),
    );
    expect(invalidPurchase).toEqual(initial);
  });

  it('only accepts a higher-limit request when the current balance is fully repaid', () => {
    const initial = reducer(
      activeCardState(),
      setCreditTransactions(CARD_TRANSACTIONS),
    );
    const blocked = reducer(initial, requestHigherCreditLimit(initial.creditLimit + 1));
    expect(blocked.requestedLimit).toBeNull();

    const repaid = reducer(
      initial,
      recordCreditRepayment(repayment('repay-all', initial.outstandingBalance)),
    );
    const preapproved = reducer(undefined, setDemoCreditAssessment(demoAssessment));
    const noActiveCardRequest = reducer(
      preapproved,
      requestHigherCreditLimit(preapproved.creditLimit + 1),
    );
    expect(noActiveCardRequest.requestedLimit).toBeNull();
    const newLimit = repaid.creditLimit + 500_000;
    const requested = reducer(repaid, requestHigherCreditLimit(newLimit));
    expect(requested.requestedLimit).toBe(newLimit);
    expect(requested.higherLimitRequestStatus).toBe('pending');
    expect(requested.hardInquiries).toBe(2);
    expect(
      reducer(requested, requestHigherCreditLimit(requested.creditLimit + 1)).requestedLimit,
    ).toBe(requested.requestedLimit);
    const approved = reducer(
      requested,
      setApprovedCreditLimit(newLimit),
    );
    expect(approved.creditLimit).toBe(newLimit);
    expect(approved.requestedLimit).toBeNull();
    expect(approved.higherLimitRequestStatus).toBe('approved');
  });

  it('keeps the confirmed delivery details in credit-flow state', () => {
    const deliveryDetails = {
      recipient: 'Jane Doe',
      phone: '08012345678',
      address: '12 Adeola Odeku St',
      city: 'Victoria Island, Lagos',
    };

    expect(reducer(undefined, setDeliveryDetails(deliveryDetails)).deliveryDetails).toEqual(deliveryDetails);
  });

});
