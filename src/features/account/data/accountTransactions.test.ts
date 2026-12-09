import { describe, expect, it } from '@jest/globals';
import { INITIAL_NEW_ESCROW_FORM } from '@/features/escrow/data/createEscrow';
import type { EscrowDeal } from '@/features/escrow/redux/escrowSlice';
import { ACCOUNT_TRANSACTIONS } from './accountData';
import type { CardTransaction } from '@/features/creditFlow/data/creditFlowData';
import {
  filterAccountTransactions,
  findAccountTransaction,
  getAccountTransactions,
} from './accountTransactions';

describe('account transaction feed', () => {
  it('combines wallet, escrow and credit-card transactions with unique IDs', () => {
    const transactions = getAccountTransactions([]);
    const ids = transactions.map((transaction) => transaction.id);

    expect(new Set(transactions.map((transaction) => transaction.source))).toEqual(
      new Set(['account', 'escrow', 'creditCard']),
    );
    expect(new Set(ids).size).toBe(ids.length);
    expect(transactions.length).toBeGreaterThan(ACCOUNT_TRANSACTIONS.length);
  });

  it('filters by source or money direction and resolves details from the same feed', () => {
    const transactions = getAccountTransactions([]);
    const cardTransactions = filterAccountTransactions(transactions, 'creditCard');
    const escrowTransactions = filterAccountTransactions(transactions, 'escrow');

    expect(cardTransactions.length).toBeGreaterThan(0);
    expect(cardTransactions.every((transaction) => transaction.source === 'creditCard')).toBe(true);
    expect(escrowTransactions.every((transaction) => transaction.source === 'escrow')).toBe(true);
    expect(filterAccountTransactions(transactions, 'in').every((transaction) => transaction.direction === 'in')).toBe(true);
    expect(findAccountTransaction(transactions, cardTransactions[0].id)).toEqual(cardTransactions[0]);
  });

  it('includes created escrow deals using their actual amount and currency', () => {
    const deal: EscrowDeal = {
      id: 'demo-transaction',
      form: { ...INITIAL_NEW_ESCROW_FORM, title: 'Test deal', amount: '1250', currency: 'USD' },
      creatorRole: 'buyer',
      pendingForRole: 'seller',
      status: 'funded',
      createdAt: '2026-12-03T10:00:00.000Z',
    };

    const transaction = findAccountTransaction(getAccountTransactions([deal]), 'escrow-created-demo-transaction');
    expect(transaction).toMatchObject({
      amount: 1250,
      currency: 'USD',
      direction: 'out',
      source: 'escrow',
      status: 'Escrow',
    });
  });

  it('includes credit-card repayments in the account transaction feed', () => {
    const repayment: CardTransaction = {
      id: 'repayment-1',
      merchant: 'Credit card repayment',
      category: 'Repayment',
      date: 'Dec 3 · 16:40',
      sortDate: '2026-12-03T16:40:00.000Z',
      amount: 25_000,
      status: 'Settled',
      type: 'repayment',
    };

    expect(findAccountTransaction(getAccountTransactions([], [repayment]), 'credit-repayment-1'))
      .toMatchObject({
        name: 'Credit card repayment',
        amount: 25_000,
        direction: 'out',
        status: 'Settled',
        source: 'creditCard',
      });
  });
});
