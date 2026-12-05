import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import AppText from '@/components/app-text';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import { CustomButton } from '@/shared/components/CustomButton';
import { CustomTextInput } from '@/shared/components/CustomTextInput';
import { AppColors } from '@/shared/theme/Colors';
import {
  ACTIVE_DEALS_DATA,
  COMPLETED_DEALS_DATA,
  DEMO_DEAL_DETAILS,
  DISPUTE_DEALS_DATA,
} from '../data/escrowData';
import {
  formatEscrowCurrency,
  getDeliveryReferenceLabel,
  getEscrowDisplayName,
  parseEscrowAmount,
} from '../utils/createEscrow';
import {
  confirmEscrowDisputeResolution,
  fileEscrowDealDispute,
  setEscrowDealStatus,
  setEscrowDealWaybill,
  setEscrowViewAs,
  type EscrowDealStatus,
} from '../redux/escrowSlice';
import { ESCROW_DISPUTE_REASONS, type EscrowRole } from '../data/createEscrow';

type DetailMode = 'review' | 'shipment' | 'deal';

const getStatusLabel = (status: EscrowDealStatus): string => {
  switch (status) {
    case 'pending': return 'Pending';
    case 'awaiting_funds': return 'Awaiting buyer funds';
    case 'funded': return 'Funds locked · demo';
    case 'shipped': return 'In transit · demo';
    case 'delivered': return 'Delivery review · demo';
    case 'released': return 'Completed · funds released · demo';
    case 'disputed': return 'Under review · demo';
    case 'resolved': return 'Dispute resolved · demo';
  }
};

function DetailRow({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <View style={styles.detailRow}>
      <AppText style={styles.detailLabel}>{label}</AppText>
      <AppText style={styles.detailValue}>{value || '—'}</AppText>
    </View>
  );
}

export function EscrowDealDetailScreen(): React.JSX.Element {
  // API INTEGRATION:
  // Read dealId and mode from route params, then GET /escrow/deals/{dealId}.
  // Example screen handoff back to the list:
  // const deal = await apiRequest(`/escrow/deals/${dealId}`);
  // router.replace({
  //   pathname: '/escrow',
  //   params: { refreshedDealId: deal.id, status: deal.status },
  // });
  const { dealId: rawDealId, mode: rawMode } = useLocalSearchParams<{
    dealId?: string | string[];
    mode?: string | string[];
  }>();
  const dealId = Array.isArray(rawDealId) ? rawDealId[0] : rawDealId;
  const modeValue = Array.isArray(rawMode) ? rawMode[0] : rawMode;
  const mode: DetailMode = modeValue === 'review' || modeValue === 'shipment' ? modeValue : 'deal';
  const dispatch = useAppDispatch();
  const deal = useAppSelector((state) => state.escrow.deals.find((item) => item.id === dealId));
  const viewAs = useAppSelector((state) => state.escrow.viewAs);
  const waybill = deal?.form.waybill ?? '';
  const canFileDispute = deal?.status === 'funded'
    || deal?.status === 'shipped'
    || deal?.status === 'delivered';
  const [showDisputeForm, setShowDisputeForm] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeDetails, setDisputeDetails] = useState('');

  const sampleDeal = ACTIVE_DEALS_DATA.find((item) => item.id === dealId)
    ?? COMPLETED_DEALS_DATA.find((item) => item.id === dealId)
    ?? DISPUTE_DEALS_DATA.find((item) => item.id === dealId);
  const sampleDetails = dealId ? DEMO_DEAL_DETAILS[dealId] : undefined;

  const runDemoAction = (status: EscrowDealStatus): void => {
    if (deal) dispatch(setEscrowDealStatus({ id: deal.id, status }));
  };

  const submitDispute = (): void => {
    // API INTEGRATION:
    // POST /escrow/deals/{dealId}/disputes.
    // Example:
    // const dispute = await apiRequest(`/escrow/deals/${dealId}/disputes`, {
    //   method: 'POST',
    //   body: { reason: disputeReason, details: disputeDetails, evidenceIds: [] },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    // dispatch(replaceEscrowDeal(dispute));
    if (!deal || (!disputeReason && !disputeDetails.trim())) return;
    dispatch(fileEscrowDealDispute({
      id: deal.id,
      reason: disputeReason,
      details: disputeDetails.trim(),
      filedBy: viewAs,
    }));
    setShowDisputeForm(false);
  };

  const action = (() : { label: string; status: EscrowDealStatus } | null => {
    if (!deal) return null;
    if (deal.status === 'pending' && viewAs === deal.pendingForRole) {
      return viewAs === 'buyer'
        ? { label: 'Simulate locking funds', status: 'funded' }
        : { label: 'Accept incoming escrow', status: 'awaiting_funds' };
    }
    if (deal.status === 'awaiting_funds' && viewAs === 'buyer') {
      return { label: 'Simulate locking funds', status: 'funded' };
    }
    if (deal.status === 'funded' && viewAs === 'seller' && waybill.trim()) {
      return { label: 'Confirm shipment (demo)', status: 'shipped' };
    }
    if (deal.status === 'shipped' && viewAs === 'buyer') {
      return { label: 'Confirm delivery received (demo)', status: 'delivered' };
    }
    if (deal.status === 'delivered' && viewAs === 'buyer') {
      return { label: 'Approve & release (demo)', status: 'released' };
    }
    return null;
  })();

  const pageTitle = mode === 'review'
    ? 'Review delivery'
    : mode === 'shipment'
      ? 'Shipment details'
      : 'Escrow details';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <AppNavigationHeader
        activeKey="escrow"
        onSelectRoute={(key) => {
          if (key === 'home') router.push('/home');
          if (key === 'escrow') router.replace('/escrow');
          if (key === 'account') router.push('/account');
          if (key === 'creditCard') router.push('/creditflow');
          if (key === 'profile') router.push('/profile');
        }}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={styles.backLink}
          >
            <AppText style={styles.backLinkText}>‹  Back to escrow</AppText>
          </Pressable>

          <AppText style={styles.eyebrow}>
            {deal ? getStatusLabel(deal.status).toUpperCase() : 'SAMPLE DETAILS'}
          </AppText>
          <AppText style={styles.title}>
            {deal?.form.title || sampleDeal?.title || 'Escrow not found'}
          </AppText>
          <AppText style={styles.subtitle}>{pageTitle}</AppText>

          {!deal && !sampleDeal ? (
            <View style={styles.card}>
              <AppText style={styles.bodyText}>This escrow could not be found in the current app session.</AppText>
              <CustomButton
                title="Return to escrow"
                showArrow={false}
                onPress={() => router.replace('/escrow')}
              />
            </View>
          ) : (
            <>
              {deal && (
                <View style={styles.card}>
                  <AppText style={styles.cardTitle}>Demo party view</AppText>
                  <AppText style={styles.bodyText}>
                    Switch roles to preview the action available to each party. These are local demo states only.
                  </AppText>
                  <View style={styles.roleOptions}>
                    {(['buyer', 'seller'] as const).map((role: EscrowRole) => (
                      <Pressable
                        key={role}
                        accessibilityRole="button"
                        accessibilityState={{ selected: viewAs === role }}
                        onPress={() => dispatch(setEscrowViewAs(role))}
                        style={[styles.roleOption, viewAs === role && styles.roleOptionActive]}
                      >
                        <AppText style={[styles.roleOptionText, viewAs === role && styles.roleOptionTextActive]}>
                          {role === 'buyer' ? 'Buyer view' : 'Seller view'}
                        </AppText>
                      </Pressable>
                    ))}
                  </View>
                </View>
              )}

              <View style={styles.card}>
                <AppText style={styles.cardTitle}>
                  {mode === 'review' ? 'Agreed item and condition' : 'Deal summary'}
                </AppText>
                <DetailRow
                  label="Amount"
                  value={deal
                    ? formatEscrowCurrency(parseEscrowAmount(deal.form.amount), deal.form.currency)
                    : sampleDeal?.amount ?? ''}
                />
                <DetailRow
                  label="Category"
                  value={deal
                    ? getEscrowDisplayName(deal.form.category, deal.form.categoryOther)
                    : sampleDeal?.category ?? ''}
                />
                {deal && <DetailRow label="Other party" value={deal.form.party} />}
                <DetailRow
                  label="Description"
                  value={deal?.form.description || sampleDetails?.description || ''}
                />
                <DetailRow
                  label="Condition / terms"
                  value={deal?.form.notes || sampleDetails?.condition || ''}
                />
                <DetailRow
                  label="Inspection time"
                  value={`${deal?.form.inspectionHours ?? sampleDetails?.inspectionHours ?? '—'} hours`}
                />
              </View>

              <View style={styles.card}>
                <AppText style={styles.cardTitle}>Delivery</AppText>
                <DetailRow
                  label="Carrier"
                  value={deal
                    ? getEscrowDisplayName(deal.form.carrier, deal.form.carrierOther)
                    : sampleDetails?.carrier || 'Not applicable / not provided'}
                />
                <DetailRow
                  label={getDeliveryReferenceLabel(
                    deal?.form.kind ?? (sampleDeal?.id === '2' ? 'international' : 'domestic'),
                  )}
                  value={deal?.form.waybill || sampleDetails?.waybill || 'Not added yet'}
                />
                <DetailRow
                  label="Route"
                  value={deal
                    ? `${getEscrowDisplayName(deal.form.from, deal.form.fromOther)} → ${getEscrowDisplayName(deal.form.to, deal.form.toOther)}`
                    : sampleDetails?.from && sampleDetails.to
                      ? `${sampleDetails.from} → ${sampleDetails.to}`
                      : 'Not provided'}
                />
              </View>

              {deal && (
                <View style={styles.card}>
                  <AppText style={styles.cardTitle}>Next action</AppText>
                  <AppText style={styles.bodyText}>
                    {deal.status === 'pending' && viewAs !== deal.pendingForRole
                      ? `Waiting for the ${deal.pendingForRole} to review this incoming escrow.`
                      : deal.status === 'awaiting_funds' && viewAs !== 'buyer'
                        ? 'Waiting for the buyer to lock funds.'
                        : deal.status === 'funded' && viewAs !== 'seller'
                          ? 'Funds are marked locked in this demo. Waiting for the seller to ship.'
                          : deal.status === 'funded' && viewAs === 'seller'
                            ? `Add the ${getDeliveryReferenceLabel(deal.form.kind).toLowerCase()}, then confirm shipment.`
                          : deal.status === 'shipped' && viewAs !== 'buyer'
                            ? 'Waiting for the buyer to confirm delivery.'
                            : deal.status === 'delivered' && viewAs !== 'buyer'
                              ? 'Waiting for the buyer to approve or report a problem.'
                              : deal.status === 'released'
                                  ? 'Delivery is complete and the funds are marked released to the seller. This is a simulated demo state.'
                                : deal.status === 'disputed'
                                    ? 'A dispute has been filed and this escrow is marked under review.'
                                    : deal.status === 'resolved'
                                      ? 'Both parties confirmed that the dispute is resolved.'
                                  : 'This action only changes the local demo state; it does not move money or notify anyone.'}
                  </AppText>

                  {deal.status === 'released' && (
                    <View style={styles.completionNotice}>
                      <AppText style={styles.completionTitle}>Completed — funds released</AppText>
                      <AppText style={styles.completionText}>
                        Delivery was confirmed and the escrow is complete. No real funds are moved in this demo.
                      </AppText>
                    </View>
                  )}

                  {deal.status === 'funded' && viewAs === 'seller' && (
                    <CustomTextInput
                      label={getDeliveryReferenceLabel(deal.form.kind)}
                      value={waybill}
                      onChangeText={(value) => {
                        dispatch(setEscrowDealWaybill({ id: deal.id, waybill: value }));
                      }}
                      placeholder="Enter the shipment reference"
                    />
                  )}

                  {action && (
                    <CustomButton
                      title={action.label}
                      showArrow={false}
                      disabled={deal.status === 'funded' && !waybill.trim()}
                      onPress={() => runDemoAction(action.status)}
                    />
                  )}
                  {canFileDispute && !showDisputeForm && (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setShowDisputeForm(true)}
                      style={styles.secondaryAction}
                    >
                      <AppText style={styles.secondaryActionText}>File a dispute</AppText>
                    </Pressable>
                  )}

                  {showDisputeForm && canFileDispute && (
                    <View style={styles.disputeForm}>
                      <AppText style={styles.disputeFormTitle}>File a dispute as the {viewAs}</AppText>
                      <AppText style={styles.disputeHint}>Choose a reason or describe the issue below.</AppText>
                      <View style={styles.disputeReasons}>
                        {ESCROW_DISPUTE_REASONS.map((reason) => {
                          const selected = disputeReason === reason;
                          return (
                            <Pressable
                              key={reason}
                              accessibilityRole="button"
                              accessibilityState={{ selected }}
                              onPress={() => setDisputeReason(selected ? '' : reason)}
                              style={[styles.disputeReason, selected && styles.disputeReasonSelected]}
                            >
                              <AppText style={[
                                styles.disputeReasonText,
                                selected && styles.disputeReasonTextSelected,
                              ]}>
                                {reason}
                              </AppText>
                            </Pressable>
                          );
                        })}
                      </View>
                      <CustomTextInput
                        label="Additional details (optional)"
                        value={disputeDetails}
                        onChangeText={setDisputeDetails}
                        placeholder="Add a few details to help explain the issue"
                        multiline
                      />
                      <View style={styles.disputeActions}>
                        <Pressable
                          accessibilityRole="button"
                          onPress={() => setShowDisputeForm(false)}
                          style={styles.cancelDisputeButton}
                        >
                          <AppText style={styles.cancelDisputeText}>Cancel</AppText>
                        </Pressable>
                        <CustomButton
                          title="Submit"
                          showArrow={false}
                          style={styles.submitDisputeButton}
                          disabled={!disputeReason && !disputeDetails.trim()}
                          onPress={submitDispute}
                        />
                      </View>
                    </View>
                  )}

                  {(deal.status === 'disputed' || deal.status === 'resolved') && (
                    <View style={styles.disputeSummary}>
                      <AppText style={styles.disputeFormTitle}>Dispute filed by the {deal.disputedBy ?? 'party'}</AppText>
                      {!!deal.disputeReason && <AppText style={styles.disputeSummaryText}>{deal.disputeReason}</AppText>}
                      {!!deal.disputeDetails && <AppText style={styles.disputeSummaryText}>{deal.disputeDetails}</AppText>}
                      {deal.status === 'disputed' && deal.resolutionConfirmedBy?.includes(viewAs) && (
                        <AppText style={styles.disputeHint}>
                          You confirmed resolution. Waiting for the {viewAs === 'buyer' ? 'seller' : 'buyer'} to confirm.
                        </AppText>
                      )}
                      {deal.status === 'disputed' && !deal.resolutionConfirmedBy?.includes(viewAs) && (
                        <CustomButton
                          title="Confirm dispute resolved"
                          showArrow={false}
                          onPress={() => dispatch(confirmEscrowDisputeResolution({
                            id: deal.id,
                            confirmedBy: viewAs,
                          }))}
                        />
                      )}
                      {deal.status === 'resolved' && (
                        <View style={styles.completionNotice}>
                          <AppText style={styles.completionTitle}>Dispute resolved</AppText>
                          <AppText style={styles.completionText}>
                            Both the buyer and seller confirmed the resolution.
                          </AppText>
                        </View>
                      )}
                    </View>
                  )}
                </View>
              )}

              <AppText style={styles.demoNotice}>
                Sample details and actions are for demonstration. No payment, payout, invitation, or shipment tracking is connected.
              </AppText>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: AppColors.background },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingVertical: 28 },
  container: { width: '100%', maxWidth: 760, alignSelf: 'center', gap: 14 },
  backLink: { alignSelf: 'flex-start', paddingVertical: 4, marginBottom: 8 },
  backLinkText: { color: AppColors.infoText, fontSize: 14, fontWeight: '600' },
  eyebrow: { color: AppColors.warning, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  title: { color: AppColors.text, fontSize: 28, fontWeight: '700' },
  subtitle: { color: AppColors.textMuted, fontSize: 15, marginTop: -8, marginBottom: 4 },
  card: {
    backgroundColor: AppColors.elevatedSurface,
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 14,
    padding: 18,
  },
  cardTitle: { color: AppColors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 8 },
  bodyText: { color: AppColors.textMuted, fontSize: 14, lineHeight: 21, marginBottom: 12 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.divider,
  },
  detailLabel: { color: AppColors.textMuted, fontSize: 13, flexShrink: 0 },
  detailValue: { color: AppColors.textPrimary, fontSize: 13, fontWeight: '500', flexShrink: 1, textAlign: 'right' },
  roleOptions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  roleOption: { borderWidth: 1, borderColor: AppColors.border, borderRadius: 9, paddingHorizontal: 12, paddingVertical: 9 },
  roleOptionActive: { backgroundColor: AppColors.infoSurface, borderColor: AppColors.primary },
  roleOptionText: { color: AppColors.textMuted, fontSize: 13, fontWeight: '600' },
  roleOptionTextActive: { color: AppColors.infoText },
  secondaryAction: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.dangerBorder,
    borderRadius: 10,
    paddingVertical: 13,
    marginTop: 10,
  },
  secondaryActionText: { color: AppColors.dangerText, fontSize: 14, fontWeight: '600' },
  completionNotice: {
    backgroundColor: AppColors.successSurface,
    borderColor: AppColors.successBorder,
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
  },
  completionTitle: { color: AppColors.successText, fontSize: 15, fontWeight: '700', marginBottom: 5 },
  completionText: { color: AppColors.textMuted, fontSize: 13, lineHeight: 19 },
  disputeForm: { borderTopWidth: 1, borderTopColor: AppColors.divider, marginTop: 16, paddingTop: 16 },
  disputeFormTitle: { color: AppColors.textPrimary, fontSize: 15, fontWeight: '700', marginBottom: 5 },
  disputeHint: { color: AppColors.textMuted, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  disputeReasons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  disputeReason: {
    borderWidth: 1,
    borderColor: AppColors.border,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  disputeReasonSelected: { backgroundColor: AppColors.dangerSurface, borderColor: AppColors.dangerBorder },
  disputeReasonText: { color: AppColors.textMuted, fontSize: 13, fontWeight: '500' },
  disputeReasonTextSelected: { color: AppColors.dangerText, fontWeight: '700' },
  disputeActions: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 10, marginTop: 14 },
  submitDisputeButton: { minWidth: 100, paddingHorizontal: 22 },
  cancelDisputeButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  cancelDisputeText: { color: AppColors.textMuted, fontSize: 14, fontWeight: '600' },
  disputeSummary: { borderTopWidth: 1, borderTopColor: AppColors.divider, marginTop: 16, paddingTop: 16 },
  disputeSummaryText: { color: AppColors.dangerText, fontSize: 13, lineHeight: 19, marginTop: 6 },
  demoNotice: { color: AppColors.textSubtle, fontSize: 12, lineHeight: 18, marginVertical: 8 },
});
