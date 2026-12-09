import React, { useRef, useState } from 'react';
import { Alert, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { setUserTier } from '@/features/auth/redux/authSlice';
import { CreditFlowPage } from '@/features/creditFlow/components/CreditFlowPage';
import { styles } from '@/features/creditFlow/styles/CreditFlow.styles';
import { createDemoCreditAssessment, formatNaira } from '@/features/creditFlow/data/creditFlowData';
import { setDemoCreditAssessment } from '@/features/creditFlow/redux/creditFlowSlice';
import { addNotification } from '@/features/notifications/redux/notificationsSlice';
import {
  completeKycStep,
  KYC_VERIFICATION_STEPS,
  markKycVerified,
  saveKycHomeAddress,
} from '../redux/kycSlice';
import { kycStyles } from '../styles/Kyc.styles';
import { savePersistedKycSnapshot } from '../services/kycPersistence';

const verificationSteps = [
  { key: 'bvn', title: 'BVN', detail: 'Bank Verification Number', icon: 'card-outline' },
  { key: 'nin', title: 'NIN', detail: 'National Identification Number', icon: 'id-card-outline' },
  { key: 'address', title: 'Home address', detail: 'Where you live now', icon: 'home-outline' },
  { key: 'utilityBill', title: 'Utility bill', detail: 'Proof of address, issued in the last 3 months', icon: 'document-text-outline' },
  { key: 'face', title: 'Face verification', detail: 'Take a selfie to verify it is you', icon: 'person-circle-outline' },
] as const;

export const VerifyAccountScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /kyc/status on mount. POST BVN, NIN, address, document, and face checks.
  // Screen handoff example:
  // const status = await apiRequest('/kyc/status');
  // router.replace({
  //   pathname: '/creditflow/score',
  //   params: { kycStatus: status.status, returnTo: 'score' },
  // });
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  const returnToScore = returnTo === 'score';
  const returnToLimit = returnTo === 'limit';
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const verification = useAppSelector((state) => state.kyc.verification);
  const homeAddress = useAppSelector((state) => state.kyc.homeAddress);
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const user = useAppSelector((state) => state.auth.currentUser);
  const creditAssessment = useAppSelector((state) => ({
    limit: state.creditFlow.preApprovedLimit,
    score: state.creditFlow.creditScore,
  }));
  const completedCount = Object.values(verification).filter(Boolean).length;
  const nextStepIndex = verificationSteps.findIndex((step) => !verification[step.key]);
  const [bvn, setBvn] = useState('');
  const [nin, setNin] = useState('');
  const [streetAddress, setStreetAddress] = useState(homeAddress.streetAddress);
  const [city, setCity] = useState(homeAddress.city);
  const [billName, setBillName] = useState('');
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);

  const openFaceCamera = async (): Promise<void> => {
    const permission = cameraPermission?.granted
      ? cameraPermission
      : await requestCameraPermission();
    if (!permission.granted) {
      Alert.alert('Camera access needed', 'Allow camera access to complete face verification.');
      return;
    }
    setCameraOpen(true);
  };

  const captureFace = async (): Promise<void> => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.7 });
      if (!photo) {
        Alert.alert('Unable to capture selfie', 'Please try again.');
        return;
      }
      // API INTEGRATION: upload photo.uri as multipart data to POST /kyc/face-verifications.
      // Example: const result = await submitFaceVerification(photo.uri, accessToken);
      // In production, only mark this step complete after the server confirms face match and liveness.
      // This demo marks a successful camera capture as complete.
      dispatch(completeKycStep('face'));
      setCameraOpen(false);
    } catch (error) {
      Alert.alert(
        'Unable to capture selfie',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  const verifyBvn = (): void => {
    // API INTEGRATION: POST /kyc/bvn-verifications.
    // Example:
    // const result = await submitBvn({ bvn: bvn.trim() }, accessToken);
    // if (result.status === 'verified') {
    //   dispatch(completeKycStep('bvn'));
    // }
    if (!/^\d{11}$/.test(bvn.trim())) {
      Alert.alert('Check your BVN', 'Enter the 11-digit BVN to continue.');
      return;
    }
    dispatch(completeKycStep('bvn'));
  };

  const verifyNin = (): void => {
    // API INTEGRATION: POST /kyc/nin-verifications.
    // Example:
    // const result = await submitNin({ nin: nin.trim() }, accessToken);
    // if (result.status === 'verified') {
    //   dispatch(completeKycStep('nin'));
    // }
    if (!/^\d{11}$/.test(nin.trim())) {
      Alert.alert('Check your NIN', 'Enter the 11-digit NIN to continue.');
      return;
    }
    dispatch(completeKycStep('nin'));
  };

  const confirmAddress = (): void => {
    if (!streetAddress.trim() || !city.trim()) {
      Alert.alert('Complete your address', 'Enter your street address and city/state.');
      return;
    }
    const savedAddress = { streetAddress: streetAddress.trim(), city: city.trim() };
    dispatch(saveKycHomeAddress(savedAddress));
    dispatch(completeKycStep('address'));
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
      dispatch(completeKycStep('utilityBill'));
    } catch (error) {
      Alert.alert(
        'Unable to select your utility bill',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  const finishVerification = async (): Promise<void> => {
    if (!KYC_VERIFICATION_STEPS.every((step) => verification[step])) return;
    const newAssessment = creditAssessment.limit === null
      ? createDemoCreditAssessment()
      : null;

    try {
      await savePersistedKycSnapshot({
        user: { ...user, tier: 'Tier 2' },
        status: 'verified',
        homeAddress,
        verification: {
          bvn: true,
          nin: true,
          address: true,
          utilityBill: true,
          face: true,
        },
      });
      dispatch(markKycVerified());
      if (newAssessment) dispatch(setDemoCreditAssessment(newAssessment));
      dispatch(setUserTier('Tier 2'));
      dispatch(addNotification({
        id: `verification-success-${Date.now()}`,
        title: 'Credit assessment ready',
        message: newAssessment
          ? `Your demo credit score is ${newAssessment.creditScore} and your pre-approved limit is ${formatNaira(newAssessment.preApprovedLimit)}.`
          : `Your credit score is ${creditAssessment.score ?? 'ready'} and your pre-approved limit is ${creditAssessment.limit ? formatNaira(creditAssessment.limit) : 'being reviewed'}.`,
        actionLabel: 'View credit score',
        actionRoute: '/creditflow/score',
        category: 'security',
        createdAt: new Date().toISOString(),
        read: false,
      }));
      // API INTEGRATION: finalize KYC on the server, which should enqueue the success email.
      // Example: await sendVerificationSuccessEmail({ email: user.email, firstName: user.firstName }, accessToken);
    } catch (error) {
      Alert.alert(
        'Unable to save verification',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  if (kycStatus === 'verified') {
    return (
      <CreditFlowPage title="Verification successful" subtitle="Your account is verified and your Tier 2 access is active.">
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>You’re all set, {user.firstName}.</Text>
          <Text style={styles.bodyText}>
            {creditAssessment.limit !== null
              ? `Your demo credit score is ${creditAssessment.score ?? 'pending'} and your pre-approved limit is ${formatNaira(creditAssessment.limit)}.`
              : 'Your verification is complete. Your credit assessment is being prepared.'}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => returnToScore ? router.replace('/creditflow/score') : router.push('/creditflow/limit')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>{returnToScore ? 'View credit score' : 'Check credit limit'}</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  if (hasActiveCard) {
    return (
      <CreditFlowPage title="Verification complete" subtitle="Identity checks are only required for first-time card requests." backLabel="Credit score" onBack={() => router.push('/creditflow/score')}>
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>You’re already verified</Text>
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
      subtitle="Complete all five checks to unlock your credit limit."
      backLabel={returnToScore ? 'Credit score' : returnToLimit ? 'Home' : 'Request card'}
      onBack={() => returnToScore
        ? router.replace('/creditflow/score?fromVerification=1')
        : returnToLimit
          ? router.replace('/home')
          : router.back()}
    >
      <View style={styles.panel}>
        <View style={[kycStyles.verificationProgressHeader, isMobile && kycStyles.mobileVerificationProgressHeader]}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Your progress</Text>
          <Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{completedCount} of {verificationSteps.length} done</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${(completedCount / verificationSteps.length) * 100}%` }]} />
        </View>
        {verificationSteps.map((step, index) => {
          const complete = verification[step.key];
          return (
            <View key={step.key} style={[kycStyles.verificationStep, isMobile && kycStyles.mobileVerificationStep]}>
              <View style={[kycStyles.verificationStepIcon, complete && kycStyles.verificationStepIconComplete]}>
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
              <Text style={[styles.rowDetail, isMobile && kycStyles.mobileVerificationStatus, complete && kycStyles.verificationCompleteText]}>
                {complete ? 'Verified' : index === nextStepIndex ? 'In progress' : 'Pending'}
              </Text>
            </View>
          );
        })}
      </View>

      {!verification.bvn ? (
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Verify your BVN</Text>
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
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Verify your NIN</Text>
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
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Enter your home address</Text>
          <Text style={styles.label}>Street address</Text>
          <TextInput value={streetAddress} onChangeText={setStreetAddress} style={styles.textInput} placeholder="12 Adeola Odeku St" placeholderTextColor={AppColors.textSubtle} />
          <Text style={styles.label}>City / State</Text>
          <TextInput value={city} onChangeText={setCity} style={styles.textInput} placeholder="Victoria Island, Lagos" placeholderTextColor={AppColors.textSubtle} />
          <Pressable accessibilityRole="button" onPress={confirmAddress} style={styles.button}>
            <Text style={styles.buttonText}>Confirm address</Text>
          </Pressable>
        </View>
      ) : null}

      {!verification.utilityBill ? (
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Upload a utility bill</Text>
          <Text style={styles.bodyText}>Use an electricity, water or waste bill issued in the last 3 months. PDF, JPG or PNG up to 5 MB.</Text>
          <Pressable accessibilityRole="button" onPress={() => void pickUtilityBill()} style={styles.buttonSecondary}>
            <Text style={styles.buttonText}>{billName || 'Choose a file'}</Text>
          </Pressable>
        </View>
      ) : null}

      {!verification.face ? (
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Face verification</Text>
          <Text style={styles.bodyText}>Take a clear selfie to complete your account verification.</Text>
          {cameraOpen ? (
            <>
              <View style={kycStyles.cameraFrame}>
                <CameraView
                  ref={cameraRef}
                  style={kycStyles.camera}
                  facing="front"
                  mode="picture"
                  onMountError={(event) => {
                    setCameraOpen(false);
                    Alert.alert('Camera unavailable', event.message);
                  }}
                />
              </View>
              <Pressable accessibilityRole="button" onPress={() => void captureFace()} style={styles.button}>
                <Text style={styles.buttonText}>Capture selfie</Text>
              </Pressable>
              <Pressable accessibilityRole="button" onPress={() => setCameraOpen(false)} style={styles.buttonSecondary}>
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
            </>
          ) : (
            <Pressable accessibilityRole="button" onPress={() => void openFaceCamera()} style={styles.button}>
              <Text style={styles.buttonText}>Start face verification</Text>
            </Pressable>
          )}
        </View>
      ) : null}

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Your data is protected</Text>
        <Text style={styles.bodyText}>We check these details to verify your identity. A verification check does not lower your credit score.</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: completedCount !== verificationSteps.length }}
          disabled={completedCount !== verificationSteps.length}
          onPress={() => void finishVerification()}
          style={[styles.button, completedCount !== verificationSteps.length && kycStyles.buttonDisabled]}
        >
          <Text style={styles.buttonText}>
            {completedCount === verificationSteps.length
              ? 'Complete verification'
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
