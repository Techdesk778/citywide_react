import type { EscrowCurrency } from '@/features/escrow/data/createEscrow';

// API INTEGRATION:
// Replace ACCOUNT_NUMBER, ACCOUNT_BALANCE, and ACCOUNT_TRANSACTIONS with:
// GET /accounts/me, GET /accounts/me/balance, and
// GET /accounts/me/transactions?cursor=&filter=&limit=20.
// Example:
// const account = await apiRequest('/accounts/me');
// const page = await apiRequest('/accounts/me/transactions?limit=20');

export type AccountTransactionSource = 'account' | 'escrow' | 'creditCard';
export type AccountTransactionStatus = 'Successful' | 'Pending' | 'Escrow' | 'Settled' | 'Released' | 'Disputed';
export type AccountTransactionFilter = 'all' | 'in' | 'out' | 'escrow' | 'creditCard';

export interface AccountTransaction {
  id: string;
  name: string;
  description: string;
  date: string;
  sortDate: string;
  amount: number;
  fee: number;
  currency: EscrowCurrency;
  direction: 'in' | 'out';
  status: AccountTransactionStatus;
  source: AccountTransactionSource;
  reference: string;
  method: string;
}

export const ACCOUNT_NUMBER = '0123456789';
export const ACCOUNT_BALANCE = 1_284_500;

export const ACCOUNT_TRANSACTIONS: AccountTransaction[] = [
  { id: 'adaeze', name: 'Adaeze Obi', description: 'Transfer received', date: 'Dec 3 · 16:40', sortDate: '2026-12-03T16:40:00', amount: 150_000, fee: 0, currency: 'NGN', direction: 'in', status: 'Successful', source: 'account', reference: 'CW-TRF-ADAEZE', method: 'Citywide transfer' },
  { id: 'kolade', name: 'Kolade Stores', description: 'Sent to GTBank ··4410', date: 'Dec 2 · 09:12', sortDate: '2026-12-02T09:12:00', amount: 42_500, fee: 10, currency: 'NGN', direction: 'out', status: 'Successful', source: 'account', reference: 'CW-TRF-KOLADE', method: 'GTBank transfer' },
  { id: 'ikeja', name: 'Ikeja Electric', description: 'Utility payment', date: 'Dec 1 · 18:05', sortDate: '2026-12-01T18:05:00', amount: 18_000, fee: 0, currency: 'NGN', direction: 'out', status: 'Successful', source: 'account', reference: 'CW-BILL-IKEJA', method: 'Wallet payment' },
  { id: 'salary', name: 'Salary, Acme Ltd', description: 'Credit alert', date: 'Nov 29 · 08:00', sortDate: '2026-11-29T08:00:00', amount: 620_000, fee: 0, currency: 'NGN', direction: 'in', status: 'Successful', source: 'account', reference: 'CW-SALARY-ACME', method: 'Bank transfer' },
  { id: 'chinedu', name: 'Chinedu Eze', description: 'Sent to Access ··7782', date: 'Nov 27 · 13:30', sortDate: '2026-11-27T13:30:00', amount: 75_000, fee: 10, currency: 'NGN', direction: 'out', status: 'Pending', source: 'account', reference: 'CW-TRF-CHINEDU', method: 'Access Bank transfer' },
  { id: 'escrow', name: 'Escrow, gadget purchase', description: 'Secured wallet · Released on delivery', date: 'Nov 27 · 19:04', sortDate: '2026-11-27T19:04:00', amount: 140_000, fee: 0, currency: 'NGN', direction: 'out', status: 'Escrow', source: 'escrow', reference: 'CW-WALLET-ESCROW', method: 'Escrow wallet hold' },
  { id: 'repayment', name: 'Credit card repayment', description: 'Auto-debit', date: 'Nov 28 · 00:01', sortDate: '2026-11-28T00:01:00', amount: 26_000, fee: 0, currency: 'NGN', direction: 'out', status: 'Successful', source: 'account', reference: 'CW-CC-REPAYMENT', method: 'Wallet auto-debit' },
  { id: 'tolu', name: 'Tolu Bakare', description: 'Transfer received', date: 'Nov 25 · 20:14', sortDate: '2026-11-25T20:14:00', amount: 30_000, fee: 0, currency: 'NGN', direction: 'in', status: 'Successful', source: 'account', reference: 'CW-TRF-TOLU', method: 'Citywide transfer' },
];

export const formatAccountNaira = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`;

export const formatTransactionAmount = (amount: number, currency: EscrowCurrency): string =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === 'NGN' ? 0 : 2,
  }).format(amount);
