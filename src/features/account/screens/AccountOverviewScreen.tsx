import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { ACCOUNT_NUMBER, formatAccountNaira } from '../data/accountData';
import { getAccountTransactions } from '../data/accountTransactions';
import { AccountPage } from '../components/AccountPage';
import { AccountTransactionRow } from '../components/AccountTransactionRow';
import { styles } from '../styles/Account.styles';
import { useAppSelector } from '@/core/reduxHooks';

export const AccountOverviewScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // const [balance, transactions] = await Promise.all([
  //   apiRequest('/accounts/me/balance'),
  //   apiRequest('/accounts/me/transactions?limit=4'),
  // ]);
  // Screen handoff example:
  // router.push({
  //   pathname: '/account/transaction/[transactionId]',
  //   params: { transactionId: transaction.id },
  // });
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [amount, setAmount] = useState('');
  const createdDeals = useAppSelector((state) => state.escrow.deals);
  const creditTransactions = useAppSelector((state) => state.creditFlow.transactions);
  const balance = useAppSelector((state) => state.account.balance);
  const recentTransactions = getAccountTransactions(createdDeals, creditTransactions).slice(0, 4);

  return (
    <AccountPage title="Account overview" subtitle="Send, receive and track your money.">
      <View style={styles.panel}>
        <Text style={styles.balanceLabel}>CITYWIDE NAIRA WALLET</Text>
        {/* API INTEGRATION: GET /accounts/me/balance. Refresh after each ledger event.
            Example:
            const balance = await getWalletBalance(accessToken);
            setWalletBalance(balance);
        */}
        <Text style={styles.balance}>{formatAccountNaira(balance)}.00</Text>
        <Text style={styles.details}>Account {ACCOUNT_NUMBER} · Tier 2</Text>
        <Text style={styles.details}>In ₦800,000 this month · Out ₦161,500</Text>
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Receive money</Text>
        <Text style={styles.details}>Share your details to get paid.</Text>
        <View style={styles.accountNumber}>
          <Text style={styles.accountNumberLabel}>Account number</Text>
          <Text style={styles.accountNumberValue}>{ACCOUNT_NUMBER}</Text>
          <Text style={styles.accountNumberLabel}>Citywide · JOHN DOE</Text>
        </View>
        <Pressable onPress={() => Alert.alert('Account details copied', `Account number: ${ACCOUNT_NUMBER}`)} style={styles.buttonSecondary}><Text style={styles.buttonText}>Copy details</Text></Pressable>
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Send money</Text>
        <Text style={styles.fieldLabel}>Bank</Text>
        <TextInput value={bank} onChangeText={setBank} placeholder="Select bank" placeholderTextColor="#6B7280" style={styles.field} />
        <Text style={styles.fieldLabel}>Account number</Text>
        <TextInput value={accountNumber} onChangeText={setAccountNumber} placeholder="0000000000" placeholderTextColor="#6B7280" keyboardType="number-pad" style={styles.field} />
        <Text style={styles.fieldLabel}>Amount (₦)</Text>
        <TextInput value={amount} onChangeText={setAmount} placeholder="0.00" placeholderTextColor="#6B7280" keyboardType="decimal-pad" style={styles.field} />
        {/* API INTEGRATION: POST /payments/transfers with an idempotency key.
            Example:
            const transfer = await createTransfer(
              { bankCode, accountNumber, amount: Number(amount) },
              crypto.randomUUID(),
              accessToken,
            );
            navigateToTransferStatus(transfer.id);
        */}
        <Pressable onPress={() => Alert.alert('Coming soon')} style={styles.button}><Text style={styles.buttonText}>Send money</Text></Pressable>
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Recent transactions</Text>
        {/* API INTEGRATION: GET /accounts/me/transactions?cursor=&limit=4.
            Example:
            const page = await getTransactions(accessToken, nextCursor);
            setTransactions(page.items);
        */}
        {recentTransactions.map((transaction) => (
          <AccountTransactionRow
            key={transaction.id}
            transaction={transaction}
            onPress={() => router.push({
              pathname: '/account/transaction/[transactionId]',
              params: { transactionId: transaction.id },
            })}
          />
        ))}
        <Pressable onPress={() => router.push('/account/history')} style={styles.buttonSecondary}><Text style={styles.buttonText}>View all transactions</Text></Pressable>
      </View>
    </AccountPage>
  );
};
