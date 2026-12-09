import React from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { CompletedDealItem } from '../data/escrowData';
import { styles } from '../styles/CompletedDealsList.styles';

const STEPS = ['Created', 'Funded', 'Delivered', 'Released'] as const;

export interface CompletedDealsListProps {
  deals: CompletedDealItem[];
  onViewReceipt: (deal: CompletedDealItem) => void;
}

export const CompletedDealsList = ({
  deals,
  onViewReceipt,
}: CompletedDealsListProps): React.JSX.Element => {
  // API INTEGRATION:
  // onViewReceipt receives an authoritative deal. The receipt/download endpoint
  // should be fetched on the destination screen:
  // GET /escrow/deals/{dealId}/receipt.
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  if (deals.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No completed escrow deals found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {deals.map((deal) => (
        <View key={deal.id} style={[styles.card, isMobile && styles.mobileCard]}>
          <View style={[styles.leftGroup, isMobile && styles.mobileLeftGroup]}>
            <View style={styles.iconBox}>
              <Ionicons
                name="checkmark-done-outline"
                size={18}
                color={AppColors.success}
              />
            </View>
            <View style={[styles.titleBlock, isMobile && styles.mobileTitleBlock]}>
              <Text style={[styles.title, isMobile && styles.mobileCenteredText]}>{deal.title}</Text>
              <Text style={[styles.meta, isMobile && styles.mobileCenteredText]}>
                {deal.category} • {deal.completedDate}
              </Text>
              <View style={[styles.progressRow, isMobile && styles.mobileProgressRow]}>
                {STEPS.map((label, index) => {
                  const isReleased = index === STEPS.length - 1;
                  return (
                    <View key={label} style={styles.stepItem}>
                      <View
                        style={[
                          styles.stepBar,
                          isReleased ? styles.releasedStepBar : styles.completedStepBar,
                        ]}
                      />
                      <Text style={[styles.stepLabel, isMobile && styles.mobileCenteredText, isReleased && styles.releasedStepLabel]}>
                        {label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          <View style={[styles.rightGroup, isMobile && styles.mobileRightGroup]}>
            <Text style={styles.amount}>{deal.amount}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{deal.statusLabel}</Text>
            </View>
            <TouchableOpacity
              style={styles.receiptBtn}
              onPress={() => onViewReceipt(deal)}
            >
              <Text style={styles.receiptBtnText}>Receipt</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};