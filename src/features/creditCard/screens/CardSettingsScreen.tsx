import React, { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { AppColors } from '@/shared/theme/Colors';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { formatNaira } from '@/features/creditFlow/data/creditFlowData';
import { CreditFlowPage } from '@/features/creditFlow/components/CreditFlowPage';
import { styles } from '@/features/creditFlow/styles/CreditFlow.styles';
import type { CreditCardDetails } from '../data/cardData';
import {
  setCardControl,
  setCardFrozen,
  setDailyCap,
  setDailyCapEnabled,
  type CardControlKey,
} from '../redux/creditCardSlice';

interface CardSettingsScreenProps {
  cardDetails: CreditCardDetails;
  creditLimit: number;
}

const controlOptions: { key: CardControlKey; label: string; detail: string }[] = [
  { key: 'onlinePayments', label: 'Online payments', detail: 'Web, apps and subscriptions' },
  { key: 'internationalPayments', label: 'International payments', detail: 'Cross-border and escrow settlements' },
  { key: 'atmWithdrawals', label: 'ATM withdrawals', detail: 'Cash at ATMs and POS terminals' },
  { key: 'tapToPay', label: 'Tap to pay', detail: 'Contactless payments' },
];

export const CardSettingsScreen = ({
  cardDetails,
  creditLimit,
}: CardSettingsScreenProps): React.JSX.Element => {
  // API INTEGRATION:
  // GET /cards/{cardId}/controls on mount.
  // PATCH each control and daily-cap endpoint, passing cardId/idempotencyKey.
  // Example handoff after save:
  // router.back();
  // // Re-fetch GET /cards/{cardId}/controls when returning to settings or score.
  const dispatch = useAppDispatch();
  const cardSettings = useAppSelector((state) => state.creditCard);
  const [capInput, setCapInput] = useState(cardSettings.dailyCap?.toString() ?? '');
  const [capError, setCapError] = useState('');
  const { width } = useWindowDimensions();
  const isMobile = width < 600;

  const saveDailyCap = (): void => {
    // API INTEGRATION: PUT /cards/{cardId}/controls/daily-cap.
    // Example:
    // const updated = await apiRequest(`/cards/${cardId}/controls/daily-cap`, {
    //   method: 'PUT',
    //   body: { enabled: capEnabled, amount },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    const amount = Number(capInput);
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      setCapError('Enter a daily limit greater than ₦0.');
      return;
    }

    dispatch(setDailyCap(amount));
    setCapError('');
  };

  return (
    <CreditFlowPage title="Card settings" subtitle="Control how and where your card can be used." backLabel="Back to credit score" onBack={() => router.push('/creditflow/score')}>
      <View style={[styles.panel, isMobile && styles.mobilePanel]}>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Card information</Text>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>{cardDetails.cardName} ···· {cardDetails.lastFour}</Text>
            <Text style={styles.rowDetail}>Expires {cardDetails.expiryDate} · Limit {formatNaira(creditLimit)}</Text>
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/creditflow/card-info')}
          style={styles.buttonSecondary}
        >
          <Text style={styles.buttonText}>View full card information</Text>
        </Pressable>
      </View>
      <View style={[styles.panel, isMobile && styles.mobilePanel]}>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Card controls</Text>
        {controlOptions.map((control) => (
          <React.Fragment key={control.label}>
            {/* API INTEGRATION: PATCH /cards/{cardId}/controls/{controlKey}
                Example:
                await apiRequest(`/cards/${cardId}/controls/${control.key}`, {
                  method: 'PATCH',
                  body: { enabled },
                  idempotencyKey: crypto.randomUUID(),
                });
                Then reconcile this row with the server response.
            */}
          <View key={control.label} style={styles.row}>
            <View style={styles.rowCopy}><Text style={styles.rowTitle}>{control.label}</Text><Text style={styles.rowDetail}>{control.detail}</Text></View>
            <Switch
              value={cardSettings.controls[control.key]}
              onValueChange={(enabled) => {
                dispatch(setCardControl({ key: control.key, enabled }));
              }}
              trackColor={{ false: AppColors.inputSurface, true: AppColors.primary }}
              thumbColor={AppColors.text}
            />
          </View>
          </React.Fragment>
        ))}
      </View>
      <View style={[styles.panel, isMobile && styles.mobilePanel]}>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Daily spending cap</Text>
            <Text style={styles.rowDetail}>Set the maximum you can spend in one day.</Text>
          </View>
          <Switch
            accessibilityLabel="Enable daily spending cap"
            value={cardSettings.dailyCapEnabled}
            onValueChange={(enabled) => {
              dispatch(setDailyCapEnabled(enabled));
              setCapError('');
            }}
            trackColor={{ false: AppColors.inputSurface, true: AppColors.primary }}
            thumbColor={AppColors.text}
          />
        </View>
        {cardSettings.dailyCapEnabled ? (
          <>
            <Text style={styles.label}>Daily limit (₦)</Text>
            <TextInput
              accessibilityLabel="Daily spending limit in naira"
              value={capInput}
              onChangeText={(value) => {
                setCapInput(value.replace(/\D/g, ''));
                setCapError('');
              }}
              style={styles.capInput}
              placeholder="Enter your limit"
              placeholderTextColor={AppColors.textSubtle}
              keyboardType="number-pad"
              maxLength={9}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: !capInput }}
              disabled={!capInput}
              onPress={saveDailyCap}
              style={[styles.button, !capInput && styles.buttonDisabled]}
            >
              <Text style={styles.buttonText}>Save daily limit</Text>
            </Pressable>
            {capError ? <Text style={[styles.capError, isMobile && styles.mobileCenteredText]}>{capError}</Text> : null}
            {cardSettings.dailyCap !== null ? (
              <Text style={[styles.capSaved, isMobile && styles.mobileCenteredText]}>Daily limit set to {formatNaira(cardSettings.dailyCap)}.</Text>
            ) : null}
          </>
        ) : (
          <Text style={[styles.bodyText, isMobile && styles.mobileCenteredText]}>
            {cardSettings.dailyCap === null ? 'No daily spending limit is enabled.' : `Your saved limit is ${formatNaira(cardSettings.dailyCap)} and is currently off.`}
          </Text>
        )}
      </View>
      <View style={[styles.panel, isMobile && styles.mobilePanel]}>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Security and repayment</Text>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Card PIN</Text><Text style={styles.rowDetail}>4-digit code</Text></View><Text style={styles.rowTitle}>Change PIN</Text></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Auto-debit repayment</Text><Text style={styles.rowDetail}>From Citywide Naira Wallet</Text></View><Switch value trackColor={{ true: AppColors.primary }} thumbColor={AppColors.text} /></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Transaction alerts</Text><Text style={styles.rowDetail}>SMS and push for every spend</Text></View><Switch value trackColor={{ true: AppColors.primary }} thumbColor={AppColors.text} /></View>
        <Pressable onPress={() => dispatch(setCardFrozen(!cardSettings.frozen))} style={styles.buttonSecondary}><Text style={styles.buttonText}>{cardSettings.frozen ? 'Unfreeze card' : 'Freeze card'}</Text></Pressable>
      </View>
    </CreditFlowPage>
  );
};
