import { apiRequest } from '@/core/api/client';

export interface AccountEmailPayload {
  email: string;
  firstName: string;
}

export function requestSignupVerificationEmail(
  payload: AccountEmailPayload,
  accessToken: string,
): Promise<void> {
  // API INTEGRATION: POST /emails/account-verification.
  // Example: await requestSignupVerificationEmail({ email, firstName }, accessToken);
  // The backend should generate a short-lived link and enqueue delivery with the email provider.
  return apiRequest<void>('/emails/account-verification', {
    method: 'POST',
    body: payload,
    accessToken,
  });
}

export function sendVerificationSuccessEmail(
  payload: AccountEmailPayload,
  accessToken: string,
): Promise<void> {
  // API INTEGRATION: POST /emails/verification-success after the server sets KYC status to verified.
  // Example: await sendVerificationSuccessEmail({ email, firstName }, accessToken);
  // Keep provider credentials and message rendering on the server, never in the mobile app.
  return apiRequest<void>('/emails/verification-success', {
    method: 'POST',
    body: payload,
    accessToken,
  });
}
