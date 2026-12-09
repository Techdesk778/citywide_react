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