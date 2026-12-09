import { DEMO_CARD_LAST_FOUR } from '@/shared/data/demoAccount';

export interface CreditCardDetails {
  cardName: string;
  lastFour: string;
  expiryDate: string;
}

export const DEMO_CARD_DETAILS: CreditCardDetails = {
  cardName: 'Citywide Platinum',
  lastFour: DEMO_CARD_LAST_FOUR,
  expiryDate: '08/29',
};

export const DEMO_CARD_CVV = '000';
