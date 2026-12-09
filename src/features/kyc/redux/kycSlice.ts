import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { KycStatus } from '../api/kycApi';

export const KYC_VERIFICATION_STEPS = ['bvn', 'nin', 'address', 'utilityBill', 'face'] as const;
export type KycVerificationStep = (typeof KYC_VERIFICATION_STEPS)[number];
export type KycVerificationStatus = KycStatus['status'];

export interface KycHomeAddress {
  streetAddress: string;
  city: string;
}

interface KycState {
  status: KycVerificationStatus;
  verification: Record<KycVerificationStep, boolean>;
  homeAddress: KycHomeAddress;
}

export interface RestoredKycSnapshot {
  status: 'verified';
  verification: Record<KycVerificationStep, true>;
  homeAddress?: KycHomeAddress;
}

const initialState: KycState = {
  status: 'not_started',
  verification: {
    bvn: false,
    nin: false,
    address: false,
    utilityBill: false,
    face: false,
  },
  homeAddress: { streetAddress: '', city: '' },
};

const kycSlice = createSlice({
  name: 'kyc',
  initialState,
  reducers: {
    completeKycStep(state, action: PayloadAction<KycVerificationStep>) {
      state.verification[action.payload] = true;
      if (state.status === 'not_started') state.status = 'pending';
    },
    saveKycHomeAddress(state, action: PayloadAction<KycHomeAddress>) {
      state.homeAddress = action.payload;
    },
    markKycVerified(state) {
      if (KYC_VERIFICATION_STEPS.every((step) => state.verification[step])) {
        state.status = 'verified';
      }
    },
    restoreKycSnapshot(state, action: PayloadAction<RestoredKycSnapshot>) {
      state.status = action.payload.status;
      state.verification = action.payload.verification;
      state.homeAddress = action.payload.homeAddress ?? initialState.homeAddress;
    },
    resetKyc() {
      return initialState;
    },
  },
});

export const {
  completeKycStep,
  markKycVerified,
  restoreKycSnapshot,
  resetKyc,
  saveKycHomeAddress,
} = kycSlice.actions;
export default kycSlice.reducer;
