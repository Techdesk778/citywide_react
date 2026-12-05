import { apiRequest } from '@/core/api/client';
import type { AuthSession } from '@/core/auth/session';

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  agreedToTerms: boolean;
}

export function login(payload: LoginPayload): Promise<AuthSession> {
  // API INTEGRATION: POST /auth/login
  // Example screen handoff after login:
  // const session = await login({ identifier, password });
  // await secureSessionStore.save(session);
  // router.replace('/home');
  // // The Home, Account, Escrow, Profile, and Credit screens read /auth/session
  // // user data from Redux only after it has been replaced with server data.
  return apiRequest<AuthSession>('/auth/login', { method: 'POST', body: payload });
}

export function register(payload: RegisterPayload): Promise<AuthSession> {
  // API INTEGRATION: POST /auth/register
  // Example screen handoff after registration:
  // const session = await register(form);
  // await secureSessionStore.save(session);
  // dispatch(setAuthenticatedUser(session.user));
  // router.replace('/(protected)/account');
  return apiRequest<AuthSession>('/auth/register', { method: 'POST', body: payload });
}

export function refreshSession(refreshToken: string): Promise<AuthSession> {
  // API INTEGRATION: POST /auth/refresh
  // Example:
  // const session = await refreshSession(refreshToken);
  // await secureSessionStore.save(session);
  return apiRequest<AuthSession>('/auth/refresh', {
    method: 'POST',
    body: { refreshToken },
  });
}

export function logout(accessToken: string): Promise<void> {
  // API INTEGRATION: POST /auth/logout
  // Example:
  // await logout(accessToken);
  // await secureSessionStore.clear();
  // router.replace('/login');
  return apiRequest<void>('/auth/logout', { method: 'POST', accessToken });
}
