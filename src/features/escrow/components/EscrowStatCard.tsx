import React from 'react';
import { View, Text } from 'react-native';
import type { EscrowStatItem } from '../data/escrowData';
import { styles } from '../styles/EscrowStatCard.styles';

export interface EscrowStatCardProps {
  item: EscrowStatItem;
  isMobile?: boolean;
}

export const EscrowStatCard = ({
  item,
  isMobile = false,
}: EscrowStatCardProps): React.JSX.Element => {
  return (
    <View style={[styles.card, isMobile && styles.mobileCard]}>
      <Text style={[styles.title, isMobile && styles.mobileCenteredText]}>{item.title}</Text>
      <View style={[styles.bottomRow, isMobile && styles.mobileBottomRow]}>
        <Text style={[styles.count, item.countTone === 'warning' && styles.countWarning]}>
          {item.count}
        </Text>
        <Text style={[styles.subtitle, isMobile && styles.mobileCenteredText]}>{item.subtitle}</Text>
      </View>
    </View>
  );
};