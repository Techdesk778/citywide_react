import React, { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { nanoid } from '@reduxjs/toolkit';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { debitAccountBalance } from '@/features/account/redux/accountSlice';
import { addNotification } from '@/features/notifications/redux/notificationsSlice';
import { formatNaira, getSpendingCategories } from '../data/creditFlowData';
import { KYC_VERIFICATION_STEPS, type KycVerificationStep } from '@/features/kyc/redux/kycSlice';
import { approveCreditCard, canViewCreditScore, recordCreditRepayment } from '../redux/creditFlowSlice';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

const verificationItems: { key: KycVerificationStep; label: string }[] = [
  { key: 'bvn', label: 'BVN' },
  { key: 'nin', label: 'NIN' },
  { key: 'address', label: 'Address' },
  { key: 'utilityBill', label: 'Utility bill' },
  { key: 'face', label: 'Face verification' },
];

export const CreditScoreScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // Load GET /kyc/status, GET /credit/score, and GET /credit/card-requests.
  // Example route handoffs:
  // router.push({
  //   pathname: '/kyc/verify',
  //   params: { requestId: request.id, returnTo: 'score' },
  // });
  // router.push({
  //   pathname: '/creditflow/settings',
  //   params: { cardId: card.id },
  // });
  const { fromVerification, repay } = useLocalSearchParams<{ fromVerification?: string; repay?: string }>();
  const { width } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const hasRequestedCard = useAppSelector((state) => state.creditFlow.hasRequestedCard);
  const approvalStatus = useAppSelector((state) => state.creditFlow.approvalStatus);
  const verification = useAppSelector((state) => state.kyc.verification);
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const storedOutstandingBalance = useAppSelector((state) => state.creditFlow.outstandingBalance);
  const paidBack = useAppSelector((state) => state.creditFlow.paidBack);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);
  const creditScore = useAppSelector((state) => state.creditFlow.creditScore);
  const transactions = useAppSelector((state) => state.creditFlow.transactions);
  const accountOpenedAt = useAppSelector((state) => state.creditFlow.accountOpenedAt);
  const hardInquiries = useAppSelector((state) => state.creditFlow.hardInquiries);
  const outstandingBalance = hasRequestedCard || hasActiveCard ? storedOutstandingBalance : 0;
  const accountBalance = useAppSelector((state) => state.account.balance);
  const notificationCount = useAppSelector((state) => state.notifications.items.length);
  const canViewScore = canViewCreditScore(hasActiveCard, kycStatus);
  const returnedFromVerification = fromVerification === '1';
  const isWide = width >= 850;
  const [repaymentOpen, setRepaymentOpen] = useState(false);
  const [paymentType, setPaymentType] = useState<'full' | 'partial'>('full');
  const [partialAmount, setPartialAmount] = useState('');
  const [sourceExpanded, setSourceExpanded] = useState(false);
  const [accountSelected, setAccountSelected] = useState(false);
  const [repaymentError, setRepaymentError] = useState('');
  const autoOpenedRepayment = useRef(false);
  const spendingCategories = getSpendingCategories(transactions);
  const totalSpent = spendingCategories.reduce((total, category) => total + category.amount, 0);
  const utilizationPercent = creditLimit > 0
    ? Math.min((outstandingBalance / creditLimit) * 100, 100)
    : 0;
  const repaymentCount = transactions.filter(
    (transaction) => transaction.type === 'repayment' && transaction.status === 'Settled',
  ).length;
  const accountAge = accountOpenedAt
    ? (() => {
        const totalMonths = Math.max(
          0,
          (new Date().getTime() - Date.parse(accountOpenedAt)) / (1000 * 60 * 60 * 24 * 30.44),
        );
        const years = Math.floor(totalMonths / 12);
        const months = Math.floor(totalMonths % 12);
        return years > 0 ? `${years}y ${months}m` : months > 0 ? `${months} months` : 'Less than 1 month';
      })()
    : 'Not established';
  const scoreFactors = [
    { label: 'Payment history', value: repaymentCount > 0 ? `${repaymentCount} repayments recorded` : 'No repayments yet' },
    { label: 'Utilization', value: `${utilizationPercent.toFixed(1)}%` },
    { label: 'Account age', value: accountAge },
    { label: 'Hard inquiries', value: String(hardInquiries) },
  ];
  const scoreRating = creditScore === null
    ? 'ASSESSMENT PENDING'
    : creditScore >= 800
      ? 'EXCELLENT'
      : creditScore >= 740
        ? 'VERY GOOD'
        : creditScore >= 670
          ? 'GOOD'
          : creditScore >= 580 ? 'FAIR' : 'NEEDS WORK';

  useEffect(() => {
    if (repay === '1' && outstandingBalance > 0 && !autoOpenedRepayment.current) {
      autoOpenedRepayment.current = true;
      setRepaymentOpen(true);
    }
  }, [outstandingBalance, repay]);

  const amountToPay = paymentType === 'full' ? outstandingBalance : Number(partialAmount);
  const submitRepayment = (): void => {
    if (!Number.isSafeInteger(amountToPay) || amountToPay <= 0 || amountToPay > outstandingBalance) {
      setRepaymentError(`Enter an amount between ₦1 and ${formatNaira(outstandingBalance)}.`);
      return;
    }
    if (!accountSelected) {
      setRepaymentError('Select your Citywide account balance as the debit source.');
      return;
    }
    if (amountToPay > accountBalance) {
      setRepaymentError('Your account balance is not enough for this payment.');
      return;
    }

    dispatch(debitAccountBalance(amountToPay));
    const paidAt = new Date();
    dispatch(recordCreditRepayment({
      id: nanoid(),
      merchant: 'Credit card repayment',
      category: 'Repayment',
      date: paidAt.toLocaleString('en-NG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      sortDate: paidAt.toISOString(),
      amount: amountToPay,
      status: 'Settled',
      type: 'repayment',
    }));
    dispatch(addNotification({
      id: `repayment-${notificationCount + 1}`,
      title: 'Repayment successful',
      message: `${formatNaira(amountToPay)} was paid from your Citywide account balance.`,
      actionLabel: 'View credit score',
      actionRoute: '/creditflow/score',
      category: 'credit',
      createdAt: new Date().toISOString(),
      read: false,
    }));
    setRepaymentOpen(false);
    setPartialAmount('');
    setRepaymentError('');
  };
  const approvalDisplay = {
    notRequested: {
      label: 'Pre-approved',
      description: 'Complete a card request to begin approval.',
      badgeStyle: styles.approvalBadgePreapproved,
    },
    pending: {
      label: 'Waiting approval',
      description: 'Your card request is being reviewed.',
      badgeStyle: styles.approvalBadgePending,
    },
    approved: {
      label: 'Approved',
      description: 'Your card request has been approved.',
      badgeStyle: styles.approvalBadgeApproved,
    },
  }[approvalStatus];

  if (!canViewScore && !returnedFromVerification) {
    return (
      <CreditFlowPage
        eyebrow="CREDIT & SCORE"
        title="Credit health"
        subtitle="Verify your account to view your credit score."
        backLabel="Credit card"
        onBack={() => router.push('/creditflow')}
      >
        <Modal
          visible
          transparent
          animationType="fade"
          onRequestClose={() => router.replace('/creditflow/score?fromVerification=1')}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalIcon}>
                <Ionicons name="shield-checkmark-outline" size={25} color={AppColors.accent} />
              </View>
              <Text style={styles.modalTitle}>Verify your account</Text>
              <Text style={styles.modalBody}>
                Complete BVN, NIN, address, utility bill and face checks to unlock your credit score.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/kyc/verify?returnTo=score')}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Verify account</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.replace('/creditflow/score?fromVerification=1')}
                style={styles.modalCancel}
              >
                <Text style={styles.modalCancelText}>Not now</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </CreditFlowPage>
    );
  }

  return (
    <CreditFlowPage
      eyebrow="CREDIT & SCORE"
      title="Your credit health"
      subtitle="Your score, how you use your Citywide card, and what to do next."
      backLabel="Credit card"
      onBack={() => router.push('/creditflow')}
    >
      {canViewScore ? (
        <View style={styles.approvalSummary}>
          <View>
            <Text style={styles.label}>
              {approvalStatus === 'approved' ? 'APPROVED CREDIT LIMIT' : 'PRE-APPROVED CREDIT LIMIT'}
            </Text>
            <Text style={styles.metric}>{formatNaira(creditLimit)}</Text>
            <Text style={styles.rowDetail}>{approvalDisplay.description}</Text>
          </View>
          <View style={styles.approvalStatusColumn}>
            <Text style={[styles.approvalBadge, approvalDisplay.badgeStyle]}>
              {approvalDisplay.label}
            </Text>
            {approvalStatus === 'pending' ? (
              <>
                {/* API INTEGRATION: remove this demo approval control.
                 Example approval status refresh:
                 const request = await apiRequest(`/credit/card-requests/${requestId}`);
                 dispatch(setCreditRequestStatus(request.status));
                 Production approval decisions belong on a secured server.
                */}
                <Pressable
                  accessibilityRole="button"
                  onPress={() => dispatch(approveCreditCard(new Date().toISOString()))}
                  style={styles.approvalDemoButton}
                >
                  <Text style={styles.approvalDemoText}>Approve request (demo)</Text>
                </Pressable>
              </>
            ) : null}
          </View>
        </View>
      ) : null}
      <View style={[styles.scoreColumns, !isWide && styles.scoreColumnsStacked]}>
        <View style={[styles.panel, styles.scorePanel, { width: isWide ? '49%' : '100%' }]}>
          <View style={[styles.scoreOverview, !isWide && styles.scoreOverviewStacked]}>
            <View style={styles.scoreRing}>
              <Text style={styles.scoreCaption}>DEMO SCORE</Text>
              <Text style={styles.scoreValue}>{creditScore ?? '---'}</Text>
              <Text style={styles.scoreRating}>{canViewScore ? scoreRating : 'VERIFY TO UNLOCK'}</Text>
            </View>
            <View style={styles.scoreSummary}>
              {canViewScore ? (
                <>
                  <Text style={styles.bodyText}>
                    This sample score was assigned after your demo BVN and identity checks. Payment history, utilization, account age, and inquiries below reflect your recorded app activity.
                  </Text>
                  <View style={styles.scoreMeta}>
                    <View style={styles.scoreMetaItem}>
                      <Text style={styles.label}>BVN check</Text>
                      <Text style={styles.verifiedLabel}>{verification.bvn ? 'Complete' : 'Pending'}</Text>
                    </View>
                    <View style={styles.scoreMetaItem}>
                      <Text style={styles.label}>Score source</Text>
                      <Text style={styles.rowTitle}>Demo assessment</Text>
                    </View>
                  </View>
                </>
              ) : (
                <Text style={styles.bodyText}>Complete identity verification to unlock your credit score.</Text>
              )}
            </View>
          </View>
        </View>

        <View style={[styles.panel, styles.usagePanel, { width: isWide ? '49%' : '100%' }]}>
          <View style={styles.panelHeading}>
            <Text style={styles.panelTitle}>Card usage</Text>
            <Text style={styles.usageBadge}>{utilizationPercent.toFixed(1)}% used</Text>
          </View>
          <View style={styles.usageAmounts}>
            <View style={styles.usageAmount}>
              <Text style={styles.label}>Credit used</Text>
              <Text style={styles.usageSpent}>{formatNaira(outstandingBalance)}</Text>
            </View>
            <View style={styles.usageAmount}>
              <Text style={styles.label}>Available</Text>
              <Text style={styles.usageAvailable}>{formatNaira(Math.max(creditLimit - outstandingBalance, 0))}</Text>
            </View>
          </View>
          <View style={styles.usageTrack}>
            <View
              style={[
                styles.usageFill,
                utilizationPercent >= 70 && { backgroundColor: AppColors.dangerText },
                { width: `${utilizationPercent}%` },
              ]}
            />
          </View>
          <View style={styles.usageLimitRow}>
            <Text style={styles.rowDetail}>of {formatNaira(creditLimit)} limit</Text>
            <Text style={styles.rowDetail}>Safe below 30%</Text>
          </View>
          <View style={styles.paymentDue}>
            <View>
              <Text style={styles.rowDetail}>Outstanding balance</Text>
              <Text style={styles.rowTitle}>{formatNaira(outstandingBalance)}</Text>
            </View>
            <View style={styles.paymentMinimum}>
              <Text style={styles.rowDetail}>Paid back</Text>
              <Text style={styles.rowTitle}>{formatNaira(paidBack)}</Text>
            </View>
          </View>
          <View style={[styles.scoreColumns, styles.usageActions]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                if (!hasActiveCard) {
                  router.push(hasRequestedCard ? '/creditflow/approval' : '/creditflow/limit');
                  return;
                }
                if (outstandingBalance <= 0) {
                  router.push('/creditflow');
                  return;
                }
                setPaymentType('full');
                setSourceExpanded(false);
                setAccountSelected(false);
                setRepaymentError('');
                setRepaymentOpen(true);
              }}
              style={[styles.button, styles.actionButton]}
            >
              <Text style={styles.buttonText}>
                {hasActiveCard
                  ? outstandingBalance > 0 ? 'Repay balance' : 'Request new limit'
                  : hasRequestedCard ? 'View request status' : 'Request limit'}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/settings')}
              style={[styles.buttonSecondary, styles.settingsButton]}
            >
              <Text style={styles.buttonText}>Card settings</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <View style={[styles.scoreColumns, !isWide && styles.scoreColumnsStacked]}>
        <View style={[styles.panel, { width: isWide ? '49%' : '100%' }]}>
          <Text style={styles.panelTitle}>Where your spend goes</Text>
          {spendingCategories.map((category) => (
            <View key={category.label} style={styles.categoryRow}>
              <View style={styles.categoryHeading}>
                <Text style={styles.rowDetail}>{category.label}</Text>
                <Text style={styles.categoryValue}>{category.percentage}%</Text>
              </View>
              <View style={styles.categoryTrack}>
                <View style={[styles.categoryFill, { width: `${category.percentage}%` }]} />
              </View>
            </View>
          ))}
          {spendingCategories.length === 0 ? (
            <Text style={styles.spendingNote}>Card spending will appear here as transactions are recorded.</Text>
          ) : null}
          <Text style={styles.spendingNote}>
            {transactions.filter((transaction) => transaction.type === 'purchase').length} card transactions · {formatNaira(totalSpent)} spent
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/creditflow/transactions')}
            style={styles.buttonSecondary}
          >
            <Text style={styles.buttonText}>View card transactions →</Text>
          </Pressable>
        </View>

        <View style={[styles.panel, { width: isWide ? '49%' : '100%' }]}>
          <Text style={styles.panelTitle}>Score factors</Text>
          {canViewScore ? (
            <>
              {scoreFactors.map((factor) => (
                <View key={factor.label} style={styles.factorRow}>
                  <Text style={styles.factorLabel}>{factor.label}</Text>
                  <Text style={styles.factorValue}>{factor.value}</Text>
                </View>
              ))}
              <Text style={styles.spendingNote}>
                Score factors reflect recorded repayments, card utilization, account age, and limit requests.
              </Text>
            </>
          ) : (
            <Text style={styles.spendingNote}>Score factors will be available after verification.</Text>
          )}
        </View>
      </View>
      {!canViewScore ? (
        <View style={styles.verificationBanner}>
          <Text style={styles.actionEyebrow}>ACTION NEEDED</Text>
          <Text style={styles.panelTitle}>Verify your account to unlock your credit score</Text>
          <Text style={styles.bodyText}>Complete all {KYC_VERIFICATION_STEPS.length} checks to access your full credit health dashboard.</Text>
          <View style={styles.verificationChips}>
            {verificationItems.map((item) => {
              const isComplete = verification[item.key];
              return (
                <Text
                  key={item.key}
                  style={[styles.verificationChip, isComplete ? styles.verificationChipComplete : styles.verificationChipPending]}
                >
                  {item.label}{isComplete ? ' done' : ' pending'}
                </Text>
              );
            })}
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/kyc/verify?returnTo=score')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Verify account</Text>
          </Pressable>
        </View>
      ) : null}
      <Modal
        visible={repaymentOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setRepaymentOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, styles.repaymentModalCard]}>
            <Text style={styles.modalTitle}>Repay card balance</Text>
            <Text style={styles.modalBody}>
              Outstanding balance: {formatNaira(outstandingBalance)}
            </Text>
            <View style={styles.repaymentModeRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: paymentType === 'full' }}
                onPress={() => {
                  setPaymentType('full');
                  setRepaymentError('');
                }}
                style={[styles.repaymentMode, paymentType === 'full' && styles.repaymentModeSelected]}
              >
                <Text style={[styles.repaymentModeText, paymentType === 'full' && styles.repaymentModeTextSelected]}>
                  Pay full
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: paymentType === 'partial' }}
                onPress={() => {
                  setPaymentType('partial');
                  setRepaymentError('');
                }}
                style={[styles.repaymentMode, paymentType === 'partial' && styles.repaymentModeSelected]}
              >
                <Text style={[styles.repaymentModeText, paymentType === 'partial' && styles.repaymentModeTextSelected]}>
                  Pay part
                </Text>
              </Pressable>
            </View>
            {paymentType === 'partial' ? (
              <TextInput
                accessibilityLabel="Partial repayment amount"
                value={partialAmount}
                onChangeText={(value) => {
                  setPartialAmount(value.replace(/\D/g, ''));
                  setRepaymentError('');
                }}
                placeholder="Enter amount"
                placeholderTextColor={AppColors.textSubtle}
                keyboardType="number-pad"
                style={styles.repaymentInput}
              />
            ) : null}
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: sourceExpanded, selected: accountSelected }}
              onPress={() => setSourceExpanded((expanded) => !expanded)}
              style={styles.repaymentSource}
            >
              <Text style={styles.repaymentSourceText}>
                {accountSelected ? 'Citywide account balance selected' : 'Select debit account balance'}
              </Text>
              <Ionicons
                name={sourceExpanded ? 'chevron-up' : 'chevron-down'}
                size={18}
                color={AppColors.textMuted}
              />
            </Pressable>
            {sourceExpanded ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setAccountSelected(true);
                  setSourceExpanded(false);
                  setRepaymentError('');
                }}
                style={styles.repaymentSourceOption}
              >
                <Text style={styles.repaymentSourceText}>
                  Citywide Naira account · {formatNaira(accountBalance)}
                </Text>
                <Ionicons name="wallet-outline" size={18} color={AppColors.accent} />
              </Pressable>
            ) : null}
            {repaymentError ? <Text style={styles.repaymentError}>{repaymentError}</Text> : null}
            <Pressable
              accessibilityRole="button"
              disabled={!accountSelected || amountToPay <= 0}
              onPress={submitRepayment}
              style={[styles.button, (!accountSelected || amountToPay <= 0) && styles.buttonDisabled]}
            >
              <Text style={styles.buttonText}>
                Pay {formatNaira(amountToPay > 0 ? amountToPay : 0)}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => setRepaymentOpen(false)}
              style={styles.modalCancel}
            >
              <Text style={styles.modalCancelText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </CreditFlowPage>
  );
};
