export const cacheKeys = {
  authSession: 'auth:session',
  userProfile: 'user:profile',
  walletBalance: 'wallet:balance',
  transactions: 'account:transactions',
  escrowDeals: 'escrow:deals',
  kycStatus: 'kyc:status',
  cardStatus: 'card:status',
  creditRequests: 'credit:requests',
} as const;

export type CacheKey = (typeof cacheKeys)[keyof typeof cacheKeys];
