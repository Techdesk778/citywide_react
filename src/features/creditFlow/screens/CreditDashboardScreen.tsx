import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { CREDIT_LIMIT, CREDIT_STEPS, formatNaira } from '../data/creditFlowData';
import { CreditCardPreview } from '../components/CreditCardPreview';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const CreditDashboardScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /credit/cards/me and /credit/limit-requests for server-owned state.
  // Screen handoff example:
  // router.push({
  //   pathname: '/creditflow/request',
  //   params: { cardId: card.id, source: 'higher-limit' },
  // });
  const { width } = useWindowDimensions();
  const hasRequestedCard = useAppSelector((state) => state.creditFlow.hasRequestedCard);
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const requestSubmitted = hasRequestedCard || hasActiveCard;
  const isWide = width >= 850;
  const [requestedLimit, setRequestedLimit] = useState('');
  const [limitError, setLimitError] = useState('');
  const [limitConfirmation, setLimitConfirmation] = useState('');

  const submitHigherLimitRequest = (): void => {
    // API INTEGRATION: POST /credit/limit-requests.
    // Example:
    // const request = await apiRequest('/credit/limit-requests', {
    //   method: 'POST',
    //   body: { requestedLimit: amount },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    const amount = Number(requestedLimit);
    if (!Number.isSafeInteger(amount) || amount <= CREDIT_LIMIT) {
      setLimitError(`Enter an amount above your current ${formatNaira(CREDIT_LIMIT)} limit.`);
      setLimitConfirmation('');
      return;
    }

    setLimitError('');
    setLimitConfirmation(`Your request for ${formatNaira(amount)} has been received.`);
  };

  return (
    <CreditFlowPage
      title="Credit card dashboard"
      subtitle={requestSubmitted ? 'Your card request was successful.' : "You don't have a Citywide credit card yet."}
    >
      <View style={[styles.panel, styles.dashboardHero, !isWide && styles.dashboardHeroStack]}>
        <View style={styles.dashboardCopy}>
          <Text style={styles.dashboardBadge}>
            {requestSubmitted ? 'REQUEST RECEIVED' : 'Up to ₦2,500,000 · 10% APR'}
          </Text>
          <Text style={styles.dashboardHeroTitle}>
            {requestSubmitted ? 'Request a higher limit' : 'Get your Citywide Platinum card'}
          </Text>
          <Text style={styles.bodyText}>
            {requestSubmitted
              ? 'Enter the credit limit you would like us to review.'
              : 'Request in minutes. Verify once, see your limit, and we deliver the card to your door.'}
          </Text>
          {requestSubmitted ? (
            <View style={styles.dashboardLimitForm}>
              <Text style={styles.label}>Requested limit (₦)</Text>
              <TextInput
                accessibilityLabel="Requested higher credit limit"
                value={requestedLimit}
                onChangeText={(value) => {
                  setRequestedLimit(value.replace(/\D/g, ''));
                  setLimitError('');
                  setLimitConfirmation('');
                }}
                style={styles.dashboardInput}
                placeholder="Enter a limit above ₦2,500,000"
                placeholderTextColor={AppColors.textSubtle}
                keyboardType="number-pad"
                maxLength={10}
              />
              <Pressable
                accessibilityRole="button"
                onPress={submitHigherLimitRequest}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Submit higher limit request</Text>
              </Pressable>
              {limitError ? <Text style={styles.capError}>{limitError}</Text> : null}
              {limitConfirmation ? <Text style={styles.capSaved}>{limitConfirmation}</Text> : null}
            </View>
          ) : (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/request')}
              style={[styles.button, styles.dashboardRequestButton]}
            >
              <Text style={styles.buttonText}>Request credit card</Text>
            </Pressable>
          )}
        </View>
        <View style={styles.dashboardCard}>
          <CreditCardPreview />
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>How it works</Text>
        <View style={[styles.dashboardSteps, !isWide && styles.dashboardStepsStack]}>
          {CREDIT_STEPS.map((step) => (
            <View key={step.number} style={[styles.dashboardStep, !isWide && styles.dashboardStepStack]}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <Text style={styles.rowTitle}>{step.title}</Text>
              <Text style={styles.rowDetail}>{step.detail}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.dashboardBottomRow, !isWide && styles.dashboardStepsStack]}>
        <View style={[styles.panel, isWide ? styles.dashboardBottomCard : styles.dashboardBottomCardStack]}>
          <Text style={styles.panelTitle}>What you get</Text>
          <Text style={styles.bodyText}>
            Limit up to ₦2.5M, the lowest 10% payback rate, no deposit collateral for verified users, and real-time controls.
          </Text>
        </View>
        <View style={[styles.panel, isWide ? styles.dashboardBottomCard : styles.dashboardBottomCardStack]}>
          <Text style={styles.panelTitle}>After approval</Text>
          <Text style={styles.bodyText}>
            This page becomes your credit score and card usage view, with transactions and card settings.
          </Text>
        </View>
      </View>
    </CreditFlowPage>
  );
};
