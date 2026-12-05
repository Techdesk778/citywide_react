// API INTEGRATION:
// Replace these demo arrays and detail maps with typed responses from:
// GET /escrow/deals, GET /escrow/deals/{dealId}, and GET /escrow/stats.
// Example:
// const deals = await apiRequest('/escrow/deals?status=active');
// const detail = await apiRequest(`/escrow/deals/${dealId}`);
export interface EscrowStatItem {
  id: string;
  title: string;
  count: string;
  subtitle: string;
  countTone?: 'default' | 'warning';
}

export type DealStep = 1 | 2 | 3 | 4;

export interface ActiveDealItem {
  id: string;
  title: string;
  category: string;
  helperText: string;
  amount: string;
  statusLabel: string;
  statusVariant: 'warning' | 'info' | 'success';
  currentStep: DealStep;
  actionLabel: string;
  actionVariant: 'primary' | 'secondary';
  iconType: 'box' | 'document';
  isHighlighted?: boolean;
}

export interface CompletedDealItem {
  id: string;
  title: string;
  category: string;
  amount: string;
  completedDate: string;
  statusLabel: string;
}

export interface DisputeDealItem {
  id: string;
  title: string;
  category: string;
  amount: string;
  reason: string;
  statusLabel: string;
  statusVariant?: 'warning' | 'success';
}

export interface DemoDealDetails {
  description: string;
  condition: string;
  carrier?: string;
  waybill?: string;
  from?: string;
  to?: string;
  inspectionHours?: number;
}

export const DEMO_DEAL_DETAILS: Record<string, DemoDealDetails> = {
  '1': {
    description: 'MacBook Pro M4 Max, as listed in this sample deal.',
    condition: 'Sample condition details: inspect the item against the agreed description.',
    carrier: 'GIG Logistics',
    waybill: 'DEMO-WAYBILL-001',
    from: 'Lagos',
    to: 'Abuja',
    inspectionHours: 48,
  },
  '2': {
    description: 'Solar inverter consignment, as listed in this sample deal.',
    condition: 'Sample condition details are not part of this demo listing.',
    carrier: 'DHL',
    waybill: 'DEMO-WAYBILL-002',
    from: 'China',
    to: 'Apapa Port',
    inspectionHours: 72,
  },
  '3': {
    description: 'Enterprise design system service engagement.',
    condition: 'Review the agreed deliverables with the service provider.',
    inspectionHours: 48,
  },
  c1: {
    description: 'DJI Mavic 3 Pro Cine Combo.',
    condition: 'Completed sample escrow.',
    inspectionHours: 48,
  },
  c2: {
    description: 'Smart Contract Security Audit.',
    condition: 'Completed sample escrow.',
    inspectionHours: 48,
  },
  d1: {
    description: 'Industrial Lithium Battery Pack.',
    condition: 'A specification mismatch was reported in this sample dispute.',
    inspectionHours: 48,
  },
};

export const ESCROW_HEADER_DATA = {
  breadcrumbParent: 'Home',
  breadcrumbCurrent: 'Escrow',
  accountLabel: 'Account',
  pageTitle: 'Escrow',
  pageSubtitle: 'Your deals, protected from start to finish.',
  newEscrowButton: 'New escrow',
  sectionTitle: 'Your deals',
  searchPlaceholder: 'Search deals',
  footerGuarantee: 'You control when funds are released.',
  footerLink: 'How escrow works',
};

export const ESCROW_STATS_DATA: EscrowStatItem[] = [
  {
    id: 'active',
    title: 'Active deals',
    count: '03',
    subtitle: 'All ongoing deals',
    countTone: 'default',
  },
  {
    id: 'review',
    title: 'Needs your review',
    count: '01',
    subtitle: 'Check before releasing funds',
    countTone: 'warning',
  },
  {
    id: 'transit',
    title: 'In transit',
    count: '01',
    subtitle: 'Waiting for delivery',
    countTone: 'default',
  },
];

export const ACTIVE_DEALS_DATA: ActiveDealItem[] = [
  {
    id: '1',
    title: 'MacBook Pro M4 Max',
    category: 'Electronics',
    helperText: 'Review the delivery before releasing funds.',
    amount: '₦2,000,000',
    statusLabel: 'Needs your review',
    statusVariant: 'warning',
    currentStep: 3,
    actionLabel: 'Review delivery',
    actionVariant: 'primary',
    iconType: 'box',
    isHighlighted: true,
  },
  {
    id: '2',
    title: 'Solar inverter consignment',
    category: 'Equipment',
    helperText: 'Your funds stay protected until you approve.',
    amount: '$4,500 USD',
    statusLabel: 'In transit',
    statusVariant: 'info',
    currentStep: 3,
    actionLabel: 'View shipment',
    actionVariant: 'secondary',
    iconType: 'box',
  },
  {
    id: '3',
    title: 'Enterprise design system',
    category: 'Services',
    helperText: 'Review the agreed work and payment details.',
    amount: '$20,000 USD',
    statusLabel: 'In progress',
    statusVariant: 'success',
    currentStep: 1,
    actionLabel: 'View deal',
    actionVariant: 'secondary',
    iconType: 'document',
  },
];

export const COMPLETED_DEALS_DATA: CompletedDealItem[] = [
  {
    id: 'c1',
    title: 'DJI Mavic 3 Pro Cine Combo',
    category: 'Electronics',
    amount: '₦3,450,000',
    completedDate: 'Released Nov 18, 2026',
    statusLabel: 'Completed',
  },
  {
    id: 'c2',
    title: 'Smart Contract Security Audit',
    category: 'Services',
    amount: '$8,200 USD',
    completedDate: 'Released Nov 10, 2026',
    statusLabel: 'Completed',
  },
];

export const DISPUTE_DEALS_DATA: DisputeDealItem[] = [
  {
    id: 'd1',
    title: 'Industrial Lithium Battery Pack',
    category: 'Equipment',
    amount: '$3,100 USD',
    reason: 'Specification mismatch reported during inspection. Funds frozen in custody.',
    statusLabel: 'Under arbitration',
  },
];