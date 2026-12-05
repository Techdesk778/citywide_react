import type { ReactNode } from 'react';

export type { UserProfile } from '@/shared/types/user';

/* ---------- Navigation ---------- */
export type RouteKey = 'home' | 'escrow' | 'account' | 'creditCard' | 'profile';

export interface NavItem {
  key: RouteKey;
  label: string;
  icon?: ReactNode;
}

export interface NavFooterItem {
  label: string;
  icon?: ReactNode;
  onPress: () => void;
}

export interface NavMenuProps {
  items: NavItem[];
  activeKey: RouteKey;
  onSelect: (key: RouteKey) => void;
  /** 'sidebar' for tablets/web, 'bottom' for phones */
  variant?: 'sidebar' | 'bottom' | 'dropdown';
  /** Rendered above the items (sidebar only), e.g. logo */
  header?: ReactNode;
  /** Pinned to the bottom of the sidebar, e.g. "Contact us" */
  footerItem?: NavFooterItem;
}

/* ---------- Credit card ---------- */
export type PaymentStatus = 'settled' | 'pending' | 'overdue';

export interface CreditCardSummaryData {
  cardName: string;
  maskedNumber: string;
  used: number;
  available: number;
  limit: number;
  amountDue: number;
  dueDate: string;
  billingCycle: string;
  interestRate: number;
  paidBack: number;
  paymentStatus: PaymentStatus;
  /** Monthly usage, oldest first */
  trend: number[];
}

export interface CreditCardSummaryProps {
  data: CreditCardSummaryData;
  hasRequestedCard?: boolean;
  onRequestLimit?: () => void;
  onViewCardInfo?: () => void;
}

/* ---------- Add cash ---------- */
export interface CashPreset {
  id: string;
  amount: number;
  label: string;
}

export interface AddCashProps {
  presets: CashPreset[];
  title?: string;
  comingSoon?: boolean;
  onSubmit: (amount: number) => void;
}

/* ---------- Take action ---------- */
export interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  icon?: ReactNode;
}

export interface TakeActionProps {
  title?: string;
  actions: ActionItem[];
  onPressAction: (action: ActionItem) => void;
}

/* ---------- Promo ---------- */
export interface PromoData {
  title: string;
  subtitle: string;
  cta: string;
}