// API INTEGRATION:
// INITIAL_NEW_ESCROW_FORM is client draft state only.
// On submit call POST /escrow/quotes, then POST /escrow/deals with
// quoteId and idempotencyKey. Pass only the returned dealId to detail screens.
// Example:
// const deal = await apiRequest('/escrow/deals', {
//   method: 'POST',
//   body: { form, quoteId },
//   idempotencyKey: crypto.randomUUID(),
// });
export type EscrowDealKind = 'domestic' | 'international';
export type EscrowRole = 'buyer' | 'seller';
export type EscrowCurrency = 'NGN' | 'USD' | 'EUR' | 'GBP' | 'CNY';
export type EscrowInspectionHours = 24 | 48 | 72;

export interface NewEscrowForm {
  kind: EscrowDealKind;
  role: EscrowRole;
  party: string;
  phone: string;
  title: string;
  category: string;
  categoryOther: string;
  amount: string;
  currency: EscrowCurrency;
  description: string;
  notes: string;
  inspectionHours: EscrowInspectionHours;
  carrier: string;
  carrierOther: string;
  waybill: string;
  from: string;
  fromOther: string;
  to: string;
  toOther: string;
  bank: string;
  bankOther: string;
  accountNumber: string;
}

export const INITIAL_NEW_ESCROW_FORM: NewEscrowForm = {
  kind: 'domestic',
  role: 'buyer',
  party: '',
  phone: '',
  title: '',
  category: 'Electronics',
  categoryOther: '',
  amount: '',
  currency: 'NGN',
  description: '',
  notes: '',
  inspectionHours: 48,
  carrier: 'GIG Logistics',
  carrierOther: '',
  waybill: '',
  from: '',
  fromOther: '',
  to: '',
  toOther: '',
  bank: '',
  bankOther: '',
  accountNumber: '',
};

export const ESCROW_CATEGORIES = ['Electronics', 'Machinery', 'Vehicles', 'Services', 'Other'];
export const ESCROW_CARRIERS = ['GIG Logistics', 'DHL', 'Kwik', 'Other'];
export const ESCROW_BANKS = ['Access Bank', 'GTBank', 'Zenith Bank', 'UBA', 'First Bank', 'Other'];
export const ESCROW_ORIGINS = ['China', 'UAE', 'UK', 'USA', 'Other'];
export const ESCROW_PORTS = ['Apapa Port', 'Tin Can Port', 'Lekki Port', 'Other'];
export const ESCROW_CURRENCIES: EscrowCurrency[] = ['USD', 'EUR', 'GBP', 'CNY'];
export const ESCROW_INSPECTION_HOURS: EscrowInspectionHours[] = [24, 48, 72];
export const ESCROW_TOTAL_STEPS = 5;
export const ESCROW_DISPUTE_REASONS = [
  'Item not received',
  'Item damaged or defective',
  'Item differs from description',
  'Seller did not deliver as agreed',
  'Payment or funding issue',
  'Other',
];

export const CURRENCY_SYMBOLS: Record<EscrowCurrency, string> = {
  NGN: '₦',
  USD: '$',
  EUR: '€',
  GBP: '£',
  CNY: '¥',
};
