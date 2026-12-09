import React from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { getCreditSpending, formatNaira } from '../data/creditFlowData';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';
import { useAppSelector } from '@/core/reduxHooks';

export const CardTransactionsScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /cards/{cardId}/transactions?cursor=&limit=20.
  // Example handoff to transaction details:
  // router.push({
  //   pathname: '/creditflow/transactions/[transactionId]',
  //   params: { cardId, transactionId: transaction.id },
  // });
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const transactions = useAppSelector((state) => state.creditFlow.transactions);
  const outstandingBalance = useAppSelector((state) => state.creditFlow.outstandingBalance);
  const creditLimit = useAppSelector((state) => state.creditFlow.creditLimit);
  const spent = getCreditSpending(transactions);

  return (
  <CreditFlowPage title="Card transactions" subtitle="Everything you have spent on your Citywide credit card." backLabel="Back to credit score" onBack={() => router.push('/creditflow/score')}>
    <View style={styles.panel}>
      <View style={[styles.row, isMobile && styles.mobileTransactionSummary]}><View style={[styles.rowCopy, isMobile && styles.mobileTransactionCopy]}><Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>Total card spending</Text><Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{formatNaira(spent)}</Text></View></View>
      <View style={[styles.row, isMobile && styles.mobileTransactionSummary]}><View style={[styles.rowCopy, isMobile && styles.mobileTransactionCopy]}><Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>Available credit</Text><Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText, { color: '#10B981' }]}>{formatNaira(Math.max(creditLimit - outstandingBalance, 0))}</Text></View></View>
      <View style={[styles.row, isMobile && styles.mobileTransactionSummary]}><View style={[styles.rowCopy, isMobile && styles.mobileTransactionCopy]}><Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>Outstanding balance</Text><Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{formatNaira(outstandingBalance)}</Text></View></View>
    </View>
    <View style={styles.panel}>
      <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Recent activity</Text>
      {transactions.length === 0 ? (
        <Text style={styles.rowDetail}>Card purchases and repayments will appear here.</Text>
      ) : transactions.map((transaction) => (
        <View key={transaction.id} style={[styles.row, isMobile && styles.mobileTransactionRow]}>
          <View style={[styles.rowCopy, isMobile && styles.mobileTransactionCopy]}><Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{transaction.merchant}</Text><Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>{transaction.type === 'repayment' ? 'Repayment' : transaction.category} · {transaction.date}</Text></View>
          <View style={isMobile && styles.mobileTransactionCopy}><Text style={[styles.rowTitle, isMobile && styles.mobileCenteredText]}>{transaction.type === 'repayment' ? '−' : ''}{formatNaira(transaction.amount)}</Text><Text style={[styles.rowDetail, isMobile && styles.mobileCenteredText]}>{transaction.type === 'repayment' && transaction.status === 'Settled' ? 'Paid' : transaction.status}</Text></View>
        </View>
      ))}
      <Pressable onPress={() => router.push('/creditflow/settings')} style={styles.buttonSecondary}><Text style={styles.buttonText}>Card settings</Text></Pressable>
    </View>
  </CreditFlowPage>
  );
};
