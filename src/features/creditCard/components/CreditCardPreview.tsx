import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { DEMO_CARD_DETAILS, type CreditCardDetails } from '../data/cardData';
import { styles } from '../styles/CreditCard.styles';

interface CreditCardPreviewProps {
  number?: string;
  name?: string;
  details?: CreditCardDetails;
  onPress?: () => void;
}

export const CreditCardPreview = ({
  number,
  name = 'CARDHOLDER',
  details = DEMO_CARD_DETAILS,
  onPress,
}: CreditCardPreviewProps): React.JSX.Element => (
  <Pressable
    accessibilityRole={onPress ? 'button' : undefined}
    accessibilityLabel={onPress ? `View card details ending in ${details.lastFour}` : undefined}
    disabled={!onPress}
    onPress={onPress}
    style={styles.cardPreview}
  >
    <View style={styles.cardTop}>
      <Text style={styles.cardName}>{details.cardName}</Text>
      <Text style={styles.cardTag}>Credit</Text>
    </View>
    <Text style={styles.cardNumber}>{number ?? `••••  ••••  ••••  ${details.lastFour}`}</Text>
    <View style={styles.cardFooter}>
      <Text style={styles.cardNameSmall}>{name}</Text>
      <Text style={styles.cardNameSmall}>{details.expiryDate}</Text>
    </View>
  </Pressable>
);
