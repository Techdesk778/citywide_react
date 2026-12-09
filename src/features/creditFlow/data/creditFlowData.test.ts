import { describe, expect, it } from '@jest/globals';
import { getCreditUsageTrend, getSpendingCategories } from './creditFlowData';
import type { CardTransaction } from './creditFlowData';

const transaction = (
  id: string,
  amount: number,
  type: CardTransaction['type'],
  category = 'Retail',
  sortDate = `2026-12-0${id}T10:00:00.000Z`,
): CardTransaction => ({
  id,
  merchant: 'Demo merchant',
  category,
  date: 'Dec 1 · 10:00',
  sortDate,
  amount,
  status: 'Settled',
  type,
});

describe('credit flow spending summaries', () => {
  it('builds a chronological cumulative trend from purchases only', () => {
    const trend = getCreditUsageTrend([
      transaction('3', 300, 'purchase'),
      transaction('2', 75, 'repayment'),
      transaction('1', 100, 'purchase'),
    ]);

    expect(trend).toEqual([100, 400]);
  });

  it('groups recorded purchase amounts by their spending categories', () => {
    const categories = getSpendingCategories([
      transaction('1', 100, 'purchase', 'Retail'),
      transaction('2', 300, 'purchase', 'Transport'),
      transaction('3', 50, 'purchase', 'Retail'),
      transaction('4', 1000, 'repayment', 'Repayment'),
    ]);

    expect(categories).toEqual([
      { label: 'Transport', amount: 300, percentage: 67 },
      { label: 'Retail', amount: 150, percentage: 33 },
    ]);
  });
});
