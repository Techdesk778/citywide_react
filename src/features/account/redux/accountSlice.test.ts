import { describe, expect, it } from '@jest/globals';
import reducer, { debitAccountBalance, resetAccount } from './accountSlice';
import { ACCOUNT_BALANCE } from '../data/accountData';

describe('account balance', () => {
  it('debits a credit repayment from the wallet balance', () => {
    const state = reducer(undefined, debitAccountBalance(4_000));

    expect(state.balance).toBe(ACCOUNT_BALANCE - 4_000);
  });

  it('restores the demo balance when the account logs out', () => {
    const debited = reducer(undefined, debitAccountBalance(4_000));

    expect(reducer(debited, resetAccount()).balance).toBe(ACCOUNT_BALANCE);
  });
});
