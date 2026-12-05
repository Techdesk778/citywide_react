import { createElement } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import { DEMO_CARD_LAST_FOUR } from '@/shared/data/demoAccount';
import type {
  ActionItem, CashPreset, CreditCardSummaryData,
  NavFooterItem, NavItem, PromoData,
} from './types';

export const navItems: NavItem[] = [
  { key: 'home', label: 'Home', icon: createElement(Ionicons, { name: 'home-outline', size: 16, color: AppColors.textMuted }) },
  { key: 'creditCard', label: 'Credit card', icon: createElement(Ionicons, { name: 'card-outline', size: 16, color: AppColors.textMuted }) },
  { key: 'escrow', label: 'Escrow', icon: createElement(Ionicons, { name: 'shield-checkmark-outline', size: 16, color: AppColors.textMuted }) },
  { key: 'account', label: 'Account', icon: createElement(Ionicons, { name: 'wallet-outline', size: 16, color: AppColors.textMuted }) },
  { key: 'profile', label: 'Profile', icon: createElement(Ionicons, { name: 'person-circle-outline', size: 16, color: AppColors.textMuted }) },
];

export const navFooter: Omit<NavFooterItem, 'onPress'> = {
  label: 'Contact us',
};

export const creditCard: CreditCardSummaryData = {
  cardName: 'Citywide Black',
  maskedNumber: DEMO_CARD_LAST_FOUR,
  used: 184500,
  available: 315500,
  limit: 500000,
  amountDue: 12400,
  dueDate: 'Nov 28',
  billingCycle: 'Nov 1 – Nov 30',
  interestRate: 10,
  paidBack: 12400,
  paymentStatus: 'settled',
  trend: [60, 80, 70, 100, 85, 128],
};

export const cashPresets: CashPreset[] = [
  { id: '20k', amount: 20000, label: '₦20K' },
  { id: '50k', amount: 50000, label: '₦50K' },
  { id: '100k', amount: 100000, label: '₦100K' },
];

export const promo: PromoData = {
  title: 'Save and earn 12% a year',
  subtitle: 'Start a plan in under a minute.',
  cta: 'Start plan',
};

export const takeActions: ActionItem[] = [
  {
    id: 'credit-score',
    title: 'Check your credit score',
    subtitle: 'See if you qualify for a higher limit',
    icon: createElement(Ionicons, { name: 'stats-chart-outline', size: 20, color: AppColors.chip }),
  },
  {
    id: 'auto-save',
    title: 'Automate savings',
    subtitle: 'Coming soon',
    icon: createElement(Ionicons, { name: 'wallet-outline', size: 20, color: AppColors.chip }),
  },
];



