import { describe, expect, it } from '@jest/globals';
import { INITIAL_NEW_ESCROW_FORM } from '../data/createEscrow';
import {
  addEscrowDeal,
  confirmEscrowDisputeResolution,
  fileEscrowDealDispute,
  setEscrowDealStatus,
  type EscrowDealStatus,
} from './escrowSlice';
import reducer from './escrowSlice';

const createState = (status: EscrowDealStatus) => reducer(undefined, addEscrowDeal({
  id: 'test-deal',
  form: INITIAL_NEW_ESCROW_FORM,
  creatorRole: 'buyer',
  pendingForRole: 'seller',
  status,
  createdAt: '2026-01-01T00:00:00.000Z',
}));

describe('escrow status transitions', () => {
  it('rejects skipping directly from pending to released', () => {
    const state = createState('pending');
    const nextState = reducer(state, setEscrowDealStatus({ id: 'test-deal', status: 'released' }));

    expect(nextState.deals[0].status).toBe('pending');
  });

  it('allows the deal to move through its valid release lifecycle', () => {
    let state = createState('pending');
    const statuses: EscrowDealStatus[] = ['awaiting_funds', 'funded', 'shipped', 'delivered', 'released'];

    statuses.forEach((status) => {
      state = reducer(state, setEscrowDealStatus({ id: 'test-deal', status }));
      expect(state.deals[0].status).toBe(status);
    });
  });

  it('allows disputes only after funding and resolves after both parties confirm', () => {
    const pending = createState('pending');
    const filedWhilePending = reducer(pending, fileEscrowDealDispute({
      id: 'test-deal',
      reason: 'Item not received',
      details: '',
      filedBy: 'buyer',
    }));
    expect(filedWhilePending.deals[0].status).toBe('pending');

    const funded = reducer(pending, setEscrowDealStatus({ id: 'test-deal', status: 'funded' }));
    const disputed = reducer(funded, fileEscrowDealDispute({
      id: 'test-deal',
      reason: 'Item not received',
      details: '',
      filedBy: 'buyer',
    }));
    const buyerConfirmed = reducer(disputed, confirmEscrowDisputeResolution({
      id: 'test-deal',
      confirmedBy: 'buyer',
    }));
    expect(buyerConfirmed.deals[0].status).toBe('disputed');

    const bothConfirmed = reducer(buyerConfirmed, confirmEscrowDisputeResolution({
      id: 'test-deal',
      confirmedBy: 'seller',
    }));
    expect(bothConfirmed.deals[0].status).toBe('resolved');
  });
});
