import { describe, expect, it } from '@jest/globals';
import { DEMO_CARD_LAST_FOUR } from '@/shared/data/demoAccount';
import { creditCard } from './data';

describe('mock dashboard account data', () => {
  it('keeps credit totals and the shared card number consistent', () => {
    expect(creditCard.used + creditCard.available).toBe(creditCard.limit);
    expect(creditCard.maskedNumber).toBe(DEMO_CARD_LAST_FOUR);
  });

  it('matches the paid amount to the bill when payment is settled', () => {
    if (creditCard.paymentStatus === 'settled') {
      expect(creditCard.paidBack).toBe(creditCard.amountDue);
    }
  });
});
