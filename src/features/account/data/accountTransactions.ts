import { ACTIVE_DEALS_DATA, COMPLETED_DEALS_DATA, DISPUTE_DEALS_DATA } from '@/features/escrow/data/escrowData';
import type { EscrowDeal } from '@/features/escrow/redux/escrowSlice';
import { CARD_TRANSACTIONS, type CardTransaction } from '@/features/creditFlow/data/creditFlowData';
import type { AccountTransaction, AccountTransactionFilter } from './accountData';
import { ACCOUNT_TRANSACTIONS, formatTransactionAmount } from './accountData';

const parseEscrowAmount = (displayAmount: string): { amount: number; currency: AccountTransaction['currency'] } => {
  const currency: AccountTransaction['currency'] = displayAmount.includes('$') || displayAmount.includes('USD')
    ? 'USD'
    : displayAmount.includes('€')
      ? 'EUR'
      : displayAmount.includes('£')
        ? 'GBP'
        : displayAmount.includes('¥')
          ? 'CNY'
          : 'NGN';
  const amount = Number(displayAmount.replace(/[^\d.]/g, ''));
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error(`Invalid escrow transaction amount: ${displayAmount}`);
  }
  return { amount, currency };
};

const escrowStatus = (status: string): AccountTransaction['status'] => {
  if (status.toLowerCase().includes('review')) return 'Pending';
  if (status.toLowerCase().includes('transit')) return 'Escrow';
  return 'Escrow';
};

const staticEscrowTransactions: AccountTransaction[] = [
  ...ACTIVE_DEALS_DATA.map((deal, index) => {
    const { amount, currency } = parseEscrowAmount(deal.amount);
    const sortDate = `2026-11-${String(27 - index).padStart(2, '0')}T19:04:00`;
    return {
      id: `escrow-active-${deal.id}`,
      name: deal.title,
      description: deal.category,
      date: deal.statusLabel,
      sortDate,
      amount,
      fee: 0,
      currency,
      direction: 'out',
      status: escrowStatus(deal.statusLabel),
      source: 'escrow',
      reference: `CW-ESC-ACT-${deal.id}`,
      method: 'Escrow wallet hold',
    } satisfies AccountTransaction;
  }),
  ...COMPLETED_DEALS_DATA.map((deal) => {
    const { amount, currency } = parseEscrowAmount(deal.amount);
    const parsedDate = Date.parse(deal.completedDate.replace('Released ', ''));
    if (Number.isNaN(parsedDate)) throw new Error(`Invalid escrow transaction date: ${deal.completedDate}`);
    return {
      id: `escrow-completed-${deal.id}`,
      name: deal.title,
      description: deal.category,
      date: deal.completedDate,
      sortDate: new Date(parsedDate).toISOString(),
      amount,
      fee: 0,
      currency,
      direction: 'out',
      status: 'Released',
      source: 'escrow',
      reference: `CW-ESC-REL-${deal.id}`,
      method: 'Escrow release',
    } satisfies AccountTransaction;
  }),
  ...DISPUTE_DEALS_DATA.map((deal) => {
    const { amount, currency } = parseEscrowAmount(deal.amount);
    return {
      id: `escrow-dispute-${deal.id}`,
      name: deal.title,
      description: deal.reason,
      date: 'Nov 15, 2026',
      sortDate: '2026-11-15T12:00:00',
      amount,
      fee: 0,
      currency,
      direction: 'out',
      status: 'Disputed',
      source: 'escrow',
      reference: `CW-ESC-DIS-${deal.id}`,
      method: 'Escrow wallet hold',
    } satisfies AccountTransaction;
  }),
];

const mapCreditCardTransactions = (transactions: CardTransaction[]): AccountTransaction[] =>
  transactions.map((transaction) => ({
    id: `credit-${transaction.id}`,
    name: transaction.type === 'repayment' ? 'Credit card repayment' : transaction.merchant,
    description: transaction.type === 'repayment' ? 'Payment to card balance' : transaction.category,
    date: transaction.date,
    sortDate: transaction.sortDate,
    amount: transaction.amount,
    fee: 0,
    currency: 'NGN',
    direction: 'out',
    status: transaction.status === 'Settled' ? 'Settled' : 'Pending',
    source: 'creditCard',
    reference: `CW-CARD-${transaction.id.toUpperCase()}`,
    method: transaction.type === 'repayment' ? 'Citywide Naira account' : 'Citywide Platinum',
  }));

const createdEscrowTransactions = (deals: EscrowDeal[]): AccountTransaction[] =>
  deals.map((deal) => {
    const amount = Number(deal.form.amount);
    const createdAt = new Date(deal.createdAt);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error(`Invalid amount for escrow transaction ${deal.id}`);
    }
    if (Number.isNaN(createdAt.getTime())) {
      throw new Error(`Invalid creation date for escrow transaction ${deal.id}`);
    }
    const status: AccountTransaction['status'] = deal.status === 'released'
      ? 'Released'
      : deal.status === 'resolved'
        ? 'Successful'
        : deal.status === 'disputed'
          ? 'Disputed'
          : deal.status === 'pending' || deal.status === 'awaiting_funds'
            ? 'Pending'
            : 'Escrow';
    return {
      id: `escrow-created-${deal.id}`,
      name: deal.form.title,
      description: deal.form.category,
      date: createdAt.toLocaleString('en-NG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      sortDate: createdAt.toISOString(),
      amount,
      fee: 0,
      currency: deal.form.currency,
      direction: deal.form.role === 'buyer' ? 'out' : 'in',
      status,
      source: 'escrow',
      reference: `CW-ESC-${deal.id}`,
      method: 'Escrow wallet',
    };
  });

export const getAccountTransactions = (
  createdDeals: EscrowDeal[],
  cardTransactions: CardTransaction[] = CARD_TRANSACTIONS,
): AccountTransaction[] => {
  const transactions = [
    ...ACCOUNT_TRANSACTIONS,
    ...mapCreditCardTransactions(cardTransactions),
    ...staticEscrowTransactions,
    ...createdEscrowTransactions(createdDeals),
  ];
  return transactions.sort((a, b) => Date.parse(b.sortDate) - Date.parse(a.sortDate));
};

export const filterAccountTransactions = (
  transactions: AccountTransaction[],
  filter: AccountTransactionFilter,
): AccountTransaction[] => {
  if (filter === 'all') return transactions;
  if (filter === 'in' || filter === 'out') {
    return transactions.filter((transaction) => transaction.direction === filter);
  }
  return transactions.filter((transaction) => transaction.source === filter);
};

export const formatTransactionTotals = (transactions: AccountTransaction[]): string => {
  const totals = new Map<AccountTransaction['currency'], number>();
  for (const transaction of transactions) {
    totals.set(transaction.currency, (totals.get(transaction.currency) ?? 0) + transaction.amount);
  }
  const formatted = Array.from(totals, ([currency, amount]) => formatTransactionAmount(amount, currency));
  return formatted.length > 0 ? formatted.join(' · ') : formatTransactionAmount(0, 'NGN');
};

export const findAccountTransaction = (
  transactions: AccountTransaction[],
  transactionId: string,
): AccountTransaction | undefined => transactions.find((transaction) => transaction.id === transactionId);

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character] ?? character);

export const createTransactionStatementHtml = (transactions: AccountTransaction[]): string => `
  <!doctype html>
  <html>
    <head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <style>
        body { font-family: Arial, sans-serif; color: #172033; padding: 24px; }
        h1 { margin-bottom: 4px; }
        p { color: #5b6475; }
        table { border-collapse: collapse; width: 100%; margin-top: 20px; }
        th, td { border-bottom: 1px solid #dfe3eb; padding: 10px 6px; text-align: left; font-size: 12px; }
        th { background: #f3f5f8; }
      </style>
    </head>
    <body>
      <h1>Citywide account statement</h1>
      <p>${transactions.length} transactions · Generated ${escapeHtml(new Date().toLocaleDateString('en-NG'))}</p>
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Type</th><th>Amount</th><th>Status</th><th>Reference</th></tr></thead>
        <tbody>
          ${transactions.map((transaction) => `
            <tr>
              <td>${escapeHtml(transaction.date)}</td>
              <td>${escapeHtml(transaction.name)}<br/>${escapeHtml(transaction.description)}</td>
              <td>${escapeHtml(transaction.source)}</td>
              <td>${transaction.direction === 'in' ? '+' : '-'}${escapeHtml(formatTransactionAmount(transaction.amount, transaction.currency))}</td>
              <td>${escapeHtml(transaction.status)}</td>
              <td>${escapeHtml(transaction.reference)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </body>
  </html>`;
