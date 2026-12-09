import React from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { formatTransactionAmount } from '../data/accountData';
import { findAccountTransaction, getAccountTransactions } from '../data/accountTransactions';
import { AccountPage } from '../components/AccountPage';
import { styles } from '../styles/Account.styles';

const sourceNames = {
  account: 'Wallet',
  escrow: 'Escrow',
  creditCard: 'Credit card',
} as const;

export const TransactionDetailsScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // Use transactionId from useLocalSearchParams, then call
  // GET /accounts/me/transactions/{transactionId}.
  // Example:
  // const { transactionId } = useLocalSearchParams();
  // const transaction = await apiRequest(
  //   `/accounts/me/transactions/${encodeURIComponent(String(transactionId))}`,
  // );
  // Only pass opaque IDs between screens; fetch the authoritative record on the detail screen.
  const { transactionId: param } = useLocalSearchParams<{ transactionId: string | string[] }>();
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const transactionId = Array.isArray(param) ? param[0] : param;
  const createdDeals = useAppSelector((state) => state.escrow.deals);
  const creditTransactions = useAppSelector((state) => state.creditFlow.transactions);
  const transactions = getAccountTransactions(createdDeals, creditTransactions);
  const transaction = transactionId ? findAccountTransaction(transactions, transactionId) : undefined;

  if (!transaction) {
    return (
      <AccountPage title="Transaction not found" subtitle="This transaction may no longer be available." breadcrumbPage="Transaction">
        <Pressable onPress={() => router.push('/account/history')} style={styles.button}>
          <Text style={styles.buttonText}>Back to transaction history</Text>
        </Pressable>
      </AccountPage>
    );
  }

  const signedAmount = `${transaction.direction === 'in' ? '+' : '-'}${formatTransactionAmount(transaction.amount, transaction.currency)}`;
  const statusColor = transaction.status === 'Successful' || transaction.status === 'Released' || transaction.status === 'Settled'
    ? AppColors.successText
    : transaction.status === 'Pending' || transaction.status === 'Escrow'
      ? AppColors.warning
      : AppColors.infoText;

  return (
    <AccountPage title="Transaction details" subtitle="Full details for this account activity." breadcrumbPage="Transaction">
      <View style={[styles.panel, isMobile && styles.mobilePanel]}>
        <Text style={[styles.sourceTag, isMobile && styles.mobileCenteredText]}>{sourceNames[transaction.source]}</Text>
        <Text style={[styles.balance, isMobile && styles.mobileCenteredText, { marginTop: 12, color: transaction.direction === 'in' ? AppColors.success : AppColors.text }]}>
          {signedAmount}
        </Text>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>{transaction.name}</Text>
        <Text style={[styles.details, isMobile && styles.mobileCenteredText]}>{transaction.description}</Text>
        <View style={[styles.detailRow, isMobile && styles.mobileDetailRow]}>
          <Text style={styles.detailLabel}>Status</Text>
          <Text style={[styles.detailValue, isMobile && styles.mobileDetailText, { color: statusColor }]}>{transaction.status}</Text>
        </View>
        <View style={[styles.detailRow, isMobile && styles.mobileDetailRow]}>
          <Text style={styles.detailLabel}>Date</Text>
          <Text style={[styles.detailValue, isMobile && styles.mobileDetailText]}>{transaction.date}</Text>
        </View>
        <View style={[styles.detailRow, isMobile && styles.mobileDetailRow]}>
          <Text style={styles.detailLabel}>Payment method</Text>
          <Text style={[styles.detailValue, isMobile && styles.mobileDetailText]}>{transaction.method}</Text>
        </View>
        <View style={[styles.detailRow, isMobile && styles.mobileDetailRow]}>
          <Text style={styles.detailLabel}>Reference</Text>
          <Text style={[styles.detailValue, isMobile && styles.mobileDetailText]}>{transaction.reference}</Text>
        </View>
        <View style={[styles.detailRow, isMobile && styles.mobileDetailRow]}>
          <Text style={styles.detailLabel}>Transaction fee</Text>
          <Text style={[styles.detailValue, isMobile && styles.mobileDetailText]}>{formatTransactionAmount(transaction.fee, transaction.currency)}</Text>
        </View>
      </View>
      <Pressable onPress={() => router.push('/account/history')} style={styles.buttonSecondary}>
        <Text style={styles.buttonText}>Back to transaction history</Text>
      </Pressable>
    </AccountPage>
  );
};
