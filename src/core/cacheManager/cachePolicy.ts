export type CachePolicy = 'no-cache' | 'network-first' | 'cache-first';

export interface CacheEntryMetadata {
  policy: CachePolicy;
  expiresAt: number | null;
  etag?: string;
}

export const defaultCachePolicies: Record<string, CachePolicy> = {
  'auth:session': 'no-cache',
  'user:profile': 'network-first',
  'wallet:balance': 'network-first',
  'account:transactions': 'network-first',
  'escrow:deals': 'network-first',
  'kyc:status': 'network-first',
  'card:status': 'network-first',
  'credit:requests': 'network-first',
};
