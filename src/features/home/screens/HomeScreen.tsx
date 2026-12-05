
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import { ACTIVE_DEALS_DATA } from '@/features/escrow/data/escrowData';
import { AppColors } from '@/shared/theme/Colors';
import { AddCash } from '../components/AddCash';
import { CreditCardSummary } from '../components/CreditCardSummary';
import { TakeAction } from '../components/TakeAction';
import { cashPresets, creditCard, navItems, promo, takeActions } from '../data/data';
import type { RouteKey } from '../data/types';
import { formatNaira } from '../data/format';
import { styles } from '../styles/HomeScreen.styles';
import { useAppSelector } from '@/core/reduxHooks';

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
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const hasRequestedCard = useAppSelector((state) => state.creditFlow.hasRequestedCard);
  const route: RouteKey = navItems.find((item) => item.key === selectedRoute)?.key ?? 'home';
  const activeEscrowCount = ACTIVE_DEALS_DATA.length + createdDeals.filter(
    (deal) => !['released', 'disputed', 'resolved'].includes(deal.status),
  ).length;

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

          <View style={[styles.grid, wide && styles.gridWide]}>
            <View style={wide && styles.primaryColumnWide}>
              <CreditCardSummary
                data={creditCard}
                hasRequestedCard={hasRequestedCard || hasActiveCard}
                onRequestLimit={() => router.push('/creditflow')}
                onViewCardInfo={() => router.push('/creditflow')}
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