import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { CreditCardSummaryProps } from '../data/types';
import { formatNaira } from '../data/format';
import { getUsageWidthStyle, styles } from '../styles/CreditCardSummary.styles';
import { UsageTrend } from './UsageTrend';

export const CreditCardSummary = ({
  data,
  hasRequestedCard = false,
  onRequestLimit,
  onViewCardInfo,
}: CreditCardSummaryProps): React.JSX.Element => {
  const usagePercent = data.limit > 0 ? Math.min((data.used / data.limit) * 100, 100) : 0;
  const isSettled = data.paymentStatus === 'settled';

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
        <Text style={styles.cardNumber}>••••  ••••  ••••  {data.maskedNumber}</Text>
        <Text style={styles.cardLabel}>AVAILABLE CREDIT</Text>
        <Text style={styles.availableAmount}>{formatNaira(data.available)}</Text>
      </View>

      <View style={styles.usageSection}>
        <View style={styles.metricHeader}>
          <Text style={styles.metricLabel}>Credit used</Text>
          <Text style={styles.metricValue}>{formatNaira(data.used)} / {formatNaira(data.limit)}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, getUsageWidthStyle(usagePercent)]} />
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
        <Text style={styles.statusTitle}>{isSettled ? 'Payment settled' : 'Payment pending'}</Text>
        <Text style={styles.statusDetail}>
          {formatNaira(data.paidBack)} paid back · {data.billingCycle}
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
          {hasRequestedCard ? 'Request a higher limit' : 'Request credit card'}
        </Text>
      </Pressable>
    </View>
  );
};