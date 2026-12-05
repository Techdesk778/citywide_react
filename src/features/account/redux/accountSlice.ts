import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AccountTransactionFilter } from '../data/accountData';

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
