import React from 'react';
import { Modal, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { CREDIT_LIMIT, formatNaira } from '../data/creditFlowData';
import { approveCreditCard, canViewCreditScore, type VerificationStep } from '../redux/creditFlowSlice';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

const scoreFactors = [
  { label: 'Payment history', value: '100% on time' },
  { label: 'Utilization', value: '17%' },
  { label: 'Account age', value: '3y 4m' },
  { label: 'Hard inquiries', value: '0' },
];

const spendCategories = [
  { label: 'Cloud & software', percentage: 33 },
  { label: 'Escrow purchases', percentage: 54 },
  { label: 'Retail & transport', percentage: 13 },
];

const verificationItems: { key: VerificationStep; label: string }[] = [
  { key: 'bvn', label: 'BVN' },
  { key: 'nin', label: 'NIN' },
  { key: 'address', label: 'Address' },
  { key: 'utilityBill', label: 'Utility bill' },
];

export const CreditScoreScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // Load GET /kyc/status, GET /credit/score, and GET /credit/card-requests.
  // Example route handoffs:
  // router.push({
  //   pathname: '/creditflow/verify',
  //   params: { requestId: request.id, returnTo: 'score' },
  // });
  // router.push({
  //   pathname: '/creditflow/settings',
  //   params: { cardId: card.id },
  // });
  const { fromVerification } = useLocalSearchParams<{ fromVerification?: string }>();
  const { width } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const approvalStatus = useAppSelector((state) => state.creditFlow.approvalStatus);
  const verification = useAppSelector((state) => state.creditFlow.verification);
  const canViewScore = canViewCreditScore(hasActiveCard, verification);
  const returnedFromVerification = fromVerification === '1';
  const isWide = width >= 850;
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
                Complete BVN, NIN, address and utility bill checks to unlock your credit score.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/creditflow/verify?returnTo=score')}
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
            <Text style={styles.label}>PRE-APPROVED CREDIT LIMIT</Text>
            <Text style={styles.metric}>{formatNaira(CREDIT_LIMIT)}</Text>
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
                  onPress={() => dispatch(approveCreditCard())}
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
              <Text style={styles.scoreCaption}>SCORE</Text>
              <Text style={styles.scoreValue}>{canViewScore ? '782' : '---'}</Text>
              <Text style={styles.scoreRating}>{canViewScore ? 'Excellent / 850' : 'VERIFY TO UNLOCK'}</Text>
            </View>
            <View style={styles.scoreSummary}>
              {canViewScore ? (
                <>
                  <Text style={styles.scoreDelta}>+18 pts this month</Text>
                  <Text style={styles.bodyText}>
                    You rank in the top 4.2% of Nigerian borrowers. Pay on time and keep usage low to stay there.
                  </Text>
                  <View style={styles.scoreMeta}>
                    <View style={styles.scoreMetaItem}>
                      <Text style={styles.label}>Default risk</Text>
                      <Text style={styles.rowTitle}>0.14%</Text>
                    </View>
                    <View style={styles.scoreMetaItem}>
                      <Text style={styles.label}>Bureau link</Text>
                      <Text style={styles.verifiedLabel}>Verified</Text>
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
            <Text style={styles.usageBadge}>17.3% used</Text>
          </View>
          <View style={styles.usageAmounts}>
            <View style={styles.usageAmount}>
              <Text style={styles.label}>Spent</Text>
              <Text style={styles.usageSpent}>{formatNaira(260_000)}</Text>
            </View>
            <View style={styles.usageAmount}>
              <Text style={styles.label}>Available</Text>
              <Text style={styles.usageAvailable}>{formatNaira(1_240_000)}</Text>
            </View>
          </View>
          <View style={styles.usageTrack}>
            <View style={styles.usageFill} />
          </View>
          <View style={styles.usageLimitRow}>
            <Text style={styles.rowDetail}>of {formatNaira(1_500_000)} limit</Text>
            <Text style={styles.rowDetail}>Safe below 30%</Text>
          </View>
          <View style={styles.paymentDue}>
            <View>
              <Text style={styles.rowDetail}>Next payment due</Text>
              <Text style={styles.rowTitle}>Nov 28, 2026</Text>
            </View>
            <View style={styles.paymentMinimum}>
              <Text style={styles.rowDetail}>Minimum</Text>
              <Text style={styles.rowTitle}>{formatNaira(26_000)}</Text>
            </View>
          </View>
          <View style={[styles.scoreColumns, styles.usageActions]}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/account')}
              style={[styles.button, styles.actionButton]}
            >
              <Text style={styles.buttonText}>Repay balance</Text>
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
          {spendCategories.map((category) => (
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
          <Text style={styles.spendingNote}>38 card transactions this year.</Text>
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
                Paying down ₦50,000 could lift your score to about 794.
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
          <Text style={styles.bodyText}>Complete all four checks to access your full credit health dashboard.</Text>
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
            onPress={() => router.push('/creditflow/verify?returnTo=score')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Verify account</Text>
          </Pressable>
        </View>
      ) : null}
    </CreditFlowPage>
  );
};
