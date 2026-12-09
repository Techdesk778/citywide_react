import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import { router } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import type { AccountTransactionFilter } from '../data/accountData';
import {
  createTransactionStatementHtml,
  filterAccountTransactions,
  formatTransactionTotals,
  getAccountTransactions,
} from '../data/accountTransactions';
import { setTransactionFilter } from '../redux/accountSlice';
import { AccountPage } from '../components/AccountPage';
import { AccountTransactionRow } from '../components/AccountTransactionRow';
import { styles } from '../styles/Account.styles';

const filters: { key: AccountTransactionFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'in', label: 'Money in' },
  { key: 'out', label: 'Money out' },
  { key: 'escrow', label: 'Escrow' },
  { key: 'creditCard', label: 'Credit card' },
];

export const AccountHistoryScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /accounts/me/transactions?cursor=&filter=&limit=20.
  // Example screen handoff:
  // router.push({
  //   pathname: '/account/transaction/[transactionId]',
  //   params: { transactionId: transaction.id, source: 'wallet' },
  // });
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const filter = useAppSelector((state) => state.account.transactionFilter);
  const createdDeals = useAppSelector((state) => state.escrow.deals);
  const creditTransactions = useAppSelector((state) => state.creditFlow.transactions);
  const [printing, setPrinting] = useState(false);
  const allTransactions = useMemo(
    () => getAccountTransactions(createdDeals, creditTransactions),
    [createdDeals, creditTransactions],
  );
  const transactions = filterAccountTransactions(allTransactions, filter);
  const moneyIn = allTransactions.filter((item) => item.direction === 'in');
  const moneyOut = allTransactions.filter((item) => item.direction === 'out');
  const pending = allTransactions.filter((item) => item.status === 'Pending');
  const heldInEscrow = allTransactions.filter(
    (item) => item.source === 'escrow' && ['Escrow', 'Pending', 'Disputed'].includes(item.status),
  );

  const printStatement = async (): Promise<void> => {
    // API INTEGRATION: generate statements from server ledger data:
    // GET /accounts/me/statements?from=&to=&format=pdf.
    // Example:
    // const statement = await apiRequest('/accounts/me/statements', {
    //   method: 'POST',
    //   body: { from, to, format: 'pdf' },
    // });
    // await Print.printAsync({ uri: statement.downloadUrl });
    setPrinting(true);
    try {
      const html = createTransactionStatementHtml(allTransactions);
      if (Platform.OS === 'web') {
        await Print.printToFileAsync({ html });
      } else {
        await Print.printAsync({ html });
      }
    } catch (error) {
      Alert.alert(
        'Unable to print statement',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setPrinting(false);
    }
  };

  return (
    <AccountPage title="Transaction history" subtitle="Wallet, escrow and credit-card activity." breadcrumbPage="History">
      <Pressable onPress={() => router.push('/account')} style={styles.buttonSecondary}>
        <Text style={styles.buttonText}>‹ Back to account</Text>
      </Pressable>
      <View style={styles.panel}>
        <View style={[styles.summaryRow, isMobile && styles.mobileSummaryRow]}>
          <View style={[styles.summaryItem, isMobile && styles.mobileSummaryItem]}>
            <Text style={[styles.transactionDetail, isMobile && styles.mobileSummaryText]}>Money in</Text>
            <Text style={[styles.summaryAmount, isMobile && styles.mobileSummaryText, { color: AppColors.success }]}>{formatTransactionTotals(moneyIn)}</Text>
          </View>
          <View style={[styles.summaryItem, isMobile && styles.mobileSummaryItem]}>
            <Text style={[styles.transactionDetail, isMobile && styles.mobileSummaryText]}>Money out</Text>
            <Text style={[styles.summaryAmount, isMobile && styles.mobileSummaryText]}>{formatTransactionTotals(moneyOut)}</Text>
          </View>
        </View>
        <View style={[styles.summaryRow, isMobile && styles.mobileSummaryRow, { marginTop: 16 }]}>
          <View style={[styles.summaryItem, isMobile && styles.mobileSummaryItem]}>
            <Text style={[styles.transactionDetail, isMobile && styles.mobileSummaryText]}>Pending</Text>
            <Text style={[styles.summaryAmount, isMobile && styles.mobileSummaryText, { color: AppColors.warning }]}>{formatTransactionTotals(pending)}</Text>
          </View>
          <View style={[styles.summaryItem, isMobile && styles.mobileSummaryItem]}>
            <Text style={[styles.transactionDetail, isMobile && styles.mobileSummaryText]}>Held in escrow</Text>
            <Text style={[styles.summaryAmount, isMobile && styles.mobileSummaryText, { color: AppColors.infoText }]}>{formatTransactionTotals(heldInEscrow)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.panel}>
        <Pressable
          accessibilityRole="button"
          disabled={printing}
          onPress={() => void printStatement()}
          style={[styles.statementButton, isMobile && styles.mobileStatementButton, printing && styles.transactionPressed]}
        >
          <Ionicons name="print-outline" size={17} color={AppColors.textPrimary} />
          <Text style={styles.buttonText}>{printing ? 'Preparing statement…' : 'Print transaction statement'}</Text>
        </Pressable>
        <View style={[styles.filterRow, isMobile && styles.mobileFilterRow]}>
          {filters.map((item) => (
            <Pressable
              key={item.key}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === item.key }}
              onPress={() => dispatch(setTransactionFilter(item.key))}
              style={[styles.filterButton, filter === item.key && styles.filterButtonActive]}
            >
              <Text style={styles.filterText}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>All transactions · {transactions.length}</Text>
        {transactions.map((transaction) => (
          <AccountTransactionRow
            key={transaction.id}
            transaction={transaction}
            isMobile={isMobile}
            onPress={() => router.push({
              pathname: '/account/transaction/[transactionId]',
              params: { transactionId: transaction.id },
            })}
          />
        ))}
        <Text style={styles.transactionDetail}>Showing {transactions.length} of {allTransactions.length}</Text>
      </View>
    </AccountPage>
  );
};
