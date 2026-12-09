import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { formatNaira } from '@/features/creditFlow/data/creditFlowData';
import { CreditFlowPage } from '@/features/creditFlow/components/CreditFlowPage';
import { styles } from '@/features/creditFlow/styles/CreditFlow.styles';
import { CreditCardPreview } from '../components/CreditCardPreview';
import { DEMO_CARD_CVV, type CreditCardDetails } from '../data/cardData';

export interface CardInfoScreenProps {
  cardDetails: CreditCardDetails;
  creditLimit: number;
  cardholderName: string;
}

export const CardInfoScreen = ({
  cardDetails,
  creditLimit,
  cardholderName,
}: CardInfoScreenProps): React.JSX.Element => {
  const demoCardNumber = `0000 0000 0000 ${cardDetails.lastFour}`;

  return (
    <CreditFlowPage
      title="Card information"
      subtitle="These are synthetic demo card details and cannot be used for payments."
      backLabel="Home"
      onBack={() => router.replace('/home')}
    >
      <View style={styles.panel}>
        <CreditCardPreview
          number={demoCardNumber}
          name={cardholderName}
          details={cardDetails}
        />
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Card number</Text>
            <Text selectable style={styles.rowDetail}>{demoCardNumber}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Cardholder</Text>
            <Text style={styles.rowDetail}>{cardholderName}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Expiry date</Text>
            <Text style={styles.rowDetail}>{cardDetails.expiryDate}</Text>
          </View>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>CVV</Text>
            <Text selectable style={styles.rowDetail}>{DEMO_CARD_CVV}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Credit limit</Text>
            <Text style={styles.rowDetail}>{formatNaira(creditLimit)}</Text>
          </View>
        </View>
        <Text style={styles.spendingNote}>
          Demo card numbers and security codes are placeholders only. Real card credentials are never stored in app state.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/creditflow/settings')}
          style={styles.buttonSecondary}
        >
          <Text style={styles.buttonText}>Card settings</Text>
        </Pressable>
      </View>
    </CreditFlowPage>
  );
};
