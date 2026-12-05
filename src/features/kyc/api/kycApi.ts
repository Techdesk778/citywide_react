import { apiRequest } from '@/core/api/client';

export interface KycStatus {
  status: 'not_started' | 'pending' | 'verified' | 'rejected';
  verificationReferences: Record<string, string>;
}

export function getKycStatus(accessToken: string): Promise<KycStatus> {
  // API INTEGRATION: GET /kyc/status
  // Example:
  // const status = await getKycStatus(accessToken);
  // router.push({ pathname: '/creditflow/score', params: { kycStatus: status.status } });
  return apiRequest<KycStatus>('/kyc/status', { accessToken });
}

export function submitBvn(payload: { bvn: string }, accessToken: string): Promise<KycStatus> {
  // API INTEGRATION: POST /kyc/bvn-verifications
  return apiRequest<KycStatus>('/kyc/bvn-verifications', {
    method: 'POST',
    body: payload,
    accessToken,
  });
}

export function submitNin(payload: { nin: string }, accessToken: string): Promise<KycStatus> {
  // API INTEGRATION: POST /kyc/nin-verifications
  return apiRequest<KycStatus>('/kyc/nin-verifications', {
    method: 'POST',
    body: payload,
    accessToken,
  });
}
