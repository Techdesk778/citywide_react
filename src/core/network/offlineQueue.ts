export interface OfflineMutation {
  id: string;
  method: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  body: unknown;
  idempotencyKey: string;
  createdAt: string;
}

// API INTEGRATION:
// Example:
// await offlineQueue.enqueue({
//   id: crypto.randomUUID(),
//   method: 'POST',
//   path: '/escrow/deals',
//   body: payload,
//   idempotencyKey,
//   createdAt: new Date().toISOString(),
// });
// Never enqueue payment or KYC mutations unless the backend explicitly supports
// durable, idempotent replay.
export interface OfflineQueue {
  enqueue(mutation: OfflineMutation): Promise<void>;
  drain(): Promise<void>;
  clear(): Promise<void>;
}

export const offlineQueuePlaceholder: OfflineQueue = {
  async enqueue(_mutation: OfflineMutation): Promise<void> {
    throw new Error('Offline queue is not configured.');
  },
  async drain(): Promise<void> {
    throw new Error('Offline queue is not configured.');
  },
  async clear(): Promise<void> {
    throw new Error('Offline queue is not configured.');
  },
};
