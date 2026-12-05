import type { KycStatus } from '../api/kycApi';

export interface KycStatusState {
  status: KycStatus | null;
  isLoading: boolean;
  error: Error | null;
}

export function useKycStatus(): KycStatusState {
  // API INTEGRATION:
  // - Call GET /kyc/status when the protected screen mounts.
  // - Re-fetch after BVN, NIN, address, and document submissions.
  // - Never infer verification from local UI state.
  return { status: null, isLoading: false, error: null };
}
