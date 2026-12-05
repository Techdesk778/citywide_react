import type { ActiveDealItem, CompletedDealItem, DisputeDealItem } from '../data/escrowData';
import { getEscrowDisplayName, formatEscrowCurrency, parseEscrowAmount } from './createEscrow';
import type { EscrowDeal, EscrowDealStatus } from '../redux/escrowSlice';
import type { EscrowRole } from '../data/createEscrow';

const statusLabel: Record<EscrowDealStatus, string> = {
  pending: 'Pending',
  awaiting_funds: 'Awaiting funds',
  funded: 'Funds locked · demo',
  shipped: 'In transit · demo',
  delivered: 'Needs your review · demo',
  released: 'Completed · demo',
  disputed: 'Under review · demo',
  resolved: 'Resolved · demo',
};

const currentStep: Record<EscrowDealStatus, ActiveDealItem['currentStep']> = {
  pending: 1,
  awaiting_funds: 1,
  funded: 2,
  shipped: 3,
  delivered: 3,
  released: 4,
  disputed: 3,
  resolved: 3,
};

export function toActiveDealItem(deal: EscrowDeal, viewAs: EscrowRole): ActiveDealItem {
  const isPendingForViewer = deal.status === 'pending' && deal.pendingForRole === viewAs;
  const actionLabel = isPendingForViewer
    ? 'Review incoming'
    : deal.status === 'awaiting_funds' && viewAs === 'buyer'
      ? 'Lock funds · demo'
      : deal.status === 'funded' && viewAs === 'seller'
        ? 'Add shipment details'
        : (deal.status === 'shipped' || deal.status === 'delivered') && viewAs === 'buyer'
          ? 'Review delivery'
          : deal.status === 'shipped'
            ? 'View shipment'
            : 'View deal';
  const actionNeeded = isPendingForViewer
    || (deal.status === 'awaiting_funds' && viewAs === 'buyer')
    || (deal.status === 'funded' && viewAs === 'seller')
    || ((deal.status === 'shipped' || deal.status === 'delivered') && viewAs === 'buyer');

  const helperText = deal.status === 'pending'
    ? isPendingForViewer
      ? `Incoming from the ${deal.creatorRole}. Review the details to continue.`
      : `Waiting for the ${deal.pendingForRole} to review this escrow.`
    : deal.status === 'awaiting_funds'
      ? 'The seller accepted. The buyer can now continue.'
      : deal.status === 'funded'
        ? 'Funds are simulated as locked. Add shipment details to continue.'
        : deal.status === 'shipped'
          ? 'Shipment is recorded in this demo. Confirm receipt to review delivery.'
          : deal.status === 'delivered'
            ? 'The buyer has confirmed receipt. Review the details before approving.'
          : deal.status === 'released'
            ? 'This demo escrow is complete.'
            : deal.status === 'resolved'
              ? 'Both parties confirmed the dispute resolution.'
            : 'This demo escrow is under review.';

  const variant: ActiveDealItem['statusVariant'] = deal.status === 'funded'
    ? 'info'
    : deal.status === 'released' || deal.status === 'resolved'
      ? 'success'
      : 'warning';

  return {
    id: deal.id,
    title: deal.form.title.trim() || 'Untitled escrow',
    category: getEscrowDisplayName(deal.form.category, deal.form.categoryOther),
    helperText,
    amount: formatEscrowCurrency(parseEscrowAmount(deal.form.amount), deal.form.currency),
    statusLabel: statusLabel[deal.status],
    statusVariant: variant,
    currentStep: currentStep[deal.status],
    actionLabel,
    actionVariant: actionNeeded ? 'primary' : 'secondary',
    iconType: deal.form.category.toLowerCase() === 'services' ? 'document' : 'box',
    isHighlighted: isPendingForViewer,
  };
}

export function toCompletedDealItem(deal: EscrowDeal): CompletedDealItem {
  return {
    id: deal.id,
    title: deal.form.title.trim() || 'Untitled escrow',
    category: getEscrowDisplayName(deal.form.category, deal.form.categoryOther),
    amount: formatEscrowCurrency(parseEscrowAmount(deal.form.amount), deal.form.currency),
    completedDate: `Completed ${new Date(deal.createdAt).toLocaleDateString('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })}`,
    statusLabel: 'Completed · funds released · demo',
  };
}

export function toDisputeDealItem(deal: EscrowDeal): DisputeDealItem {
  return {
    id: deal.id,
    title: deal.form.title.trim() || 'Untitled escrow',
    category: getEscrowDisplayName(deal.form.category, deal.form.categoryOther),
    amount: formatEscrowCurrency(parseEscrowAmount(deal.form.amount), deal.form.currency),
    reason: [deal.disputeReason, deal.disputeDetails].filter(Boolean).join(': ')
      || 'A problem was reported in this demo. No real payment is involved.',
    statusLabel: deal.status === 'resolved' ? 'Resolved' : 'Under review · demo',
    statusVariant: deal.status === 'resolved' ? 'success' : 'warning',
  };
}
