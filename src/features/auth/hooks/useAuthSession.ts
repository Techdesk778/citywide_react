import type { AuthSession } from '@/core/auth/session';

export interface AuthSessionState {
  session: AuthSession | null;
  isLoading: boolean;
  error: Error | null;
}

export function useAuthSession(): AuthSessionState {
  // API INTEGRATION:
  // - Restore the server session from secure storage.
  // - Call GET /auth/session or refresh when the token expires.
  // - Clear session state and redirect to login on authentication failure.
  return { session: null, isLoading: false, error: null };
}
