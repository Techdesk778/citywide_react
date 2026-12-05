import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles/CreditFlow.styles';

interface CreditCardPreviewProps {
  number?: string;
  name?: string;
}

export const CreditCardPreview = ({
  number = '••••  ••••  ••••  ••••',
  name = 'JOHN DOE',
}: CreditCardPreviewProps): React.JSX.Element => (
  <View style={styles.cardPreview}>
    <View style={styles.cardTop}>
      <Text style={styles.cardName}>Citywide Platinum</Text>
      <Text style={styles.cardTag}>Credit</Text>
    </View>
    <Text style={styles.cardNumber}>{number}</Text>
    <View style={styles.cardFooter}>
      <Text style={styles.cardNameSmall}>{name}</Text>
      <Text style={styles.cardNameSmall}>08/29</Text>
    </View>
  </View>
);
