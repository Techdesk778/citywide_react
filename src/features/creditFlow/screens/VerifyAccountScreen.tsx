import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { completeVerificationStep } from '../redux/creditFlowSlice';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

const verificationSteps = [
  { key: 'bvn', title: 'BVN', detail: 'Bank Verification Number', icon: 'card-outline' },
  { key: 'nin', title: 'NIN', detail: 'National Identification Number', icon: 'id-card-outline' },
  { key: 'address', title: 'Home address', detail: 'Where you live now', icon: 'home-outline' },
  { key: 'utilityBill', title: 'Utility bill', detail: 'Proof of address, issued in the last 3 months', icon: 'document-text-outline' },
] as const;

export const VerifyAccountScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /kyc/status on mount. POST BVN, NIN, address, and document endpoints.
  // Screen handoff example:
  // const status = await apiRequest('/kyc/status');
  // router.replace({
  //   pathname: '/creditflow/score',
  //   params: { kycStatus: status.status, returnTo: 'score' },
  // });
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const returnToScore = returnTo === 'score';
  const dispatch = useAppDispatch();
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const verification = useAppSelector((state) => state.creditFlow.verification);
  const completedCount = Object.values(verification).filter(Boolean).length;
  const nextStepIndex = verificationSteps.findIndex((step) => !verification[step.key]);
  const [bvn, setBvn] = useState('');
  const [nin, setNin] = useState('');
  const [streetAddress, setStreetAddress] = useState('12 Adeola Odeku St');
  const [city, setCity] = useState('Victoria Island, Lagos');
  const [billName, setBillName] = useState('');

  const verifyBvn = (): void => {
    // API INTEGRATION: POST /kyc/bvn-verifications.
    // Example:
    // const result = await submitBvn({ bvn: bvn.trim() }, accessToken);
    // if (result.status === 'verified') {
    //   dispatch(completeVerificationStep('bvn'));
    // }
    if (!/^\d{11}$/.test(bvn.trim())) {
      Alert.alert('Check your BVN', 'Enter the 11-digit BVN to continue.');
      return;
    }
    dispatch(completeVerificationStep('bvn'));
  };

  const verifyNin = (): void => {
    // API INTEGRATION: POST /kyc/nin-verifications.
    // Example:
    // const result = await submitNin({ nin: nin.trim() }, accessToken);
    // if (result.status === 'verified') {
    //   dispatch(completeVerificationStep('nin'));
    // }
    if (!/^\d{11}$/.test(nin.trim())) {
      Alert.alert('Check your NIN', 'Enter the 11-digit NIN to continue.');
      return;
    }
    dispatch(completeVerificationStep('nin'));
  };

  const confirmAddress = (): void => {
    if (!streetAddress.trim() || !city.trim()) {
      Alert.alert('Complete your address', 'Enter your street address and city/state.');
      return;
    }
    dispatch(completeVerificationStep('address'));
  };

  const pickUtilityBill = async (): Promise<void> => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/jpeg', 'image/png'],
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      const file = result.assets[0];
      if (file.size !== undefined && file.size > 5 * 1024 * 1024) {
        Alert.alert('File is too large', 'Choose a PDF, JPG or PNG smaller than 5 MB.');
        return;
      }

      setBillName(file.name);
      // API INTEGRATION: upload with multipart POST /kyc/documents.
      // Example:
      // const upload = await apiClient.upload('/kyc/documents', file);
      // const result = await apiClient.post('/kyc/utility-bill-verifications', {
      //   documentId: upload.id,
      // });
      // Dispatch completion only after the server verifies and returns an approval status.
      dispatch(completeVerificationStep('utilityBill'));
    } catch (error) {
      Alert.alert(
        'Unable to select your utility bill',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  if (hasActiveCard) {
    return (
      <CreditFlowPage title="Verification complete" subtitle="Identity checks are only required for first-time card requests." backLabel="Credit score" onBack={() => router.push('/creditflow/score')}>
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>You’re already verified</Text>
          <Text style={styles.bodyText}>Your account has an active Citywide card, so you can request a limit review without repeating verification.</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push('/creditflow/score')} style={styles.button}>
            <Text style={styles.buttonText}>View credit score</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  return (
    <CreditFlowPage
      title="Verify your account"
      subtitle="Complete all four checks to unlock your credit limit."
      backLabel={returnToScore ? 'Credit score' : 'Request card'}
      onBack={() => returnToScore ? router.replace('/creditflow/score?fromVerification=1') : router.back()}
    >
      <View style={styles.panel}>
        <View style={styles.verificationProgressHeader}>
          <Text style={styles.panelTitle}>Your progress</Text>
          <Text style={styles.rowTitle}>{completedCount} of {verificationSteps.length} done</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${(completedCount / verificationSteps.length) * 100}%` }]} />
        </View>
        {verificationSteps.map((step, index) => {
          const complete = verification[step.key];
          return (
            <View key={step.key} style={styles.verificationStep}>
              <View style={[styles.verificationStepIcon, complete && styles.verificationStepIconComplete]}>
                <Ionicons
                  name={complete ? 'checkmark' : step.icon}
                  size={17}
                  color={complete ? AppColors.successText : AppColors.textMuted}
                />
              </View>
              <View style={styles.rowCopy}>
                <Text style={styles.rowTitle}>{step.title}</Text>
                <Text style={styles.rowDetail}>{step.detail}</Text>
              </View>
              <Text style={[styles.rowDetail, complete && styles.verificationCompleteText]}>
                {complete ? 'Verified' : index === nextStepIndex ? 'In progress' : 'Pending'}
              </Text>
            </View>
          );
        })}
      </View>

      {!verification.bvn ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Verify your BVN</Text>
          <Text style={styles.bodyText}>Enter your 11-digit Bank Verification Number. It is required along with your NIN.</Text>
          <Text style={styles.label}>11-digit BVN</Text>
          <TextInput
            value={bvn}
            onChangeText={(value) => setBvn(value.replace(/\D/g, '').slice(0, 11))}
            style={styles.textInput}
            placeholder="00000000000"
            placeholderTextColor={AppColors.textSubtle}
            keyboardType="number-pad"
            maxLength={11}
          />
          <Pressable accessibilityRole="button" onPress={verifyBvn} style={styles.button}>
            <Text style={styles.buttonText}>Verify BVN</Text>
          </Pressable>
        </View>
      ) : null}

      {!verification.nin ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Verify your NIN</Text>
          <Text style={styles.bodyText}>We match your NIN to your name and date of birth. Your NIN stays on this device in this demo.</Text>
          <Text style={styles.label}>11-digit NIN</Text>
          <TextInput
            value={nin}
            onChangeText={(value) => setNin(value.replace(/\D/g, '').slice(0, 11))}
            style={styles.textInput}
            placeholder="00000000000"
            placeholderTextColor={AppColors.textSubtle}
            keyboardType="number-pad"
            maxLength={11}
          />
          <Pressable accessibilityRole="button" onPress={verifyNin} style={styles.button}>
            <Text style={styles.buttonText}>Verify NIN</Text>
          </Pressable>
        </View>
      ) : null}

      {!verification.address ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Confirm your home address</Text>
          <Text style={styles.label}>Street address</Text>
          <TextInput value={streetAddress} onChangeText={setStreetAddress} style={styles.textInput} placeholder="Street address" placeholderTextColor={AppColors.textSubtle} />
          <Text style={styles.label}>City / State</Text>
          <TextInput value={city} onChangeText={setCity} style={styles.textInput} placeholder="Victoria Island, Lagos" placeholderTextColor={AppColors.textSubtle} />
          <Pressable accessibilityRole="button" onPress={confirmAddress} style={styles.button}>
            <Text style={styles.buttonText}>Confirm address</Text>
          </Pressable>
        </View>
      ) : null}

      {!verification.utilityBill ? (
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Upload a utility bill</Text>
          <Text style={styles.bodyText}>Use an electricity, water or waste bill issued in the last 3 months. PDF, JPG or PNG up to 5 MB.</Text>
          <Pressable accessibilityRole="button" onPress={() => void pickUtilityBill()} style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>{billName || 'Choose a file'}</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Your data is protected</Text>
        <Text style={styles.bodyText}>We check these details to verify your identity. A verification check does not lower your credit score.</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: completedCount !== verificationSteps.length }}
          disabled={completedCount !== verificationSteps.length}
          onPress={() => {
            if (returnToScore) {
              router.replace('/creditflow/score');
            } else {
              router.push('/creditflow/limit');
            }
          }}
          style={[styles.button, completedCount !== verificationSteps.length && styles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>
            {completedCount === verificationSteps.length
              ? returnToScore ? 'View credit score' : 'Submit for review'
              : 'Complete all checks to continue'}
          </Text>
        </Pressable>
        {completedCount !== verificationSteps.length ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => returnToScore
              ? router.replace('/creditflow/score?fromVerification=1')
              : router.push('/creditflow/request')}
            style={styles.buttonSecondary}
          >
            <Text style={styles.buttonText}>{returnToScore ? 'Back to credit score' : 'Back to request'}</Text>
          </Pressable>
        ) : null}
      </View>
    </CreditFlowPage>
  );
};
