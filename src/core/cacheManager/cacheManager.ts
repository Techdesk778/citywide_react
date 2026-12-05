export interface CacheEntry<T = unknown> {
  value: T;
  expiresAt: number | null;
  etag?: string;
}

export interface CacheManager {
  get<T>(key: string): Promise<CacheEntry<T> | null>;
  set<T>(key: string, value: T, ttlMs?: number, etag?: string): Promise<void>;
  remove(key: string): Promise<void>;
  clear(): Promise<void>;
}

const memoryCache = new Map<string, CacheEntry>();

// API INTEGRATION:
// Replace this memory-only implementation with an encrypted or persistent
// cache adapter for React Native. Never cache passwords, KYC documents,
// payment secrets, authorization tokens, or full card numbers.
// Example:
// await cacheManager.set(cacheKeys.walletBalance, walletBalance, 30_000);
// const cached = await cacheManager.get<WalletBalance>(cacheKeys.walletBalance);
// await cacheManager.remove(cacheKeys.authSession);
export const cacheManager: CacheManager = {
  async get<T>(key: string): Promise<CacheEntry<T> | null> {
    const entry = memoryCache.get(key);
    if (!entry) return null;
    if (entry.expiresAt !== null && Date.now() >= entry.expiresAt) {
      memoryCache.delete(key);
      return null;
    }
    return entry as CacheEntry<T>;
  },
  async set<T>(
    key: string,
    value: T,
    ttlMs?: number,
    etag?: string,
  ): Promise<void> {
    memoryCache.set(key, {
      value,
      expiresAt: ttlMs ? Date.now() + ttlMs : null,
      etag,
    });
  },
  async remove(key: string): Promise<void> {
    memoryCache.delete(key);
  },
  async clear(): Promise<void> {
    memoryCache.clear();
  },
};
