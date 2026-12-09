import { configureStore, createListenerMiddleware, nanoid } from '@reduxjs/toolkit';
import appReducer from './appSlice';
import authReducer from '@/features/auth/redux/authSlice';
import escrowReducer, {
  addEscrowDeal,
  fileEscrowDealDispute,
  setEscrowDealStatus,
} from '@/features/escrow/redux/escrowSlice';
import creditFlowReducer, { recordCardExpense } from '@/features/creditFlow/redux/creditFlowSlice';
import creditCardReducer from '@/features/creditCard/redux/creditCardSlice';
import kycReducer from '@/features/kyc/redux/kycSlice';
import notificationsReducer, { addNotification } from '@/features/notifications/redux/notificationsSlice';
import accountReducer from '@/features/account/redux/accountSlice';
import profileReducer from '@/features/profile/redux/profileSlice';

const transactionNotificationMiddleware = createListenerMiddleware();
const addTransactionNotification = (
  dispatch: (action: ReturnType<typeof addNotification>) => unknown,
  notification: Omit<Parameters<typeof addNotification>[0], 'id' | 'createdAt' | 'read'>,
): void => {
  dispatch(addNotification({
    ...notification,
    id: `transaction-${nanoid()}`,
    createdAt: new Date().toISOString(),
    read: false,
  }));
};

transactionNotificationMiddleware.startListening({
  actionCreator: recordCardExpense,
  effect: (action, listenerApi) => {
    const previousState = listenerApi.getOriginalState() as {
      creditFlow: ReturnType<typeof creditFlowReducer>;
    };
    const currentState = listenerApi.getState() as {
      creditFlow: ReturnType<typeof creditFlowReducer>;
    };
    const wasRecorded = previousState.creditFlow.transactions.some(
      (transaction) => transaction.id === action.payload.id,
    );
    const isRecorded = currentState.creditFlow.transactions.some(
      (transaction) => transaction.id === action.payload.id,
    );
    if (wasRecorded || !isRecorded) return;

    addTransactionNotification(listenerApi.dispatch, {
      title: 'Card purchase',
      message: `${action.payload.merchant}: ${action.payload.amount.toLocaleString('en-NG')} spent.`,
      actionLabel: 'View card transactions',
      actionRoute: '/creditflow/transactions',
      category: 'credit',
    });
  },
});

transactionNotificationMiddleware.startListening({
  actionCreator: addEscrowDeal,
  effect: (action, listenerApi) => {
    const previousState = listenerApi.getOriginalState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    const currentState = listenerApi.getState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    if (
      previousState.escrow.deals.some((deal) => deal.id === action.payload.id) ||
      !currentState.escrow.deals.some((deal) => deal.id === action.payload.id)
    ) {
      return;
    }

    addTransactionNotification(listenerApi.dispatch, {
      title: 'Escrow transaction created',
      message: `${action.payload.form.title} was added to your escrow activity.`,
      actionLabel: 'View escrow',
      actionRoute: '/escrow',
      category: 'escrow',
    });
  },
});

transactionNotificationMiddleware.startListening({
  actionCreator: setEscrowDealStatus,
  effect: (action, listenerApi) => {
    const previousState = listenerApi.getOriginalState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    const currentState = listenerApi.getState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    const previousDeal = previousState.escrow.deals.find(
      (deal) => deal.id === action.payload.id,
    );
    const currentDeal = currentState.escrow.deals.find(
      (deal) => deal.id === action.payload.id,
    );
    if (
      !previousDeal ||
      previousDeal.status === action.payload.status ||
      currentDeal?.status !== action.payload.status
    ) {
      return;
    }

    addTransactionNotification(listenerApi.dispatch, {
      title: 'Escrow transaction updated',
      message: `Your escrow transaction status is now ${action.payload.status.replace('_', ' ')}.`,
      actionLabel: 'View escrow',
      actionRoute: '/escrow',
      category: 'escrow',
    });
  },
});

transactionNotificationMiddleware.startListening({
  actionCreator: fileEscrowDealDispute,
  effect: (action, listenerApi) => {
    const previousState = listenerApi.getOriginalState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    const currentState = listenerApi.getState() as {
      escrow: ReturnType<typeof escrowReducer>;
    };
    const previousDeal = previousState.escrow.deals.find(
      (deal) => deal.id === action.payload.id,
    );
    const currentDeal = currentState.escrow.deals.find(
      (deal) => deal.id === action.payload.id,
    );
    if (!previousDeal || currentDeal?.status !== 'disputed' || previousDeal.status === 'disputed') {
      return;
    }

    addTransactionNotification(listenerApi.dispatch, {
      title: 'Escrow dispute filed',
      message: `A dispute was filed for escrow transaction ${action.payload.id}.`,
      actionLabel: 'View escrow',
      actionRoute: '/escrow',
      category: 'escrow',
    });
  },
});

// API INTEGRATION: keep these reducers for UI state, but hydrate server-owned
// account, escrow, card, credit, and profile data from typed API loaders.
// Example:
// export const loadProfile = createAsyncThunk('auth/loadProfile', async () =>
//   apiRequest<UserProfile>('/users/me'),
// );
// extraReducers: (builder) => builder.addCase(loadProfile.fulfilled, (state, action) => {
//   state.currentUser = action.payload;
// });
export const store = configureStore({
  reducer: {
    app: appReducer,
    auth: authReducer,
    escrow: escrowReducer,
    creditCard: creditCardReducer,
    creditFlow: creditFlowReducer,
    kyc: kycReducer,
    notifications: notificationsReducer,
    account: accountReducer,
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(transactionNotificationMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
