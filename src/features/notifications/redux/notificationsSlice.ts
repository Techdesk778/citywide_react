import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  actionLabel: string;
  actionRoute:
    | '/kyc/verify'
    | '/creditflow/limit'
    | '/creditflow/score'
    | '/creditflow/transactions'
    | '/escrow'
    | '/account'
    | '/home';
  category?: 'account' | 'credit' | 'escrow' | 'security';
  createdAt: string;
  read: boolean;
}

interface NotificationsState {
  items: AppNotification[];
}

const initialState: NotificationsState = { items: [] };

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications(state, action: PayloadAction<AppNotification[]>) {
      state.items = action.payload;
    },
    addNotification(state, action: PayloadAction<AppNotification>) {
      state.items.unshift(action.payload);
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      const notification = state.items.find((item) => item.id === action.payload);
      if (notification) notification.read = true;
    },
    clearNotifications() {
      return initialState;
    },
  },
});

export const { addNotification, markNotificationRead, setNotifications, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;
