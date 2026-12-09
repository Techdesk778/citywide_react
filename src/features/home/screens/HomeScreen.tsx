
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import { ACTIVE_DEALS_DATA } from '@/features/escrow/data/escrowData';
import { CreditCardSummary } from '@/features/creditFlow/components/CreditCardSummary';
import { AppColors } from '@/shared/theme/Colors';
import { AddCash } from '../components/AddCash';
import { TakeAction } from '../components/TakeAction';
import { cashPresets, navItems, promo, takeActions } from '../data/data';
import type { RouteKey } from '../data/types';
import { formatNaira } from '../data/format';
import { styles } from '../styles/HomeScreen.styles';
import { useAppSelector } from '@/core/reduxHooks';
import { getCreditUsageTrend } from '@/features/creditFlow/data/creditFlowData';

const WIDE_BREAKPOINT = 768;

export const HomeScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // Load server-owned profile, card summary, balance, and active escrow data here.
  // Example:
  // const [profile, wallet, card, escrowDeals] = await Promise.all([
  //   apiRequest('/users/me'),
  //   apiRequest('/accounts/me/balance'),
  //   apiRequest('/accounts/me/card-summary'),
  //   apiRequest('/escrow/deals?status=active'),
  // ]);
  // Pass IDs to child screens using typed route params:
  // router.push({ pathname: '/escrow/[dealId]', params: { dealId } });
  const { width } = useWindowDimensions();
  const wide = width >= WIDE_BREAKPOINT;
  const selectedRoute = useAppSelector((state) => state.app.activeHomeRoute);
  const user = useAppSelector((state) => state.auth.currentUser);
  const createdDeals = useAppSelector((state) => state.escrow.deals);
  const creditFlow = useAppSelector((state) => state.creditFlow);
  const cardDetails = useAppSelector((state) => state.creditCard.cardDetails);
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const hasCreditRequest = creditFlow.hasRequestedCard || creditFlow.hasActiveCard;
  const outstandingBalance = creditFlow.outstandingBalance;
  const displayedUsed = creditFlow.hasActiveCard ? outstandingBalance : 0;
  const displayedLimit = hasCreditRequest || kycStatus === 'verified'
    ? creditFlow.creditLimit
    : 0;
  const creditCardData = {
    cardName: cardDetails.cardName,
    maskedNumber: cardDetails.lastFour,
    dueDate: 'Not due',
    billingCycle: 'Current cycle',
    interestRate: 10,
    used: displayedUsed,
    available: creditFlow.hasActiveCard
      ? Math.max(displayedLimit - outstandingBalance, 0)
      : 0,
    limit: displayedLimit,
    limitLabel: creditFlow.approvalStatus === 'approved'
      ? 'Approved credit limit'
      : hasCreditRequest
        ? 'Requested credit limit'
        : kycStatus === 'verified' ? 'Pre-approved credit limit' : 'Verify BVN to check your limit',
    requestedLimit: creditFlow.requestedLimit,
    amountDue: creditFlow.hasActiveCard ? outstandingBalance : 0,
    paidBack: creditFlow.paidBack,
    paymentStatus: outstandingBalance === 0 ? 'settled' as const : 'pending' as const,
    trend: getCreditUsageTrend(creditFlow.transactions),
  };
  const route: RouteKey = navItems.find((item) => item.key === selectedRoute)?.key ?? 'home';
  const activeEscrowCount = ACTIVE_DEALS_DATA.length + createdDeals.filter(
    (deal) => !['released', 'disputed', 'resolved'].includes(deal.status),
  ).length;

  const checkCreditLimit = (): void => {
    if (hasCreditRequest || kycStatus === 'verified') {
      router.push('/creditflow/limit');
      return;
    }

    Alert.alert(
      'Verify your account',
      'Verify your account to check your credit limit and secure your card.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Verify account', onPress: () => router.push('/kyc/verify?returnTo=limit') },
      ],
    );
  };

  const addCash = (
    // API INTEGRATION: POST /payments/funding-intents.
    // Example:
    // const funding = await createFundingIntent(
    //   { amount: selectedAmount },
    //   crypto.randomUUID(),
    //   accessToken,
    // );
    // openFundingCheckout(funding);
    <AddCash
      presets={cashPresets}
      comingSoon
      onSubmit={(a) => Alert.alert('Cash added', formatNaira(a))}
    />
  );

  const promoCard = (
    <View style={styles.promo}>
      <Text style={styles.promoTitle}>{promo.title}</Text>
      <Text style={styles.promoSub}>{promo.subtitle}</Text>
      <Pressable style={styles.promoBtn} onPress={() => Alert.alert('Coming soon')}>
        <Text style={styles.promoBtnText}>Coming soon</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.body}>
        <AppNavigationHeader
          activeKey={route}
          onLogoPress={() => router.push('/onboardingRoute')}
          onSelectRoute={(key) => {
            if (key === 'escrow') {
              router.push('/escrow');
            } else if (key === 'account') {
              router.push('/account');
            } else if (key === 'creditCard') {
              router.push('/creditflow');
            } else if (key === 'profile') {
              router.push('/profile');
            } else {
              router.push('/home');
            }
          }}
        />
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
          <View style={styles.head}>
            <View style={styles.hello}>
              <Text style={styles.h1}>Hi {user.firstName}</Text>
              <View style={styles.tier}><Text style={styles.tierText}>{user.tier}</Text></View>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              onPress={() => router.push('/profile')}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>{user.initials}</Text>
            </Pressable>
          </View>

          {!hasCreditRequest ? (
            <Pressable
              accessibilityRole="button"
              onPress={checkCreditLimit}
              style={styles.checkLimitCard}
            >
              <View style={styles.checkLimitIcon}>
                <Ionicons name="shield-checkmark-outline" size={21} color={AppColors.accent} />
              </View>
              <View style={styles.checkLimitCopy}>
                <Text style={styles.checkLimitTitle}>Check your credit limit</Text>
                <Text style={styles.checkLimitHint}>Check credit limit and secure your card.</Text>
              </View>
              <View style={styles.checkLimitAction}>
                <Text style={styles.checkLimitActionText}>Check limit</Text>
                <Ionicons name="arrow-forward" size={16} color={AppColors.text} />
              </View>
            </Pressable>
          ) : null}

          <View style={[styles.grid, wide && styles.gridWide]}>
            <View style={wide && styles.primaryColumnWide}>
              <CreditCardSummary
                data={creditCardData}
                hasExistingLimit={creditFlow.hasActiveCard}
                actionLabel={
                  creditFlow.hasActiveCard
                    ? outstandingBalance > 0
                      ? 'Repay now'
                      : creditFlow.higherLimitRequestStatus === 'pending'
                        ? 'Request received'
                        : 'Request new limit'
                    : creditFlow.hasRequestedCard ? 'Request received' : 'Request limit'
                }
                onRequestLimit={() => {
                  if (creditFlow.hasActiveCard) {
                    if (outstandingBalance > 0) {
                      router.push('/creditflow/score?repay=1');
                    } else {
                      router.push('/creditflow');
                    }
                    return;
                  }
                  if (creditFlow.hasRequestedCard) {
                    router.push('/creditflow/approval');
                    return;
                  }
                  router.push('/creditflow/limit');
                }}
                onViewCardInfo={() => router.push('/creditflow/card-info')}
              />
            </View>
            <View style={[styles.secondaryColumn, wide && styles.secondaryColumnWide]}>
              {addCash}
              {promoCard}
              <View style={styles.escrowCard}>
                <View style={styles.escrowCardHeader}>
                  <View style={styles.escrowIcon}>
                    <Ionicons name="shield-checkmark-outline" size={20} color={AppColors.chip} />
                  </View>
                  <View style={styles.escrowHeading}>
                    <Text style={styles.escrowTitle}>Active escrow</Text>
                    <Text style={styles.escrowSubtitle}>Your transactions are protected</Text>
                  </View>
                </View>
                <View style={styles.escrowSummary}>
                  <Text style={styles.escrowCount}>{activeEscrowCount}</Text>
                  <Text style={styles.escrowCountLabel}>active deals</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push('/escrow')}
                  style={styles.escrowButton}
                >
                  <Text style={styles.escrowButtonText}>View escrow</Text>
                  <Ionicons name="arrow-forward" size={16} color={AppColors.text} />
                </Pressable>
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <TakeAction
              actions={takeActions}
              onPressAction={(action) => {
                if (action.id === 'credit-score') {
                  router.push('/creditflow/score');
                } else {
                  Alert.alert('Coming soon');
                }
              }}
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};