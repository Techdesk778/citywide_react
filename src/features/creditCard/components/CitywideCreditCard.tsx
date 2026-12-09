import React from 'react';
import { View, useWindowDimensions } from 'react-native';
import { Link2 } from 'lucide-react-native';
import AppText from '@/components/app-text';
import { AppColors } from '@/shared/theme/Colors';
import { styles } from '../styles/CitywideCreditCard.styles';

export interface CitywideCreditCardProps {
  brandCode?: string;
  cardLabel?: string;
  statusBadge?: string;
  cardNumber?: string;
  cardholderLabel?: string;
  cardholderName?: string;
  validThruLabel?: string;
  validThruValue?: string;
  limitAmount?: string;
  paybackText?: string;
}

export const CitywideCreditCard = ({
  brandCode,
  cardLabel,
  statusBadge,
  cardNumber = '••••  ••••  ••••  ••••',
  cardholderLabel,
  cardholderName,
  validThruLabel,
  validThruValue,
  limitAmount = 'Varies after verification',
  paybackText = '10% LOWEST PAYBACK',
}: CitywideCreditCardProps): React.JSX.Element => {
  const { width } = useWindowDimensions();
  const isCompact = width < 420;
  const hasCardholder = cardholderLabel != null || cardholderName != null;

  return (
    <View style={[styles.card, isCompact && styles.cardCompact]}>
      <View style={styles.headerRow}>
        <View style={styles.brandContainer}>
          {brandCode != null ? (
            <View style={styles.brandCodeBadge}>
              <AppText style={styles.brandCode}>{brandCode}</AppText>
            </View>
          ) : null}
          <AppText font="mono" style={styles.cardTitle}>
            {cardLabel ?? 'CITYWIDE PLATINUM'}
          </AppText>
        </View>
        <View style={styles.contactlessIcon}>
          <Link2 size={20} color={AppColors.text} />
        </View>
      </View>

      <View style={[styles.bodyRow, isCompact && styles.bodyCompact]}>
        <View style={styles.chipBox}>
          <View style={styles.chipInner} />
        </View>
        {statusBadge != null ? (
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <AppText font="mono" style={styles.statusText}>
              {statusBadge}
            </AppText>
          </View>
        ) : null}
      </View>

      <AppText
        font="mono"
        style={[styles.cardNumber, isCompact && styles.cardNumberCompact]}
      >
        {cardNumber}
      </AppText>

      <View style={styles.footerRow}>
        {hasCardholder ? (
          <>
            <View>
              <AppText font="mono" style={styles.limitLabel}>
                {cardholderLabel}
              </AppText>
              <AppText style={styles.cardholderName}>{cardholderName}</AppText>
            </View>
            <View style={styles.validThruBox}>
              <AppText font="mono" style={styles.limitLabel}>
                {validThruLabel}
              </AppText>
              <AppText style={styles.cardholderName}>{validThruValue}</AppText>
            </View>
          </>
        ) : (
          <>
            <View>
              <AppText font="mono" style={styles.limitLabel}>
                PRE-APPROVED LIMIT
              </AppText>
              <AppText style={styles.limitAmount}>{limitAmount}</AppText>
            </View>
            <View style={styles.paybackBadge}>
              <AppText font="mono" style={styles.paybackText}>
                {paybackText}
              </AppText>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export default CitywideCreditCard;
