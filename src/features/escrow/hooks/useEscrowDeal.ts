import type { EscrowDealPayload } from '../api/escrowApi';

export interface EscrowDealState {
  deal: unknown;
  isLoading: boolean;
  error: Error | null;
}

export function useEscrowDeal(_dealId: string): EscrowDealState {
  // API INTEGRATION:
  // - Call GET /escrow/deals/{dealId} on mount.
  // - Refresh after each server-authorized transition.
  // - Do not derive payment or shipment completion from local demo state.
  void _dealId;
  return { deal: null, isLoading: false, error: null };
}

export type CreateEscrowPayload = EscrowDealPayload;
