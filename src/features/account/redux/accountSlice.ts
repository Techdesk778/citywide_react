import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { ACCOUNT_BALANCE, type AccountTransactionFilter } from '../data/accountData';

// API INTEGRATION:
// TransactionFilter is UI-only. Transactions themselves should be loaded from
// GET /accounts/me/transactions and passed to the history/detail screens by ID.

// API INTEGRATION: this UI-only state should accompany fetched account data.
// Example: GET /accounts/me and GET /accounts/me/transactions?cursor=&filter=.
interface AccountState {
  transactionFilter: AccountTransactionFilter;
  balance: number;
}

const initialState: AccountState = {
  transactionFilter: 'all',
  balance: ACCOUNT_BALANCE,
};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setTransactionFilter(state, action: PayloadAction<AccountTransactionFilter>) {
      state.transactionFilter = action.payload;
    },
    debitAccountBalance(state, action: PayloadAction<number>) {
      state.balance -= action.payload;
    },
    resetAccount() {
      return initialState;
    },
  },
});

export const { setTransactionFilter, debitAccountBalance, resetAccount } = accountSlice.actions;
export default accountSlice.reducer;
