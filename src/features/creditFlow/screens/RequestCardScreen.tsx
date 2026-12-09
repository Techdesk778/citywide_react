import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { CreditCardPreview } from '@/features/creditCard/components/CreditCardPreview';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { formatNaira } from '../data/creditFlowData';
import { setDeliveryDetails } from '../redux/creditFlowSlice';
import { styles } from '../styles/CreditFlow.styles';

export const RequestCardScreen = (): React.JSX.Element => {
  const { confirmDelivery } = useLocalSearchParams<{ confirmDelivery?: string }>();
  const isDeliveryConfirmation = confirmDelivery === '1';
  const dispatch = useAppDispatch();
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);
  const cardDetails = useAppSelector((state) => state.creditCard.cardDetails);
  const deliveryDetails = useAppSelector((state) => state.creditFlow.deliveryDetails);
  const homeAddress = useAppSelector((state) => state.kyc.homeAddress);
  const user = useAppSelector((state) => state.auth.currentUser);
  const [recipient, setRecipient] = useState(
    deliveryDetails.recipient || `${user.firstName} ${user.lastName}`,
  );
  const [phone, setPhone] = useState(deliveryDetails.phone || user.phoneNumber || '');
  const [address, setAddress] = useState(
    isDeliveryConfirmation
      ? homeAddress.streetAddress || deliveryDetails.address
      : deliveryDetails.address || homeAddress.streetAddress,
  );
  const [city, setCity] = useState(
    isDeliveryConfirmation
      ? homeAddress.city || deliveryDetails.city
      : deliveryDetails.city || homeAddress.city,
  );

  const continueToVerification = (): void => {
    // API INTEGRATION: POST /credit/card-delivery-details after the user confirms the address.
    // Example:
    // const delivery = await apiClient.post('/credit/card-delivery-details', {
    //   requestId,
    //   recipient: recipient.trim(),
    //   phone: phone.trim(),
    //   address: address.trim(),
    //   city: city.trim(),
    // }, { idempotencyKey });
    // const kyc = await apiClient.get('/kyc/status');
    // Example: submit address and recipient details only after account verification.
    // Screen handoff example:
    // router.push({
    //   pathname: '/kyc/verify',
    //   params: {
    //     requestId: cardRequest.id,
    //     deliveryAddressId: delivery.id,
    //     returnTo: 'request',
    //   },
    // });
    if (hasActiveCard && !isDeliveryConfirmation) {
      router.push('/creditflow/approval');
      return;
    }
    if (!recipient.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      Alert.alert('Complete your delivery details', 'Add your name, phone number and delivery address to continue.');
      return;
    }
    dispatch(setDeliveryDetails({
      recipient: recipient.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
    }));
    if (isDeliveryConfirmation) {
      // API INTEGRATION: POST /credit/card-delivery-details after validating the accepted request.
      // Example: await saveCardDeliveryAddress({ requestId, ...deliveryDetails }, accessToken);
      router.push('/creditflow/approval');
      return;
    }
    router.push('/kyc/verify');
  };

  return (
    <CreditFlowPage
      title={isDeliveryConfirmation ? 'Verify card delivery address' : hasActiveCard ? 'Request a higher limit' : 'Request a credit card'}
      subtitle={isDeliveryConfirmation
        ? 'Confirm your home address or enter a new delivery address.'
        : hasActiveCard ? 'Tell us about your limit increase request.' : 'Tell us where to send your card.'}
      backLabel={isDeliveryConfirmation ? 'Credit limit' : 'Credit card'}
      onBack={() => router.push(isDeliveryConfirmation ? '/creditflow/limit' : '/creditflow')}
    >
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>{cardDetails.cardName}</Text>
        <CreditCardPreview
          name={`${user.firstName} ${user.lastName}`}
          details={cardDetails}
          onPress={() => router.push('/creditflow/card-info')}
        />
        <Text style={[styles.bodyText, { marginTop: 12 }]}>
          {hasActiveCard
            ? `Your current limit is ${formatNaira(creditLimit)}. Limit requests are reviewed within 24 to 48 hours.`
            : 'Tap-to-pay, online and international use.'}
        </Text>
      </View>
      {hasActiveCard && !isDeliveryConfirmation ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Request a limit increase</Text>
          <Text style={styles.bodyText}>We’ll review your account activity and notify you when the decision is ready.</Text>
          <Pressable accessibilityRole="button" onPress={continueToVerification} style={styles.button}><Text style={styles.buttonText}>Submit limit request</Text></Pressable>
        </View>
      ) : (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>{isDeliveryConfirmation ? 'Confirm delivery address' : 'Delivery address'}</Text>
          <Text style={styles.label}>Recipient name</Text>
          <TextInput value={recipient} onChangeText={setRecipient} style={styles.textInput} placeholder="Full name" placeholderTextColor="#6B7280" />
          <Text style={styles.label}>Phone number</Text>
          <TextInput value={phone} onChangeText={setPhone} style={styles.textInput} placeholder="0801 234 5678" placeholderTextColor="#6B7280" keyboardType="phone-pad" />
          <Text style={styles.label}>Street address</Text>
          <TextInput value={address} onChangeText={setAddress} style={styles.textInput} placeholder="12 Adeola Odeku St" placeholderTextColor="#6B7280" />
          <Text style={styles.label}>City and state</Text>
          <TextInput value={city} onChangeText={setCity} style={styles.textInput} placeholder="Victoria Island, Lagos" placeholderTextColor="#6B7280" />
          <Text style={styles.bodyText}>Home delivery · 3 to 5 working days after approval · Free</Text>
          <Pressable accessibilityRole="button" onPress={continueToVerification} style={styles.button}>
            <Text style={styles.buttonText}>{isDeliveryConfirmation ? 'Confirm delivery address' : 'Continue to verification'}</Text>
          </Pressable>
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
