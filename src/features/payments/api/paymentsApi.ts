import { apiRequest } from '@/core/api/client';

export function getWalletBalance(accessToken: string): Promise<unknown> {
  // API INTEGRATION: GET /accounts/me/balance
  // Example:
  // const balance = await getWalletBalance(accessToken);
  // cacheManager.set(cacheKeys.walletBalance, balance, 30_000);
  return apiRequest<unknown>('/accounts/me/balance', { accessToken });
}

export function getTransactions(
  accessToken: string,
  cursor?: string,
): Promise<unknown> {
  // API INTEGRATION: GET /accounts/me/transactions?cursor={cursor}&limit=20
  const query = cursor
    ? `?cursor=${encodeURIComponent(cursor)}&limit=20`
    : '?limit=20';
  return apiRequest<unknown>(`/accounts/me/transactions${query}`, { accessToken });
}

export function createFundingIntent(
  payload: { amount: number },
  idempotencyKey: string,
  accessToken: string,
): Promise<unknown> {
  // API INTEGRATION: POST /payments/funding-intents
  return apiRequest<unknown>('/payments/funding-intents', {
    method: 'POST',
    body: payload,
    accessToken,
    idempotencyKey,
  });
}

export function createTransfer(
  payload: { bankCode: string; accountNumber: string; amount: number },
  idempotencyKey: string,
  accessToken: string,
): Promise<unknown> {
  // API INTEGRATION: POST /payments/transfers
  // Example:
  // const transfer = await createTransfer(payload, crypto.randomUUID(), accessToken);
  // router.push({
  //   pathname: '/account/transaction/[transactionId]',
  //   params: { transactionId: transfer.id },
  // });
  return apiRequest<unknown>('/payments/transfers', {
    method: 'POST',
    body: payload,
    accessToken,
    idempotencyKey,
  });
}
