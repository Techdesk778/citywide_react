import React from 'react';
import { View, Text } from 'react-native';
import type { EscrowStatItem } from '../data/escrowData';
import { styles } from '../styles/EscrowStatCard.styles';

export interface EscrowStatCardProps {
  item: EscrowStatItem;
}

export const EscrowStatCard = ({
  item,
}: EscrowStatCardProps): React.JSX.Element => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <View style={styles.bottomRow}>
        <Text style={[styles.count, item.countTone === 'warning' && styles.countWarning]}>
          {item.count}
        </Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
};