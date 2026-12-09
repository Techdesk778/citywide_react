import { describe, expect, it } from '@jest/globals';
import { INITIAL_NEW_ESCROW_FORM } from '@/features/escrow/data/createEscrow';
import { addEscrowDeal, setEscrowDealStatus } from '@/features/escrow/redux/escrowSlice';
import {
  approveCreditCard,
  completeCardRequest,
  recordCardExpense,
  setDemoCreditAssessment,
} from '@/features/creditFlow/redux/creditFlowSlice';
import { store } from './store';

const ensureDemoCardIsActive = (): void => {
  if (store.getState().creditFlow.hasActiveCard) return;
  store.dispatch(setDemoCreditAssessment({ preApprovedLimit: 100_000, creditScore: 700 }));
  store.dispatch(completeCardRequest());
  store.dispatch(approveCreditCard(new Date().toISOString()));
};

describe('transaction notifications', () => {
  it('notifies users of recorded card and escrow transactions', () => {
    ensureDemoCardIsActive();
    const cardTransactionId = `purchase-${Date.now()}`;
    const beforeCard = store.getState().notifications.items.length;

    store.dispatch(recordCardExpense({
      id: cardTransactionId,
      merchant: 'Test merchant',
      category: 'Retail',
      date: 'Dec 1 · 10:00',
      sortDate: new Date().toISOString(),
      amount: 1,
      status: 'Settled',
      type: 'purchase',
    }));

    expect(store.getState().notifications.items).toHaveLength(beforeCard + 1);
    expect(store.getState().notifications.items[0].title).toBe('Card purchase');

    const dealId = `escrow-${Date.now()}`;
    const beforeEscrow = store.getState().notifications.items.length;
    store.dispatch(addEscrowDeal({
      id: dealId,
      form: INITIAL_NEW_ESCROW_FORM,
      creatorRole: 'buyer',
      pendingForRole: 'seller',
      status: 'pending',
      createdAt: new Date().toISOString(),
    }));

    expect(store.getState().notifications.items).toHaveLength(beforeEscrow + 1);
    expect(store.getState().notifications.items[0].category).toBe('escrow');

    store.dispatch(setEscrowDealStatus({ id: dealId, status: 'funded' }));
    expect(store.getState().notifications.items[0].title).toBe('Escrow transaction updated');
  });

  it('does not send a success notification for a rejected card purchase', () => {
    ensureDemoCardIsActive();
    const before = store.getState().notifications.items.length;
    store.dispatch(recordCardExpense({
      id: `over-limit-${Date.now()}`,
      merchant: 'Over limit merchant',
      category: 'Retail',
      date: 'Dec 1 · 10:00',
      sortDate: new Date().toISOString(),
      amount: store.getState().creditFlow.creditLimit + 1,
      status: 'Settled',
      type: 'purchase',
    }));

    expect(store.getState().notifications.items).toHaveLength(before);
  });
});
