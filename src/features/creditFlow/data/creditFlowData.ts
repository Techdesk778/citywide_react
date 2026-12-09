// API INTEGRATION:
// Replace CARD_TRANSACTIONS and demo card details with:
// GET /credit/limits, GET /cards/{cardId}, and GET /cards/{cardId}/transactions.
// Example:
// const limit = await apiRequest('/credit/limits');
// const transactions = await apiRequest(`/cards/${cardId}/transactions?limit=20`);

export interface DemoCreditAssessment {
  preApprovedLimit: number;
  creditScore: number;
}

export const createDemoCreditAssessment = (): DemoCreditAssessment => ({
  preApprovedLimit: 100_000 + Math.floor(Math.random() * 29) * 50_000,
  creditScore: 550 + Math.floor(Math.random() * 301),
});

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
  type: 'purchase' | 'repayment';
}

export const CARD_TRANSACTIONS: CardTransaction[] = [
  { id: 'aws', merchant: 'Amazon Web Services', category: 'Cloud & software', date: 'Oct 28 · 14:22', sortDate: '2026-10-28T14:22:00', amount: 85_400, status: 'Settled', type: 'purchase' },
  { id: 'escrow', merchant: 'Escrow downpayment', category: 'Escrow', date: 'Oct 27 · 19:04', sortDate: '2026-10-27T19:04:00', amount: 140_000, status: 'Settled', type: 'purchase' },
  { id: 'jumia', merchant: 'Jumia Nigeria', category: 'Retail', date: 'Oct 25 · 11:15', sortDate: '2026-10-25T11:15:00', amount: 22_800, status: 'Settled', type: 'purchase' },
  { id: 'uber', merchant: 'Uber Lagos', category: 'Transport', date: 'Oct 24 · 22:48', sortDate: '2026-10-24T22:48:00', amount: 11_800, status: 'Pending', type: 'purchase' },
];

export const getCreditSpending = (transactions: CardTransaction[]): number =>
  transactions.reduce(
    (total, transaction) =>
      total + (transaction.type === 'purchase' ? transaction.amount : 0),
    0,
  );

export const getCreditUsageTrend = (transactions: CardTransaction[]): number[] => {
  let runningTotal = 0;
  return [...transactions]
    .filter((transaction) => transaction.type === 'purchase')
    .sort((a, b) => Date.parse(a.sortDate) - Date.parse(b.sortDate))
    .map((transaction) => {
      runningTotal += transaction.amount;
      return runningTotal;
    });
};

export const getSpendingCategories = (
  transactions: CardTransaction[],
): { label: string; amount: number; percentage: number }[] => {
  const totals = new Map<string, number>();
  for (const transaction of transactions) {
    if (transaction.type === 'purchase') {
      totals.set(
        transaction.category,
        (totals.get(transaction.category) ?? 0) + transaction.amount,
      );
    }
  }

  const totalSpent = Array.from(totals.values()).reduce((sum, amount) => sum + amount, 0);
  return Array.from(totals, ([label, amount]) => ({
    label,
    amount,
    percentage: totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0,
  })).sort((a, b) => b.amount - a.amount);
};

export const formatNaira = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`;
