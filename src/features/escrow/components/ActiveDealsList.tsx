import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { ActiveDealItem } from '../data/escrowData';
import { styles } from '../styles/ActiveDealsList.styles';

export interface ActiveDealsListProps {
  deals: ActiveDealItem[];
  onPressAction: (deal: ActiveDealItem) => void;
}

const STEPS = ['Created', 'Funded', 'Delivered', 'Released'] as const;

export const ActiveDealsList = ({
  deals,
  onPressAction,
}: ActiveDealsListProps): React.JSX.Element => {
  // API INTEGRATION:
  // onPressAction receives a server deal item. Pass only { dealId, mode } in the
  // route. Example:
  // onPressAction={(deal) => router.push({
  //   pathname: '/escrow/[dealId]',
  //   params: { dealId: deal.id, mode: 'deal' },
  // })}
  const { width } = useWindowDimensions();
  const isWide = width >= 860;
  const isMobile = width < 600;

  const getBadgeStyle = (variant: ActiveDealItem['statusVariant']) => {
    switch (variant) {
      case 'warning':
        return { bg: AppColors.warningSurface, text: AppColors.warning };
      case 'info':
        return { bg: AppColors.infoSurface, text: AppColors.infoText };
      case 'success':
        return { bg: AppColors.successSurface, text: AppColors.successText };
    }
  };

  const getStepColor = (
    stepIndex: number,
    currentStep: number,
    variant: ActiveDealItem['statusVariant']
  ): string => {
    if (stepIndex > currentStep) return AppColors.elevatedSurface;
    if (stepIndex === currentStep && variant === 'warning') return AppColors.warningStrong;
    if (stepIndex === STEPS.length && variant === 'success') return AppColors.success;
    return AppColors.primary;
  };

  if (deals.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No active deals match your search.</Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      {deals.map((deal) => {
        const badgeStyle = getBadgeStyle(deal.statusVariant);

        return (
          <View
            key={deal.id}
            style={[
              styles.dealCard,
              deal.isHighlighted && styles.dealCardHighlighted,
              isWide && styles.dealCardRow,
              isMobile && styles.mobileDealCard,
            ]}
          >
            {/* Left Info */}
            <View style={[styles.leftCol, isWide && styles.leftColWide, isMobile && styles.mobileLeftCol]}>
              <View style={styles.iconBox}>
                <Ionicons
                  name={
                    deal.iconType === 'box'
                      ? 'cube-outline'
                      : 'document-text-outline'
                  }
                  size={18}
                  color={AppColors.textMuted}
                />
              </View>
              <View style={[styles.titleBlock, isMobile && styles.mobileTitleBlock]}>
                <Text style={[styles.dealTitle, isMobile && styles.mobileCenteredText]}>{deal.title}</Text>
                <Text style={[styles.dealCategory, isMobile && styles.mobileCenteredText]}>{deal.category}</Text>
                <Text style={[styles.dealHelper, isMobile && styles.mobileCenteredText]}>{deal.helperText}</Text>
              </View>
            </View>

            {/* Middle Amount + Progress */}
            <View style={[styles.middleCol, isWide && styles.middleColWide, isMobile && styles.mobileMiddleCol]}>
              <View style={[styles.amountBadgeRow, isMobile && styles.mobileAmountBadgeRow]}>
                <Text style={styles.amountText}>{deal.amount}</Text>
                <View
                  style={[styles.statusPill, { backgroundColor: badgeStyle.bg }]}
                >
                  <Text
                    style={[styles.statusPillText, { color: badgeStyle.text }]}
                  >
                    {deal.statusLabel}
                  </Text>
                </View>
              </View>

              <View style={styles.progressRow}>
                {STEPS.map((label, idx) => {
                  const stepNum = idx + 1;
                  const isActiveLabel = stepNum === deal.currentStep;
                  return (
                    <View key={label} style={styles.stepItem}>
                      <View
                        style={[
                          styles.stepBar,
                          {
                            backgroundColor: getStepColor(
                              stepNum,
                              deal.currentStep,
                              deal.statusVariant
                            ),
                          },
                        ]}
                      />
                      <Text
                        style={[
                          styles.stepLabel,
                          isMobile && styles.mobileCenteredText,
                          isActiveLabel && styles.stepLabelActive,
                        ]}
                      >
                        {label}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>

            {/* Right Action Button */}
            <TouchableOpacity
              style={[
                styles.actionBtn,
                isMobile && styles.mobileActionBtn,
                deal.actionVariant === 'primary'
                  ? styles.actionBtnPrimary
                  : styles.actionBtnSecondary,
              ]}
              activeOpacity={0.85}
              onPress={() => onPressAction(deal)}
            >
              <Ionicons
                name={
                  deal.actionVariant === 'primary'
                    ? 'checkmark'
                    : 'arrow-forward'
                }
                size={15}
                color={AppColors.text}
              />
              <Text style={styles.actionBtnText}>{deal.actionLabel}</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};