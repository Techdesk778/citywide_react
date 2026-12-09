import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { nanoid } from '@reduxjs/toolkit';
import { router } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { addNotification } from '@/features/notifications/redux/notificationsSlice';
import { AppColors } from '@/shared/theme/Colors';
import { CreditCardPreview } from '@/features/creditCard/components/CreditCardPreview';
import { CREDIT_STEPS, formatNaira } from '../data/creditFlowData';
import { recordCardExpense, requestHigherCreditLimit } from '../redux/creditFlowSlice';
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
  const dispatch = useAppDispatch();
  const hasRequestedCard = useAppSelector((state) => state.creditFlow.hasRequestedCard);
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const outstandingBalance = useAppSelector((state) => state.creditFlow.outstandingBalance);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);
  const cardDetails = useAppSelector((state) => state.creditCard.cardDetails);
  const user = useAppSelector((state) => state.auth.currentUser);
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const requestedLimit = useAppSelector((state) => state.creditFlow.requestedLimit);
  const higherLimitRequestStatus = useAppSelector((state) => state.creditFlow.higherLimitRequestStatus);
  const requestSubmitted = hasRequestedCard || hasActiveCard;
  const cardRequestPending = hasRequestedCard && !hasActiveCard;
  const needsRepayment = hasActiveCard && outstandingBalance > 0;
  const higherLimitRequestReceived = higherLimitRequestStatus === 'pending' && requestedLimit !== null;
  const isWide = width >= 850;
  const isMobile = width < 600;
  const [requestedLimitInput, setRequestedLimitInput] = useState('');
  const [limitError, setLimitError] = useState('');
  const [spendAmount, setSpendAmount] = useState('');
  const [spendCategory, setSpendCategory] = useState('Retail');
  const [spendError, setSpendError] = useState('');
  const availableCredit = Math.max(creditLimit - outstandingBalance, 0);

  const recordDemoPurchase = (): void => {
    const amount = Number(spendAmount);
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      setSpendError('Enter a purchase amount greater than ₦0.');
      return;
    }
    if (amount > availableCredit) {
      setSpendError(`Enter an amount up to your available ${formatNaira(availableCredit)}.`);
      return;
    }

    const purchasedAt = new Date();
    dispatch(recordCardExpense({
      id: `demo-purchase-${nanoid()}`,
      merchant: `Demo ${spendCategory.toLowerCase()} purchase`,
      category: spendCategory,
      date: purchasedAt.toLocaleString('en-NG', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      sortDate: purchasedAt.toISOString(),
      amount,
      status: 'Settled',
      type: 'purchase',
    }));
    setSpendAmount('');
    setSpendError('');
  };

  const submitHigherLimitRequest = (): void => {
    // API INTEGRATION: POST /credit/limit-requests.
    // Example:
    // const request = await apiRequest('/credit/limit-requests', {
    //   method: 'POST',
    //   body: { requestedLimit: amount },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    const amount = Number(requestedLimitInput);
    if (!Number.isSafeInteger(amount) || amount <= creditLimit) {
      setLimitError(`Enter an amount above your current ${formatNaira(creditLimit)} limit.`);
      return;
    }

    setLimitError('');
    dispatch(requestHigherCreditLimit(amount));
    dispatch(addNotification({
      id: `limit-request-${nanoid()}`,
      title: 'Credit limit request received',
      message: `Your request for ${formatNaira(amount)} has been received.`,
      actionLabel: 'View credit score',
      actionRoute: '/creditflow/score',
      category: 'credit',
      createdAt: new Date().toISOString(),
      read: false,
    }));
  };

  return (
    <CreditFlowPage
      title="Credit card overview"
      subtitle={requestSubmitted ? 'Your card request was successful.' : "You don't have a Citywide credit card yet."}
      centerOnMobile
    >
      <View style={[
        styles.panel,
        styles.dashboardHero,
        !isWide && styles.dashboardHeroStack,
        isMobile && styles.dashboardHeroMobile,
      ]}>
        <View style={[styles.dashboardCopy, isMobile && styles.dashboardCopyMobile]}>
          <Text style={[styles.dashboardBadge, isMobile && styles.dashboardBadgeMobile]}>
            {requestSubmitted
              ? 'REQUEST RECEIVED'
              : kycStatus === 'verified'
                ? `Pre-approved · ${formatNaira(creditLimit)}`
                : 'VERIFY BVN TO CHECK YOUR LIMIT'}
          </Text>
          <Text style={[styles.dashboardHeroTitle, isMobile && styles.mobileCenteredText]}>
            {needsRepayment
              ? 'Make a repayment'
              : cardRequestPending
                ? 'Your card request is under review'
              : higherLimitRequestReceived
                ? 'Limit request received'
                : requestSubmitted ? 'Request a higher limit' : 'Get your Citywide Platinum card'}
          </Text>
          <Text style={[styles.bodyText, isMobile && styles.mobileCenteredText]}>
            {needsRepayment
              ? `Pay your outstanding ${formatNaira(outstandingBalance)} balance before requesting a higher limit.`
              : cardRequestPending
                ? 'Your request has been received. We’ll notify you when the card is approved.'
              : higherLimitRequestReceived
                ? `Your request for ${formatNaira(requestedLimit)} has been received.`
                : requestSubmitted
                  ? `Enter a limit above your current ${formatNaira(creditLimit)} limit.`
                  : 'Request in minutes. Verify once, see your limit, and we deliver the card to your door.'}
          </Text>
          {needsRepayment ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/score?repay=1')}
              style={[styles.button, styles.dashboardRequestButton, isMobile && styles.dashboardRequestButtonMobile]}
            >
              <Text style={[styles.buttonText, styles.dashboardRequestButtonText]}>Make a repayment</Text>
            </Pressable>
          ) : higherLimitRequestReceived ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/score?repay=1')}
              style={[styles.button, styles.dashboardRequestButton, isMobile && styles.dashboardRequestButtonMobile]}
            >
              <Text style={[styles.buttonText, styles.dashboardRequestButtonText]}>Repay limit</Text>
            </Pressable>
          ) : cardRequestPending ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/approval')}
              style={[styles.button, styles.dashboardRequestButton, isMobile && styles.dashboardRequestButtonMobile]}
            >
              <Text style={[styles.buttonText, styles.dashboardRequestButtonText]}>View request status</Text>
            </Pressable>
          ) : requestSubmitted ? (
            <View style={[styles.dashboardLimitForm, isMobile && styles.dashboardLimitFormMobile]}>
              <Text style={styles.label}>Requested limit (₦)</Text>
              <TextInput
                accessibilityLabel="Requested higher credit limit"
                value={requestedLimitInput}
                onChangeText={(value) => {
                  setRequestedLimitInput(value.replace(/\D/g, ''));
                  setLimitError('');
                }}
                style={[styles.dashboardInput, isMobile && styles.dashboardInputMobile]}
                placeholder={`Enter a limit above ${formatNaira(creditLimit)}`}
                placeholderTextColor={AppColors.textSubtle}
                keyboardType="number-pad"
                maxLength={10}
              />
              <Pressable
                accessibilityRole="button"
                onPress={submitHigherLimitRequest}
                style={[styles.button, isMobile && styles.dashboardActionButtonMobile]}
              >
                <Text style={styles.buttonText}>Submit higher limit request</Text>
              </Pressable>
              {limitError ? <Text style={[styles.capError, isMobile && styles.mobileCenteredText]}>{limitError}</Text> : null}
            </View>
          ) : (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/creditflow/request')}
              style={[styles.button, styles.dashboardRequestButton, isMobile && styles.dashboardRequestButtonMobile]}
            >
              <Text style={[styles.buttonText, styles.dashboardRequestButtonText]}>Request credit card</Text>
            </Pressable>
          )}
        </View>
        <View style={[styles.dashboardCard, isMobile && styles.dashboardCardMobile]}>
          <CreditCardPreview
            name={`${user.firstName} ${user.lastName}`}
            details={cardDetails}
            onPress={() => router.push('/creditflow/card-info')}
          />
        </View>
      </View>

      {hasActiveCard ? (
        <View style={styles.panel}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Test a demo card purchase</Text>
          <Text style={[styles.bodyText, isMobile && styles.mobileCenteredText]}>
            Record a sample purchase to update your balance, usage trend and transaction notifications. Available: {formatNaira(availableCredit)}.
          </Text>
          <Text style={styles.label}>Purchase amount (₦)</Text>
          <TextInput
            accessibilityLabel="Demo purchase amount in naira"
            value={spendAmount}
            onChangeText={(value) => {
              setSpendAmount(value.replace(/\D/g, ''));
              setSpendError('');
            }}
            style={styles.textInput}
            placeholder="Enter an amount"
            placeholderTextColor={AppColors.textSubtle}
            keyboardType="number-pad"
            maxLength={10}
          />
          <Text style={styles.label}>Spending category</Text>
          <View style={styles.repaymentModeRow}>
            {['Retail', 'Transport', 'Groceries', 'Software'].map((category) => (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected: spendCategory === category }}
                onPress={() => setSpendCategory(category)}
                style={[
                  styles.repaymentMode,
                  spendCategory === category && styles.repaymentModeSelected,
                ]}
              >
                <Text style={[
                  styles.repaymentModeText,
                  spendCategory === category && styles.repaymentModeTextSelected,
                ]}>
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !spendAmount }}
            disabled={!spendAmount}
            onPress={recordDemoPurchase}
            style={[styles.button, !spendAmount && styles.buttonDisabled]}
          >
            <Text style={styles.buttonText}>Record demo purchase</Text>
          </Pressable>
          {spendError ? <Text style={styles.capError}>{spendError}</Text> : null}
        </View>
      ) : null}

      <View style={styles.panel}>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>How it works</Text>
        <View style={[styles.dashboardSteps, !isWide && styles.dashboardStepsStack]}>
          {CREDIT_STEPS.map((step) => (
            <View key={step.number} style={[
              styles.dashboardStep,
              !isWide && styles.dashboardStepStack,
              isMobile && styles.dashboardStepMobile,
            ]}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{step.title}</Text>
              <Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>{step.detail}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.dashboardBottomRow, !isWide && styles.dashboardStepsStack]}>
        <View style={[styles.panel, isWide ? styles.dashboardBottomCard : styles.dashboardBottomCardStack]}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>What you get</Text>
          <Text style={[styles.bodyText, isMobile && styles.mobileCenteredText]}>
            Your pre-approved amount is assigned after BVN and credit-history checks. The final limit and terms are confirmed with your approval.
          </Text>
        </View>
        <View style={[styles.panel, isWide ? styles.dashboardBottomCard : styles.dashboardBottomCardStack]}>
          <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>After approval</Text>
          <Text style={[styles.bodyText, isMobile && styles.mobileCenteredText]}>
            This page becomes your credit score and card usage view, with transactions and card settings.
          </Text>
        </View>
      </View>
    </CreditFlowPage>
  );
};
