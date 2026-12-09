import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { KycVerificationStatus } from '@/features/kyc/redux/kycSlice';
import {
  type CardTransaction,
  type DemoCreditAssessment,
} from '../data/creditFlowData';

// API INTEGRATION:
// Replace demo card/request state with server-owned payloads:
// GET /credit/cards/me and GET /credit/card-requests/{requestId}.
// Example Redux action from an API response:
// setCreditSnapshot(state, action: PayloadAction<CreditSnapshot>) {
//   state.hasActiveCard = action.payload.cardStatus === 'active';
//   state.approvalStatus = action.payload.requestStatus;
// }

interface CreditFlowState {
  hasActiveCard: boolean;
  hasRequestedCard: boolean;
  approvalStatus: 'notRequested' | 'pending' | 'approved';
  preApprovedLimit: number | null;
  creditScore: number | null;
  creditLimit: number;
  requestedLimit: number | null;
  higherLimitRequestStatus: 'notRequested' | 'pending' | 'approved';
  hardInquiries: number;
  accountOpenedAt: string | null;
  transactions: CardTransaction[];
  outstandingBalance: number;
  paidBack: number;
  deliveryDetails: CardDeliveryDetails;
}

export interface CardDeliveryDetails {
  recipient: string;
  phone: string;
  address: string;
  city: string;
}

export const canViewCreditScore = (
  hasActiveCard: boolean,
  kycStatus: KycVerificationStatus,
): boolean => hasActiveCard || kycStatus === 'verified';

const initialState: CreditFlowState = {
  hasActiveCard: false,
  hasRequestedCard: false,
  approvalStatus: 'notRequested',
  preApprovedLimit: null,
  creditScore: null,
  creditLimit: 0,
  requestedLimit: null,
  higherLimitRequestStatus: 'notRequested',
  hardInquiries: 0,
  accountOpenedAt: null,
  transactions: [],
  outstandingBalance: 0,
  paidBack: 0,
  deliveryDetails: { recipient: '', phone: '', address: '', city: '' },
};

const creditFlowSlice = createSlice({
  name: 'creditFlow',
  initialState,
  reducers: {
    approveCreditCard(state, action: PayloadAction<string>) {
      if (!state.hasRequestedCard || state.preApprovedLimit === null) return;
      state.hasActiveCard = true;
      state.approvalStatus = 'approved';
      state.creditLimit = state.preApprovedLimit;
      state.accountOpenedAt = state.accountOpenedAt ?? action.payload;
    },
    completeCardRequest(state) {
      if (state.preApprovedLimit === null || state.hasActiveCard) return;
      if (!state.hasRequestedCard && !state.hasActiveCard) state.hardInquiries += 1;
      state.hasRequestedCard = true;
      state.approvalStatus = 'pending';
    },
    requestHigherCreditLimit(state, action: PayloadAction<number>) {
      if (
        !state.hasActiveCard ||
        state.outstandingBalance > 0 ||
        state.higherLimitRequestStatus === 'pending' ||
        !Number.isSafeInteger(action.payload) ||
        action.payload <= state.creditLimit
      ) {
        return;
      }

      state.requestedLimit = action.payload;
      state.higherLimitRequestStatus = 'pending';
      state.hardInquiries += 1;
    },
    setPreApprovedCreditLimit(state, action: PayloadAction<number>) {
      if (!Number.isSafeInteger(action.payload) || action.payload <= 0) return;
      state.preApprovedLimit = action.payload;
      if (!state.hasActiveCard) state.creditLimit = action.payload;
    },
    setDemoCreditAssessment(state, action: PayloadAction<DemoCreditAssessment>) {
      const { preApprovedLimit, creditScore } = action.payload;
      if (
        state.preApprovedLimit !== null ||
        !Number.isSafeInteger(preApprovedLimit) ||
        preApprovedLimit <= 0 ||
        !Number.isSafeInteger(creditScore) ||
        creditScore < 300 ||
        creditScore > 850
      ) {
        return;
      }

      state.preApprovedLimit = preApprovedLimit;
      state.creditLimit = preApprovedLimit;
      state.creditScore = creditScore;
    },
    setApprovedCreditLimit(state, action: PayloadAction<number>) {
      if (
        state.higherLimitRequestStatus !== 'pending' ||
        !Number.isSafeInteger(action.payload) ||
        action.payload < state.creditLimit
      ) {
        return;
      }

      state.creditLimit = action.payload;
      state.preApprovedLimit = action.payload;
      state.requestedLimit = null;
      state.higherLimitRequestStatus = 'approved';
    },
    setCreditTransactions(state, action: PayloadAction<CardTransaction[]>) {
      const transactions = action.payload;
      if (transactions.some((transaction) =>
        !transaction.id ||
        !Number.isSafeInteger(transaction.amount) ||
        transaction.amount <= 0 ||
        Number.isNaN(Date.parse(transaction.sortDate)),
      )) {
        return;
      }

      state.transactions = [...transactions].sort(
        (a, b) => Date.parse(b.sortDate) - Date.parse(a.sortDate),
      );
      state.paidBack = transactions.reduce(
        (total, transaction) =>
          total + (transaction.type === 'repayment' && transaction.status === 'Settled' ? transaction.amount : 0),
        0,
      );
      const charges = transactions.reduce(
        (total, transaction) =>
          total + (transaction.type === 'purchase' ? transaction.amount : 0),
        0,
      );
      state.outstandingBalance = Math.max(charges - state.paidBack, 0);
    },
    recordCreditRepayment(state, action: PayloadAction<CardTransaction>) {
      const transaction = action.payload;
      if (
        transaction.type !== 'repayment' ||
        transaction.status !== 'Settled' ||
        state.transactions.some((item) => item.id === transaction.id) ||
        !Number.isSafeInteger(transaction.amount) ||
        transaction.amount <= 0 ||
        transaction.amount > state.outstandingBalance
      ) {
        return;
      }
      state.transactions.unshift(transaction);
      state.outstandingBalance -= transaction.amount;
      state.paidBack += transaction.amount;
    },
    recordCardExpense(state, action: PayloadAction<CardTransaction>) {
      const transaction = action.payload;
      if (
        !state.hasActiveCard ||
        transaction.type !== 'purchase' ||
        state.transactions.some((item) => item.id === transaction.id) ||
        !Number.isSafeInteger(transaction.amount) ||
        transaction.amount <= 0 ||
        state.outstandingBalance + transaction.amount > state.creditLimit
      ) {
        return;
      }
      state.transactions.unshift(transaction);
      state.outstandingBalance += transaction.amount;
    },
    setDeliveryDetails(state, action: PayloadAction<CardDeliveryDetails>) {
      state.deliveryDetails = action.payload;
    },
    resetCreditFlow() {
      return initialState;
    },
  },
});

export const {
  approveCreditCard,
  completeCardRequest,
  recordCardExpense,
  recordCreditRepayment,
  requestHigherCreditLimit,
  setCreditTransactions,
  setApprovedCreditLimit,
  setDemoCreditAssessment,
  setPreApprovedCreditLimit,
  setDeliveryDetails,
  resetCreditFlow,
} = creditFlowSlice.actions;
export default creditFlowSlice.reducer;
