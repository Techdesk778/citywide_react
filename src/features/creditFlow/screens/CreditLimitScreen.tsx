import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { nanoid } from '@reduxjs/toolkit';
import { router } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { addNotification } from '@/features/notifications/redux/notificationsSlice';
import { formatNaira } from '../data/creditFlowData';
import { completeCardRequest } from '../redux/creditFlowSlice';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const CreditLimitScreen = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const preApprovedLimit = useAppSelector((state) => state.creditFlow.preApprovedLimit);
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const hasRequestedCard = useAppSelector((state) => state.creditFlow.hasRequestedCard);
  const submitRequest = (): void => {
    if (preApprovedLimit === null) return;
    // API INTEGRATION: replace local completion with POST /credit/card-requests.
    // Example:
    // const request = await apiClient.post('/credit/card-requests', {
    //   limit: preApprovedLimit,
    //   idempotencyKey,
    // });
    // dispatch(setCreditRequestStatus(request.status));
    // Screen handoff example after the server records the accepted offer:
    // router.push({
    //   pathname: '/creditflow/request',
    //   params: { confirmDelivery: '1', requestId: request.id },
    // });
    dispatch(completeCardRequest());
    dispatch(addNotification({
      id: `card-request-${nanoid()}`,
      title: 'Credit card request received',
      message: `Your request for ${formatNaira(preApprovedLimit)} has been received.`,
      actionLabel: 'View credit score',
      actionRoute: '/creditflow/score',
      category: 'credit',
      createdAt: new Date().toISOString(),
      read: false,
    }));
    router.push('/creditflow/request?confirmDelivery=1');
  };

  if (hasActiveCard) {
    return (
      <CreditFlowPage
        title="Limit already approved"
        subtitle="You have already accepted this credit limit."
        backLabel="Home"
        onBack={() => router.replace('/home')}
      >
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Your limit is already approved</Text>
          <Text style={styles.bodyText}>
            Your accepted limit is on file. You can return home or review your credit score and repayments.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace('/home')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Return to home</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/creditflow/score')}
            style={styles.buttonSecondary}
          >
            <Text style={styles.buttonText}>View credit score</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  if (hasRequestedCard) {
    return (
      <CreditFlowPage
        title="Credit card request received"
        subtitle="Your request is being reviewed."
        backLabel="Home"
        onBack={() => router.replace('/home')}
      >
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Your requested limit</Text>
          <Text style={styles.metric}>
            {preApprovedLimit === null ? 'Assessment unavailable' : formatNaira(preApprovedLimit)}
          </Text>
          <Text style={styles.bodyText}>
            We’ll notify you when the review is complete.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/creditflow/approval')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>View request status</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  if (kycStatus !== 'verified') {
    const alreadyHasCard = hasActiveCard;
    return (
      <CreditFlowPage
        title={alreadyHasCard ? 'Account already verified' : 'Verify your account'}
        subtitle={alreadyHasCard
          ? 'Your credit card and account are already active.'
          : 'Verify your account before checking your credit limit.'}
        backLabel="Home"
        onBack={() => router.push('/home')}
      >
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>
            {alreadyHasCard ? 'View your credit health' : 'Verification required'}
          </Text>
          <Text style={styles.bodyText}>
            {alreadyHasCard
              ? 'Your existing credit limit is available on your credit score screen.'
              : 'Complete account verification to check your credit limit and secure your card.'}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push(alreadyHasCard ? '/creditflow/score' : '/kyc/verify?returnTo=limit')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>{alreadyHasCard ? 'View credit score' : 'Continue verification'}</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  if (preApprovedLimit === null) {
    return (
      <CreditFlowPage
        title="Credit assessment unavailable"
        subtitle="Complete verification before viewing your demo credit offer."
        backLabel="Home"
        onBack={() => router.replace('/home')}
      >
        <View style={styles.panel}>
          <Text style={styles.panelTitle}>No assessment is available yet</Text>
          <Text style={styles.bodyText}>
            Your demo limit and score are assigned after all verification checks are completed.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/kyc/verify?returnTo=limit')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>Continue verification</Text>
          </Pressable>
        </View>
      </CreditFlowPage>
    );
  }

  return (
    <CreditFlowPage title="Your credit limit" subtitle="Account verified. This is what you qualify for." backLabel="Verify account" onBack={() => router.back()}>
      <View style={styles.panel}>
        <Text style={styles.label}>PRE-APPROVED LIMIT</Text>
        <Text style={styles.metric}>{formatNaira(preApprovedLimit)}</Text>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Interest rate</Text><Text style={styles.rowDetail}>10% APR</Text></View></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Deposit</Text><Text style={styles.rowDetail}>None needed</Text></View></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Assessment source</Text><Text style={styles.rowDetail}>Demo BVN and identity assessment</Text></View></View>
        <Text style={styles.bodyText}>This randomized offer is for testing only and is not a real credit decision.</Text>
        <Pressable accessibilityRole="button" onPress={submitRequest} style={styles.button}><Text style={styles.buttonText}>Accept limit and submit</Text></Pressable>
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Approval status</Text>
        <Text style={styles.bodyText}>✓  Request submitted{'\n'}✓  Account verified{'\n'}✓  Credit limit checked{'\n'}4  Under review{'\n'}5  Card approved{'\n'}6  Card on its way</Text>
      </View>
    </CreditFlowPage>
  );
};
