export interface RetryPolicy {
  maxAttempts: number;
  baseDelayMs: number;
  retryStatusCodes: readonly number[];
}

export const defaultNetworkRetryPolicy: RetryPolicy = {
  maxAttempts: 3,
  baseDelayMs: 500,
  retryStatusCodes: [408, 429, 500, 502, 503, 504],
};

export function getRetryDelayMs(
  attempt: number,
  baseDelayMs = defaultNetworkRetryPolicy.baseDelayMs,
): number {
  const exponentialDelay = baseDelayMs * 2 ** Math.max(0, attempt - 1);
  const jitter = Math.floor(Math.random() * baseDelayMs);
  return exponentialDelay + jitter;
}

// API INTEGRATION:
// Example retry loop:
// for (let attempt = 1; attempt <= policy.maxAttempts; attempt += 1) {
//   try {
//     return await apiRequest(path, options);
//   } catch (error) {
//     if (attempt === policy.maxAttempts) throw error;
//     await delay(getRetryDelayMs(attempt));
//   }
// }
