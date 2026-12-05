import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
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
        <View key={item.id} style={styles.card}>
          <View style={styles.leftGroup}>
            <View style={styles.iconBox}>
              <Ionicons name="alert-circle-outline" size={18} color={AppColors.dangerText} />
            </View>
            <View style={styles.textBlock}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.reason}>{item.reason}</Text>
            </View>
          </View>

          <View style={styles.rightGroup}>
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
