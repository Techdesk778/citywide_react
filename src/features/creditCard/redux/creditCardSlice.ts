import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { DEMO_CARD_DETAILS, type CreditCardDetails } from '../data/cardData';

export type CardControlKey =
  | 'onlinePayments'
  | 'internationalPayments'
  | 'atmWithdrawals'
  | 'tapToPay';

interface CreditCardState {
  cardDetails: CreditCardDetails;
  controls: Record<CardControlKey, boolean>;
  frozen: boolean;
  dailyCapEnabled: boolean;
  dailyCap: number | null;
}

const initialState: CreditCardState = {
  cardDetails: { ...DEMO_CARD_DETAILS },
  controls: {
    onlinePayments: true,
    internationalPayments: true,
    atmWithdrawals: true,
    tapToPay: false,
  },
  frozen: false,
  dailyCapEnabled: false,
  dailyCap: null,
};

const creditCardSlice = createSlice({
  name: 'creditCard',
  initialState,
  reducers: {
    setCardDetails(state, action: PayloadAction<CreditCardDetails>) {
      const details = action.payload;
      const expiry = /^(\d{2})\/\d{2}$/.exec(details.expiryDate);
      if (
        !details.cardName.trim() ||
        !/^\d{4}$/.test(details.lastFour) ||
        !expiry ||
        Number(expiry[1]) < 1 ||
        Number(expiry[1]) > 12
      ) {
        return;
      }
      state.cardDetails = { ...details };
    },
    setCardControl(state, action: PayloadAction<{ key: CardControlKey; enabled: boolean }>) {
      state.controls[action.payload.key] = action.payload.enabled;
    },
    setCardFrozen(state, action: PayloadAction<boolean>) {
      state.frozen = action.payload;
    },
    setDailyCapEnabled(state, action: PayloadAction<boolean>) {
      state.dailyCapEnabled = action.payload;
    },
    setDailyCap(state, action: PayloadAction<number>) {
      if (!Number.isSafeInteger(action.payload) || action.payload <= 0) return;
      state.dailyCap = action.payload;
    },
    resetCreditCard() {
      return initialState;
    },
  },
});

export const {
  resetCreditCard,
  setCardControl,
  setCardDetails,
  setCardFrozen,
  setDailyCap,
  setDailyCapEnabled,
} = creditCardSlice.actions;
export default creditCardSlice.reducer;
