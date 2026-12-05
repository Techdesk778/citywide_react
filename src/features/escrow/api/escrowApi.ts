import { apiRequest } from '@/core/api/client';

export interface EscrowDealPayload {
  form: unknown;
  quoteId: string;
  idempotencyKey: string;
}

export function getEscrowDeal(dealId: string, accessToken: string): Promise<unknown> {
  // API INTEGRATION: GET /escrow/deals/{dealId}
  // Example:
  // const deal = await getEscrowDeal(dealId, accessToken);
  // router.push({ pathname: '/escrow/[dealId]', params: { dealId, mode: 'deal' } });
  return apiRequest<unknown>(`/escrow/deals/${encodeURIComponent(dealId)}`, { accessToken });
}

export function getEscrowQuote(
  payload: { amount: string; currency: string },
  accessToken: string,
): Promise<{ id: string; expiresAt: string }> {
  // API INTEGRATION: POST /escrow/quotes
  return apiRequest<{ id: string; expiresAt: string }>('/escrow/quotes', {
    method: 'POST',
    body: payload,
    accessToken,
  });
}

export function createEscrowDeal(
  payload: EscrowDealPayload,
  accessToken: string,
): Promise<unknown> {
  // API INTEGRATION: POST /escrow/deals
  return apiRequest<unknown>('/escrow/deals', {
    method: 'POST',
    body: payload,
    accessToken,
    idempotencyKey: payload.idempotencyKey,
  });
}

export function transitionEscrowDeal(
  dealId: string,
  status: string,
  idempotencyKey: string,
  accessToken: string,
): Promise<unknown> {
  // API INTEGRATION: POST /escrow/deals/{dealId}/transitions
  return apiRequest<unknown>(
    `/escrow/deals/${encodeURIComponent(dealId)}/transitions`,
    {
      method: 'POST',
      body: { status },
      accessToken,
      idempotencyKey,
    },
  );
}
