import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CreditFlowState {
  hasActiveCard: boolean;
  hasRequestedCard: boolean;
  approvalStatus: 'notRequested' | 'pending' | 'approved';
  verification: Record<VerificationStep, boolean>;
}

export type VerificationStep = 'bvn' | 'nin' | 'address' | 'utilityBill';

export const canViewCreditScore = (
  hasActiveCard: boolean,
  verification: Record<VerificationStep, boolean>,
): boolean => hasActiveCard || Object.values(verification).every(Boolean);

const initialState: CreditFlowState = {
  hasActiveCard: false,
  hasRequestedCard: false,
  approvalStatus: 'notRequested',
  verification: {
    bvn: false,
    nin: false,
    address: false,
    utilityBill: false,
  },
};

const creditFlowSlice = createSlice({
  name: 'creditFlow',
  initialState,
  reducers: {
    approveCreditCard(state) {
      state.hasActiveCard = true;
      state.approvalStatus = 'approved';
    },
    completeCardRequest(state) {
      state.hasRequestedCard = true;
      state.approvalStatus = 'pending';
    },
    completeVerificationStep(state, action: PayloadAction<VerificationStep>) {
      state.verification[action.payload] = true;
    },
  },
});

export const { approveCreditCard, completeCardRequest, completeVerificationStep } = creditFlowSlice.actions;
export default creditFlowSlice.reducer;
