// API INTEGRATION:
// Replace CREDIT_LIMIT and CARD_TRANSACTIONS with:
// GET /credit/limits, GET /cards/{cardId}, and GET /cards/{cardId}/transactions.
// Example:
// const limit = await apiRequest('/credit/limits');
// const transactions = await apiRequest(`/cards/${cardId}/transactions?limit=20`);
export const CREDIT_LIMIT = 2_500_000;

export const CREDIT_STEPS = [
  { number: '1', title: 'Request', detail: 'Choose your card and delivery address' },
  { number: '2', title: 'Verify', detail: 'BVN, NIN, address and utility bill' },
  { number: '3', title: 'Check limit', detail: 'See the limit you qualify for' },
  { number: '4', title: 'Approval', detail: 'We review and approve, then ship' },
];

export interface CardTransaction {
  id: string;
  merchant: string;
  category: string;
  date: string;
  sortDate: string;
  amount: number;
  status: 'Settled' | 'Pending';
}

export const CARD_TRANSACTIONS: CardTransaction[] = [
  { id: 'aws', merchant: 'Amazon Web Services', category: 'Cloud & software', date: 'Oct 28 · 14:22', sortDate: '2026-10-28T14:22:00', amount: 85_400, status: 'Settled' },
  { id: 'escrow', merchant: 'Escrow downpayment', category: 'Escrow', date: 'Oct 27 · 19:04', sortDate: '2026-10-27T19:04:00', amount: 140_000, status: 'Settled' },
  { id: 'jumia', merchant: 'Jumia Nigeria', category: 'Retail', date: 'Oct 25 · 11:15', sortDate: '2026-10-25T11:15:00', amount: 22_800, status: 'Settled' },
  { id: 'uber', merchant: 'Uber Lagos', category: 'Transport', date: 'Oct 24 · 22:48', sortDate: '2026-10-24T22:48:00', amount: 11_800, status: 'Pending' },
];

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`;
