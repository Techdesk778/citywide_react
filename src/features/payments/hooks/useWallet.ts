export interface WalletState {
  balance: unknown;
  isLoading: boolean;
  error: Error | null;
}

export function useWallet(): WalletState {
  // API INTEGRATION:
  // - Call GET /accounts/me/balance.
  // - Refresh after funding, transfer, or escrow ledger events.
  // - Never increment balance optimistically without server confirmation.
  return { balance: null, isLoading: false, error: null };
}
