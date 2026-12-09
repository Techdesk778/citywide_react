import React from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { DisputeDealItem } from '../data/escrowData';
import { styles } from '../styles/DisputeDeals.styles';

export interface DisputeDealsListProps {
  disputes: DisputeDealItem[];
  onOpenDispute: (dispute: DisputeDealItem) => void;
}

export const DisputeDealsList = ({
  disputes,
  onOpenDispute,
}: DisputeDealsListProps): React.JSX.Element => {
  // API INTEGRATION:
  // onOpenDispute should pass disputeId/dealId only.
  // Example:
  // router.push({
  //   pathname: '/escrow/[dealId]',
  //   params: { dealId: dispute.dealId, disputeId: dispute.id, mode: 'review' },
  // });
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  if (disputes.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No active disputes.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {disputes.map((item) => (
        <View key={item.id} style={[styles.card, isMobile && styles.mobileCard]}>
          <View style={[styles.leftGroup, isMobile && styles.mobileLeftGroup]}>
            <View style={styles.iconBox}>
              <Ionicons name="alert-circle-outline" size={18} color={AppColors.dangerText} />
            </View>
            <View style={[styles.textBlock, isMobile && styles.mobileTextBlock]}>
              <Text style={[styles.title, isMobile && styles.mobileCenteredText]}>{item.title}</Text>
              <Text style={[styles.category, isMobile && styles.mobileCenteredText]}>{item.category}</Text>
              <Text style={[styles.reason, isMobile && styles.mobileCenteredText]}>{item.reason}</Text>
            </View>
          </View>

          <View style={[styles.rightGroup, isMobile && styles.mobileRightGroup]}>
            <Text style={styles.amount}>{item.amount}</Text>
            <View style={[styles.badge, item.statusVariant === 'success' && styles.resolvedBadge]}>
              <Text style={[styles.badgeText, item.statusVariant === 'success' && styles.resolvedBadgeText]}>
                {item.statusLabel}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.resolutionBtn}
              onPress={() => onOpenDispute(item)}
            >
              <Text style={styles.resolutionBtnText}>Resolution center</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};
