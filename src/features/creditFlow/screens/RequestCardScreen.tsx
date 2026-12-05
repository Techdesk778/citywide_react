import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useAppSelector } from '@/core/reduxHooks';
import { CreditCardPreview } from '../components/CreditCardPreview';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const RequestCardScreen = (): React.JSX.Element => {
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const [recipient, setRecipient] = useState('John Doe');
  const [phone, setPhone] = useState('0801 234 5678');
  const [address, setAddress] = useState('12 Adeola Odeku St');
  const [city, setCity] = useState('Victoria Island, Lagos');

  const continueToVerification = (): void => {
    // API INTEGRATION:
    // POST /credit/card-delivery-details, then GET /kyc/status.
    // Example:
    // await apiRequest('/credit/card-delivery-details', {
    //   method: 'POST',
    //   body: { recipient, phone, address, city },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    // const kyc = await apiRequest('/kyc/status');
    // Example: submit address and recipient details only after account verification.
    // Screen handoff example:
    // router.push({
    //   pathname: '/creditflow/verify',
    //   params: {
    //     requestId: cardRequest.id,
    //     deliveryAddressId: delivery.id,
    //     returnTo: 'request',
    //   },
    // });
    if (hasActiveCard) {
      router.push('/creditflow/approval');
      return;
    }
    if (!recipient.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      Alert.alert('Complete your delivery details', 'Add your name, phone number and delivery address to continue.');
      return;
    }
    router.push('/creditflow/verify');
  };

  return (
    <CreditFlowPage
      title={hasActiveCard ? 'Request a higher limit' : 'Request a credit card'}
      subtitle={hasActiveCard ? 'Tell us about your limit increase request.' : 'Tell us where to send your card.'}
      backLabel="Credit card"
      onBack={() => router.push('/creditflow')}
    >
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Citywide Platinum</Text>
        <CreditCardPreview number={hasActiveCard ? '4189  ••••  ••••  8821' : undefined} />
        <Text style={[styles.bodyText, { marginTop: 12 }]}>
          {hasActiveCard ? 'Your current limit is ₦2,500,000. Limit requests are reviewed within 24 to 48 hours.' : 'Tap-to-pay, online and international use.'}
        </Text>
      </View>
      {hasActiveCard ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Request a limit increase</Text>
          <Text style={styles.bodyText}>We’ll review your account activity and notify you when the decision is ready.</Text>
          <Pressable accessibilityRole="button" onPress={continueToVerification} style={styles.button}><Text style={styles.buttonText}>Submit limit request</Text></Pressable>
        </View>
      ) : (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Delivery address</Text>
          <Text style={styles.label}>Recipient name</Text>
          <TextInput value={recipient} onChangeText={setRecipient} style={styles.textInput} placeholder="Full name" placeholderTextColor="#6B7280" />
          <Text style={styles.label}>Phone number</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.textInput} placeholder="0801 234 5678" placeholderTextColor="#6B7280" keyboardType="phone-pad" />
          <Text style={styles.label}>Street address</Text>
          <TextInput value={address} onChangeText={setAddress} style={styles.textInput} placeholder="Street address" placeholderTextColor="#6B7280" />
          <Text style={styles.label}>City and state</Text>
          <TextInput value={city} onChangeText={setCity} style={styles.textInput} placeholder="Victoria Island, Lagos" placeholderTextColor="#6B7280" />
          <Text style={styles.bodyText}>Home delivery · 3 to 5 working days after approval · Free</Text>
          <Pressable accessibilityRole="button" onPress={continueToVerification} style={styles.button}><Text style={styles.buttonText}>Continue to verification</Text></Pressable>
        </View>
      )}
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>{hasActiveCard ? 'Review process' : 'Your progress'}</Text>
        <Text style={styles.bodyText}>
          {hasActiveCard ? '1  Request submitted\n2  Account reviewed\n3  Decision received' : '1  Card request\n2  Verify account\n3  Check credit limit\n4  Card approval'}
        </Text>
      </View>
    </CreditFlowPage>
  );
};
