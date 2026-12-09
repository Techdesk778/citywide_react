import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  TextInput,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import AppText from '@/components/app-text';
import { AppColors } from '@/shared/theme/Colors';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import {
  setActiveEscrowTab,
  setActiveHomeRoute,
  setEscrowSearchQuery,
} from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { setEscrowViewAs } from '../redux/escrowSlice';
import { toActiveDealItem, toCompletedDealItem, toDisputeDealItem } from '../utils/escrowDashboard';
import type { EscrowRole } from '../data/createEscrow';
import { styles } from '../styles/EscrowScreen.styles';
import {
  ESCROW_HEADER_DATA,
  ESCROW_STATS_DATA,
  ACTIVE_DEALS_DATA,
  COMPLETED_DEALS_DATA,
  DISPUTE_DEALS_DATA,
} from '../data/escrowData';
import { EscrowStatCard } from '../components/EscrowStatCard';
import { ActiveDealsList } from '../components/ActiveDealsList';
import { CompletedDealsList } from '../components/CompletedDealsList';
import { DisputeDealsList } from '../components/DisputeDeals';

export const EscrowScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /escrow/deals?status=active&cursor=&limit=20 on mount and tab/search changes.
  // Screen handoff example:
  // router.push({
  //   pathname: '/escrow/[dealId]',
  //   params: { dealId: deal.id, mode: 'deal' },
  // });
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const activeTab = useAppSelector((state) => state.app.activeEscrowTab);
  const searchQuery = useAppSelector((state) => state.app.escrowSearchQuery);
  const createdDeals = useAppSelector((state) => state.escrow.deals);
  const viewAs = useAppSelector((state) => state.escrow.viewAs);
  const activeCreatedDeals = createdDeals.filter((deal) => !['released', 'disputed', 'resolved'].includes(deal.status));
  const completedCreatedDeals = createdDeals.filter((deal) => deal.status === 'released');
  const disputedCreatedDeals = createdDeals.filter((deal) => deal.status === 'disputed' || deal.status === 'resolved');
  const activeDeals = [...activeCreatedDeals.map((deal) => toActiveDealItem(deal, viewAs)), ...ACTIVE_DEALS_DATA];
  const completedDeals = [...completedCreatedDeals.map(toCompletedDealItem), ...COMPLETED_DEALS_DATA];
  const disputes = [...disputedCreatedDeals.map(toDisputeDealItem), ...DISPUTE_DEALS_DATA];

  const search = searchQuery.toLowerCase();
  const filteredActiveDeals = activeDeals.filter(
    (deal) => deal.title.toLowerCase().includes(search) || deal.category.toLowerCase().includes(search),
  );
  const filteredCompletedDeals = completedDeals.filter(
    (deal) => deal.title.toLowerCase().includes(search) || deal.category.toLowerCase().includes(search),
  );
  const filteredDisputes = disputes.filter(
    (deal) => deal.title.toLowerCase().includes(search) || deal.category.toLowerCase().includes(search),
  );
  const openDeal = (dealId: string, mode: 'review' | 'shipment' | 'deal'): void => {
    router.push(`/escrow/${encodeURIComponent(dealId)}?mode=${mode}` as Href);
  };
  const currentActiveCount = activeDeals.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <AppNavigationHeader
        activeKey="escrow"
        onSelectRoute={(key) => {
          if (key === 'home') {
            router.push('/home');
          } else if (key === 'account') {
            router.push('/account');
          } else if (key === 'creditCard') {
            router.push('/creditflow');
          } else if (key === 'profile') {
            router.push('/profile');
          }
        }}
      />

      {/* Top Navigation Header */}
      <View style={[styles.topNav, isMobile && styles.mobileTopNav]}>
        <View style={styles.breadcrumbRow}>
          <TouchableOpacity
            accessibilityRole="link"
            accessibilityLabel="Go to home"
            onPress={() => {
              dispatch(setActiveHomeRoute('home'));
              router.push('/home');
            }}
          >
            <AppText style={styles.breadcrumbMuted}>
              {ESCROW_HEADER_DATA.breadcrumbParent}
            </AppText>
          </TouchableOpacity>
          <AppText style={styles.breadcrumbSlash}>/</AppText>
          <AppText style={styles.breadcrumbActive}>
            {ESCROW_HEADER_DATA.breadcrumbCurrent}
          </AppText>
        </View>

        <View style={styles.topNavRight}>
          <TouchableOpacity style={styles.accountBtn} activeOpacity={0.8}>
            <AppText style={styles.accountBtnText}>
              {ESCROW_HEADER_DATA.accountLabel}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.bellBtn} activeOpacity={0.8}>
            <Ionicons name="notifications-outline" size={18} color={AppColors.textMuted} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, isMobile && styles.mobileScrollContent]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Title & New Escrow CTA */}
          <View style={[styles.pageHeaderRow, isMobile && styles.mobilePageHeaderRow]}>
            <View style={isMobile && styles.mobilePageHeading}>
              <AppText style={[styles.pageTitle, isMobile && styles.mobileCenteredText]}>{ESCROW_HEADER_DATA.pageTitle}</AppText>
              <AppText style={[styles.pageSubtitle, isMobile && styles.mobileCenteredText]}>
                {ESCROW_HEADER_DATA.pageSubtitle}
              </AppText>
            </View>

            <TouchableOpacity
              style={[styles.newEscrowBtn, isMobile && styles.mobileNewEscrowBtn]}
              activeOpacity={0.85}
              accessibilityRole="button"
              onPress={() => router.push('/escrow/create' as Href)}
            >
              <Ionicons name="add" size={18} color={AppColors.text} />
              <AppText style={styles.newEscrowBtnText}>
                {ESCROW_HEADER_DATA.newEscrowButton}
              </AppText>
            </TouchableOpacity>
          </View>

          {createdDeals.length > 0 && (
            <View style={[styles.rolePreview, isMobile && styles.mobileRolePreview]}>
              <View style={[styles.rolePreviewCopy, isMobile && styles.mobileRolePreviewCopy]}>
                <AppText style={styles.rolePreviewTitle}>Demo view</AppText>
                <AppText style={styles.rolePreviewHint}>
                  Switch roles to preview the other party’s incoming escrow.
                </AppText>
              </View>
              <View style={[styles.roleOptions, isMobile && styles.mobileRoleOptions]}>
                {(['buyer', 'seller'] as const).map((role: EscrowRole) => (
                  <TouchableOpacity
                    key={role}
                    accessibilityRole="button"
                    accessibilityState={{ selected: viewAs === role }}
                    onPress={() => dispatch(setEscrowViewAs(role))}
                    style={[styles.roleOption, viewAs === role && styles.roleOptionActive]}
                  >
                    <AppText style={[styles.roleOptionText, viewAs === role && styles.roleOptionTextActive]}>
                      {role === 'buyer' ? 'Buyer' : 'Seller'}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* 03, 01, 01 Summary Stat Cards */}
          <View style={[styles.statsGrid, isMobile && styles.mobileStatsGrid]}>
            {ESCROW_STATS_DATA.map((stat) => {
              const count = stat.id === 'active'
                ? ACTIVE_DEALS_DATA.length + activeCreatedDeals.length
                : stat.id === 'review'
                  ? 1 + createdDeals.filter(
                    (deal) => ['shipped', 'delivered'].includes(deal.status) && viewAs === 'buyer',
                  ).length
                  : stat.id === 'transit'
                    ? 1 + createdDeals.filter((deal) => deal.status === 'shipped').length
                    : Number(stat.count);
              return <EscrowStatCard key={stat.id} isMobile={isMobile} item={{ ...stat, count: String(count).padStart(2, '0') }} />;
            })}
          </View>

          {/* Your Deals Toolbar & Search */}
          <View style={[styles.dealsHeaderRow, isMobile && styles.mobileDealsHeaderRow]}>
            <View style={[styles.dealsTitleGroup, isMobile && styles.mobileDealsTitleGroup]}>
              <AppText style={styles.sectionTitle}>
                {ESCROW_HEADER_DATA.sectionTitle}
              </AppText>
              <AppText style={styles.activeCountLabel}>
                {currentActiveCount} active deals
              </AppText>
            </View>

            <View style={[styles.searchBox, isMobile && styles.mobileSearchBox]}>
              <Ionicons name="search-outline" size={16} color={AppColors.textSubtle} />
              <TextInput
                style={styles.searchInput}
                placeholder={ESCROW_HEADER_DATA.searchPlaceholder}
                placeholderTextColor={AppColors.textSubtle}
                value={searchQuery}
                onChangeText={(value) => dispatch(setEscrowSearchQuery(value))}
              />
            </View>
          </View>

          {/* Tabs: Active | Completed | Disputes */}
          <View style={[styles.tabsRow, isMobile && styles.mobileTabsRow]}>
            <TouchableOpacity
              style={[
                styles.tabBtn,
                activeTab === 'active' && styles.tabBtnActive,
              ]}
              onPress={() => dispatch(setActiveEscrowTab('active'))}
            >
              <AppText
                style={[
                  styles.tabText,
                  activeTab === 'active' && styles.tabTextActive,
                ]}
              >
                Active {activeDeals.length}
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabBtn,
                activeTab === 'completed' && styles.tabBtnActive,
              ]}
              onPress={() => dispatch(setActiveEscrowTab('completed'))}
            >
              <AppText
                style={[
                  styles.tabText,
                  activeTab === 'completed' && styles.tabTextActive,
                ]}
              >
                Completed {completedDeals.length}
              </AppText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabBtn,
                activeTab === 'disputes' && styles.tabBtnActive,
              ]}
              onPress={() => dispatch(setActiveEscrowTab('disputes'))}
            >
              <AppText
                style={[
                  styles.tabText,
                  activeTab === 'disputes' && styles.tabTextActive,
                ]}
              >
                Disputes {disputes.length}
              </AppText>
            </TouchableOpacity>
          </View>

          {/* Tab Views */}
          {activeTab === 'active' && (
            <ActiveDealsList
              deals={filteredActiveDeals}
              onPressAction={(deal) => {
                const mode = deal.actionLabel === 'Review delivery'
                  ? 'review'
                  : deal.actionLabel === 'View shipment' || deal.actionLabel === 'Add shipment details'
                    ? 'shipment'
                    : 'deal';
                openDeal(deal.id, mode);
              }}
            />
          )}

          {activeTab === 'completed' && (
            <CompletedDealsList
              deals={filteredCompletedDeals}
              onViewReceipt={(deal) => openDeal(deal.id, 'deal')}
            />
          )}

          {activeTab === 'disputes' && (
            <DisputeDealsList
              disputes={filteredDisputes}
              onOpenDispute={(dispute) => openDeal(dispute.id, 'deal')}
            />
          )}

          {/* Bottom Guarantee Footer */}
          <View style={[styles.bottomBar, isMobile && styles.mobileBottomBar]}>
            <View style={styles.guaranteeRow}>
              <Ionicons
                name="shield-checkmark-outline"
                size={16}
                color={AppColors.success}
              />
              <AppText style={styles.guaranteeText}>
                {ESCROW_HEADER_DATA.footerGuarantee}
              </AppText>
            </View>

            <TouchableOpacity>
              <AppText style={styles.howItWorksLink}>
                {ESCROW_HEADER_DATA.footerLink}
              </AppText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EscrowScreen;