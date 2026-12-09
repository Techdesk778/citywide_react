import { apiRequest } from '@/core/api/client';
import type { AppNotification } from '../redux/notificationsSlice';

export function getNotifications(accessToken: string): Promise<AppNotification[]> {
  // API INTEGRATION: GET /notifications when the authenticated notifications screen opens.
  // Example: dispatch(setNotifications(await getNotifications(accessToken)));
  return apiRequest<AppNotification[]>('/notifications', { accessToken });
}

export function markNotificationReadOnServer(
  notificationId: string,
  accessToken: string,
): Promise<void> {
  // API INTEGRATION: POST /notifications/{notificationId}/read after the user opens an item.
  // Example: await markNotificationReadOnServer(notification.id, accessToken);
  return apiRequest<void>(`/notifications/${encodeURIComponent(notificationId)}/read`, {
    method: 'POST',
    accessToken,
  });
}
