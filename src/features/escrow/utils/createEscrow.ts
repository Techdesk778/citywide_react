import {
  CURRENCY_SYMBOLS,
  type EscrowDealKind,
  type NewEscrowForm,
} from '../data/createEscrow';

export const formatEscrowAmountInput = (input: string): string => {
  const cleaned = input.replace(/[^\d.]/g, '');
  const decimalIndex = cleaned.indexOf('.');
  const wholePart = (decimalIndex === -1 ? cleaned : cleaned.slice(0, decimalIndex))
    .replace(/\./g, '');
  const fraction = decimalIndex === -1
    ? ''
    : cleaned.slice(decimalIndex + 1).replace(/\./g, '').slice(0, 2);
  const whole = wholePart ? Number(wholePart).toLocaleString('en-NG') : '';

  return decimalIndex === -1 ? whole : `${whole}.${fraction}`;
};

export const parseEscrowAmount = (value: string): number =>
  Number(value.replace(/,/g, '')) || 0;

export const formatEscrowCurrency = (value: number, currency: NewEscrowForm['currency']): string =>
  `${CURRENCY_SYMBOLS[currency]}${value.toLocaleString('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export const isEscrowBankValid = (form: NewEscrowForm): boolean =>
  Boolean(form.bank)
  && (form.bank !== 'Other' || Boolean(form.bankOther.trim()))
  && /^\d{10}$/.test(form.accountNumber);

export const isEscrowStepValid = (step: number, form: NewEscrowForm): boolean => {
  switch (step) {
    case 2: {
      const party = form.party.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(party);
      const validId = /^[a-zA-Z0-9_-]{4,}$/.test(party);
      return validEmail || validId;
    }
    case 3:
      return Boolean(
        form.title.trim()
        && form.description.trim()
        && form.notes.trim()
        && parseEscrowAmount(form.amount) > 0
        && (form.category !== 'Other' || form.categoryOther.trim()),
      );
    case 4: {
      const locationValid = form.kind === 'international'
        ? Boolean(
          form.from
          && (form.from !== 'Other' || form.fromOther.trim())
          && form.to
          && (form.to !== 'Other' || form.toOther.trim()),
        )
        : Boolean(form.from.trim() && form.to.trim());
      const carrierValid = form.carrier !== 'Other' || Boolean(form.carrierOther.trim());
      const payoutValid = form.role !== 'seller' || isEscrowBankValid(form);
      return locationValid && carrierValid && payoutValid;
    }
    default:
      return true;
  }
};

export const getEscrowStepError = (step: number, form: NewEscrowForm): string | null => {
  if (isEscrowStepValid(step, form)) return null;
  switch (step) {
    case 2:
      return 'Enter a valid email address or Citywide ID.';
    case 3:
      return 'Complete the item details and enter a price greater than zero.';
    case 4:
      return form.role === 'seller' && !isEscrowBankValid(form)
        ? 'Select your bank, specify it if you choose Other, and enter a 10-digit account number.'
        : 'Complete the delivery company and origin/destination details.';
    default:
      return 'Complete the required fields to continue.';
  }
};

export const getEscrowDisplayName = (value: string, other: string): string =>
  value === 'Other' ? other.trim() || 'Other' : value;

export const getDeliveryReferenceLabel = (kind: EscrowDealKind): string =>
  kind === 'international'
    ? 'Waybill number or tracking ID'
    : 'Waybill number or driver/rider number';
