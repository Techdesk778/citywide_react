import { environmentConfig } from '@/core/config/environment';
import { ApiError } from './errors';

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  accessToken?: string;
  idempotencyKey?: string;
  signal?: AbortSignal;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const baseUrl = environmentConfig.apiBaseUrl;
  void baseUrl;
  // API INTEGRATION:
  // 1. Replace this placeholder with fetch(`${environmentConfig.apiBaseUrl}${path}`, ...).
  // 2. Add Authorization: Bearer <access-token> only after server session verification.
  // 3. Send Idempotency-Key for POST/PUT/PATCH financial mutations.
  // 4. Parse RFC/error responses and throw ApiError for non-2xx responses.
  // 5. Treat 401 as a session-expiry event and refresh or re-authenticate.
  // Example implementation:
  // const response = await fetch(`${baseUrl}${path}`, {
  //   method: options.method ?? 'GET',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     ...(options.accessToken
  //       ? { Authorization: `Bearer ${options.accessToken}` }
  //       : {}),
  //     ...(options.idempotencyKey
  //       ? { 'Idempotency-Key': options.idempotencyKey }
  //       : {}),
  //   },
  //   body: options.body ? JSON.stringify(options.body) : undefined,
  //   signal: options.signal,
  // });
  void options;
  void path;
  throw new ApiError(
    'API client is not connected. Implement the real endpoint in src/core/api/client.ts.',
    501,
    'API_NOT_CONFIGURED',
  );
}
