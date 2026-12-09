export type PaymentStatus = 'settled' | 'pending' | 'overdue';

export interface CreditCardSummaryData {
  cardName: string;
  maskedNumber: string;
  used: number;
  available: number;
  limit: number;
  limitLabel?: string;
  requestedLimit?: number | null;
  amountDue: number;
  dueDate: string;
  billingCycle: string;
  interestRate: number;
  paidBack: number;
  paymentStatus: PaymentStatus;
  trend: number[];
}

export interface CreditCardSummaryProps {
  data: CreditCardSummaryData;
  hasExistingLimit?: boolean;
  actionLabel?: string;
  onRequestLimit?: () => void;
  onViewCardInfo?: () => void;
}
