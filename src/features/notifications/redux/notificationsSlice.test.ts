import { describe, expect, it } from '@jest/globals';
import reducer, { addNotification, markNotificationRead } from './notificationsSlice';

describe('notifications', () => {
  it('stores the signup verification prompt and marks it read when opened', () => {
    const notification = {
      id: 'signup-verify-1',
      title: 'Verify your account',
      message: 'Click here to verify your account.',
      actionLabel: 'Verify account',
      actionRoute: '/kyc/verify' as const,
      createdAt: '2026-01-01T00:00:00.000Z',
      read: false,
    };
    const added = reducer(undefined, addNotification(notification));
    expect(added.items).toEqual([notification]);

    const read = reducer(added, markNotificationRead(notification.id));
    expect(read.items[0].read).toBe(true);
  });
});
