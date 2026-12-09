import { describe, expect, it } from '@jest/globals';
import reducer, {
  setCardControl,
  setCardDetails,
  setCardFrozen,
  setDailyCap,
  setDailyCapEnabled,
} from './creditCardSlice';

describe('credit card settings state', () => {
  it('stores shared card metadata without storing the full card number or CVV', () => {
    const details = {
      cardName: 'Citywide Platinum',
      lastFour: '4821',
      expiryDate: '08/29',
    };
    const state = reducer(undefined, setCardDetails(details));

    expect(state.cardDetails).toEqual(details);
    expect(state).not.toHaveProperty('cardNumber');
    expect(state).not.toHaveProperty('cvv');
  });

  it('rejects invalid expiry dates and daily caps', () => {
    const initial = reducer(undefined, { type: 'unknown' });
    expect(reducer(initial, setCardDetails({
      ...initial.cardDetails,
      expiryDate: '13/29',
    }))).toEqual(initial);
    expect(reducer(initial, setDailyCap(0))).toEqual(initial);
  });

  it('keeps card controls and spending settings in the card feature state', () => {
    const configured = reducer(undefined, setCardControl({
      key: 'tapToPay',
      enabled: true,
    }));
    const frozen = reducer(configured, setCardFrozen(true));
    const capped = reducer(frozen, setDailyCap(50_000));
    const enabled = reducer(capped, setDailyCapEnabled(true));

    expect(enabled.controls.tapToPay).toBe(true);
    expect(enabled.frozen).toBe(true);
    expect(enabled.dailyCap).toBe(50_000);
    expect(enabled.dailyCapEnabled).toBe(true);
  });
});
