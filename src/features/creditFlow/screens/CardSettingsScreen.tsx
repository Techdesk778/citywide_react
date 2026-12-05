import React, { useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AppColors } from '@/shared/theme/Colors';
import { formatNaira } from '../data/creditFlowData';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

const defaultControls = [
  { label: 'Online payments', detail: 'Web, apps and subscriptions', enabled: true },
  { label: 'International payments', detail: 'Cross-border and escrow settlements', enabled: true },
  { label: 'ATM withdrawals', detail: 'Cash at ATMs and POS terminals', enabled: true },
  { label: 'Tap to pay', detail: 'Contactless payments', enabled: false },
];

export const CardSettingsScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /cards/{cardId}/controls on mount.
  // PATCH each control and daily-cap endpoint, passing cardId/idempotencyKey.
  // Example handoff after save:
  // router.back();
  // // Re-fetch GET /cards/{cardId}/controls when returning to settings or score.
  const [controls, setControls] = useState(defaultControls);
  const [frozen, setFrozen] = useState(false);
  const [capEnabled, setCapEnabled] = useState(false);
  const [capInput, setCapInput] = useState('');
  const [savedCap, setSavedCap] = useState<number | null>(null);
  const [capError, setCapError] = useState('');

  const saveDailyCap = (): void => {
    // API INTEGRATION: PUT /cards/{cardId}/controls/daily-cap.
    // Example:
    // const updated = await apiRequest(`/cards/${cardId}/controls/daily-cap`, {
    //   method: 'PUT',
    //   body: { enabled: capEnabled, amount },
    //   idempotencyKey: crypto.randomUUID(),
    // });
    // setSavedCap(updated.dailyCap);
    const amount = Number(capInput);
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      setCapError('Enter a daily limit greater than ₦0.');
      return;
    }

    setSavedCap(amount);
    setCapError('');
  };

  return (
    <CreditFlowPage title="Card settings" subtitle="Control how and where your card can be used." backLabel="Back to credit score" onBack={() => router.push('/creditflow/score')}>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Card controls</Text>
        {controls.map((control, index) => (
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
              value={control.enabled}
              onValueChange={(enabled) => setControls((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, enabled } : item))}
              trackColor={{ false: AppColors.inputSurface, true: AppColors.primary }}
              thumbColor={AppColors.text}
            />
          </View>
          </React.Fragment>
        ))}
      </View>
      <View style={styles.panel}>
        <View style={styles.row}>
          <View style={styles.rowCopy}>
            <Text style={styles.rowTitle}>Daily spending cap</Text>
            <Text style={styles.rowDetail}>Set the maximum you can spend in one day.</Text>
          </View>
          <Switch
            accessibilityLabel="Enable daily spending cap"
            value={capEnabled}
            onValueChange={(enabled) => {
              setCapEnabled(enabled);
              setCapError('');
            }}
            trackColor={{ false: AppColors.inputSurface, true: AppColors.primary }}
            thumbColor={AppColors.text}
          />
        </View>
        {capEnabled ? (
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
            {capError ? <Text style={styles.capError}>{capError}</Text> : null}
            {savedCap !== null ? (
              <Text style={styles.capSaved}>Daily limit set to {formatNaira(savedCap)}.</Text>
            ) : null}
          </>
        ) : (
          <Text style={styles.bodyText}>
            {savedCap === null ? 'No daily spending limit is enabled.' : `Your saved limit is ${formatNaira(savedCap)} and is currently off.`}
          </Text>
        )}
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Security and repayment</Text>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Card PIN</Text><Text style={styles.rowDetail}>4-digit code</Text></View><Text style={styles.rowTitle}>Change PIN</Text></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Auto-debit repayment</Text><Text style={styles.rowDetail}>From Citywide Naira Wallet</Text></View><Switch value trackColor={{ true: AppColors.primary }} thumbColor={AppColors.text} /></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Transaction alerts</Text><Text style={styles.rowDetail}>SMS and push for every spend</Text></View><Switch value trackColor={{ true: AppColors.primary }} thumbColor={AppColors.text} /></View>
        <Pressable onPress={() => setFrozen((value) => !value)} style={styles.buttonSecondary}><Text style={styles.buttonText}>{frozen ? 'Unfreeze card' : 'Freeze card'}</Text></Pressable>
      </View>
    </CreditFlowPage>
  );
};
