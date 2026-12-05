import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AccountTransactionFilter } from '../data/accountData';

// API INTEGRATION:
// TransactionFilter is UI-only. Transactions themselves should be loaded from
// GET /accounts/me/transactions and passed to the history/detail screens by ID.

// API INTEGRATION: this UI-only state should accompany fetched account data.
// Example: GET /accounts/me and GET /accounts/me/transactions?cursor=&filter=.
interface AccountState {
  transactionFilter: AccountTransactionFilter;
}

const initialState: AccountState = {
  transactionFilter: 'all',
};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setTransactionFilter(state, action: PayloadAction<AccountTransactionFilter>) {
      state.transactionFilter = action.payload;
    },
  },
});

export const { setTransactionFilter } = accountSlice.actions;
export default accountSlice.reducer;
