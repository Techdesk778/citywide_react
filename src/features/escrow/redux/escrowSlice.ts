import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { NewEscrowForm, EscrowRole } from '../data/createEscrow';

// API INTEGRATION:
// Keep this slice for normalized UI state, but set deals only from server
// responses. Every transition/dispute must call the escrow API first.
// Example:
// const deal = await apiRequest(`/escrow/deals/${dealId}/transitions`, {
//   method: 'POST',
//   body: { status },
//   idempotencyKey: crypto.randomUUID(),
// });
// dispatch(replaceEscrowDeal(deal));

export type EscrowDealStatus =
  | 'pending'
  | 'awaiting_funds'
  | 'funded'
  | 'shipped'
  | 'delivered'
  | 'released'
  | 'disputed'
  | 'resolved';

export interface EscrowDeal {
  id: string;
  form: NewEscrowForm;
  creatorRole: EscrowRole;
  pendingForRole: EscrowRole;
  status: EscrowDealStatus;
  createdAt: string;
  disputeReason?: string;
  disputeDetails?: string;
  disputedBy?: EscrowRole;
  resolutionConfirmedBy?: EscrowRole[];
}

interface EscrowFeatureState {
  deals: EscrowDeal[];
  viewAs: EscrowRole;
}

const initialState: EscrowFeatureState = {
  deals: [],
  viewAs: 'buyer',
};

const allowedStatusTransitions: Record<EscrowDealStatus, readonly EscrowDealStatus[]> = {
  pending: ['awaiting_funds', 'funded'],
  awaiting_funds: ['funded'],
  funded: ['shipped'],
  shipped: ['delivered'],
  delivered: ['released'],
  released: [],
  disputed: [],
  resolved: [],
};

const escrowSlice = createSlice({
  name: 'escrow',
  initialState,
  reducers: {
    addEscrowDeal(state, action: PayloadAction<EscrowDeal>) {
      state.deals.unshift(action.payload);
      state.viewAs = action.payload.creatorRole;
    },
    setEscrowViewAs(state, action: PayloadAction<EscrowRole>) {
      state.viewAs = action.payload;
    },
    setEscrowDealStatus(
      state,
      action: PayloadAction<{ id: string; status: EscrowDealStatus }>,
    ) {
      const deal = state.deals.find((item) => item.id === action.payload.id);
      if (deal && allowedStatusTransitions[deal.status].includes(action.payload.status)) {
        // TODO(api): Enforce and persist this transition on the escrow service.
        // Example: POST /escrow/deals/{dealId}/transitions
        // Body: { status, idempotencyKey }. Only mutate local state after the server response.
        deal.status = action.payload.status;
      }
    },
    setEscrowDealWaybill(state, action: PayloadAction<{ id: string; waybill: string }>) {
      const deal = state.deals.find((item) => item.id === action.payload.id);
      if (deal) deal.form.waybill = action.payload.waybill;
    },
    fileEscrowDealDispute(
      state,
      action: PayloadAction<{
        id: string;
        reason: string;
        details: string;
        filedBy: EscrowRole;
      }>,
    ) {
      const deal = state.deals.find((item) => item.id === action.payload.id);
      if (deal && ['funded', 'shipped', 'delivered'].includes(deal.status)) {
        // TODO(api): File the dispute with the escrow service and verify the party identity.
        // Example: POST /escrow/deals/{dealId}/disputes
        // Body: { reason, details, evidenceReferences, idempotencyKey }.
        deal.status = 'disputed';
        deal.disputeReason = action.payload.reason;
        deal.disputeDetails = action.payload.details;
        deal.disputedBy = action.payload.filedBy;
      }
    },
    confirmEscrowDisputeResolution(
      state,
      action: PayloadAction<{ id: string; confirmedBy: EscrowRole }>,
    ) {
      const deal = state.deals.find((item) => item.id === action.payload.id);
      if (!deal || deal.status !== 'disputed') return;

      const confirmations = deal.resolutionConfirmedBy ?? [];
      if (!confirmations.includes(action.payload.confirmedBy)) {
        confirmations.push(action.payload.confirmedBy);
      }
      deal.resolutionConfirmedBy = confirmations;
      if (confirmations.includes('buyer') && confirmations.includes('seller')) {
        deal.status = 'resolved';
      }
    },
  },
});

export const {
  addEscrowDeal,
  setEscrowViewAs,
  setEscrowDealStatus,
  setEscrowDealWaybill,
  fileEscrowDealDispute,
  confirmEscrowDisputeResolution,
} = escrowSlice.actions;

export default escrowSlice.reducer;
