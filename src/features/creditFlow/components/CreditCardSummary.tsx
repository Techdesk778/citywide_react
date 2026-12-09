import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { CreditCardSummaryProps } from '../data/types';
import { formatNaira } from '../data/creditFlowData';
import { getUsageWidthStyle, styles } from '../styles/CreditCardSummary.styles';
import { UsageTrend } from './UsageTrend';

export const CreditCardSummary = ({
  data,
  hasExistingLimit = false,
  actionLabel,
  onRequestLimit,
  onViewCardInfo,
}: CreditCardSummaryProps): React.JSX.Element => {
  const usagePercent = data.limit > 0 ? Math.min((data.used / data.limit) * 100, 100) : 0;
  const isSettled = hasExistingLimit && data.paymentStatus === 'settled';
  const usageFillStyle = usagePercent >= 70 ? styles.progressFillHigh : undefined;

  return (
    <View style={styles.container}>
      <View style={styles.heading}>
        <View style={styles.headingInfo}>
          <View style={styles.overviewIcon}>
            <Ionicons name="card-outline" size={20} color={AppColors.chip} />
          </View>
          <View>
            <Text style={styles.title}>Credit overview</Text>
            <Text style={styles.subtitle}>Your available credit at a glance</Text>
          </View>
        </View>
        <Pressable accessibilityRole="button" onPress={onViewCardInfo} style={styles.infoButton}>
          <Text style={styles.infoButtonText}>Card info</Text>
        </Pressable>
      </View>

      <View style={styles.creditCard}>
        <View style={styles.cardTop}>
          <Text style={styles.cardName}>{data.cardName}</Text>
          <Text style={styles.cardTag}>CW</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`View card details ending in ${data.maskedNumber}`}
          onPress={onViewCardInfo}
        >
          <Text style={styles.cardNumber}>••••  ••••  ••••  {data.maskedNumber}</Text>
        </Pressable>
        <Text style={styles.cardLabel}>AVAILABLE CREDIT</Text>
        <Text style={styles.availableAmount}>{formatNaira(data.available)}</Text>
        <Text style={styles.cardLimitDetail}>
          {data.limitLabel ?? 'Credit limit'}: {formatNaira(data.limit)}
        </Text>
        {data.requestedLimit ? (
          <Text style={styles.cardLimitDetail}>
            New limit requested: {formatNaira(data.requestedLimit)}
          </Text>
        ) : null}
      </View>

      <View style={styles.usageSection}>
        <View style={styles.metricHeader}>
          <Text style={styles.metricLabel}>Credit used</Text>
          <Text style={styles.metricValue}>{formatNaira(data.used)} / {formatNaira(data.limit)}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, usageFillStyle, getUsageWidthStyle(usagePercent)]} />
        </View>
        <View style={styles.metricRow}>
          <View>
            <Text style={styles.metricLabel}>Amount due</Text>
            <Text style={styles.amount}>{formatNaira(data.amountDue)}</Text>
          </View>
          <View style={styles.alignRight}>
            <Text style={styles.metricLabel}>Due date</Text>
            <Text style={styles.amount}>{data.dueDate}</Text>
          </View>
        </View>
      </View>

      <View style={[styles.paymentStatus, isSettled && styles.paymentStatusSettled]}>
        <Text style={styles.statusTitle}>
          {hasExistingLimit ? isSettled ? 'Payment settled' : 'Payment pending' : 'No active credit balance'}
        </Text>
        <Text style={styles.statusDetail}>
          {hasExistingLimit
            ? `${formatNaira(data.paidBack)} paid back · ${data.billingCycle}`
            : 'Your credit limit and usage will appear after approval.'}
        </Text>
      </View>

      <View style={styles.trendSection}>
        <View style={styles.metricHeader}>
          <Text style={styles.sectionTitle}>Usage trend</Text>
          <Text style={styles.metricLabel}>{data.interestRate}% interest</Text>
        </View>
        <UsageTrend values={data.trend} />
      </View>

      <Pressable accessibilityRole="button" onPress={onRequestLimit} style={styles.limitButton}>
        <Text style={styles.limitButtonText}>
          {actionLabel ?? (
            hasExistingLimit
              ? data.amountDue > 0 ? 'Repay now' : 'Request new limit'
              : 'Request limit'
          )}
        </Text>
      </Pressable>
    </View>
  );
};