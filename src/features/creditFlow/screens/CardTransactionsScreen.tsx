import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { CARD_TRANSACTIONS, formatNaira } from '../data/creditFlowData';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const CardTransactionsScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // GET /cards/{cardId}/transactions?cursor=&limit=20.
  // Example handoff to transaction details:
  // router.push({
  //   pathname: '/creditflow/transactions/[transactionId]',
  //   params: { cardId, transactionId: transaction.id },
  // });
  return (
  <CreditFlowPage title="Card transactions" subtitle="Everything you have spent on your Citywide credit card." backLabel="Back to credit score" onBack={() => router.push('/creditflow/score')}>
    <View style={styles.panel}>
      <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowDetail}>Spent this cycle</Text><Text style={styles.rowTitle}>{formatNaira(260_000)}</Text></View></View>
      <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowDetail}>Available credit</Text><Text style={[styles.rowTitle, { color: '#10B981' }]}>{formatNaira(1_240_000)}</Text></View></View>
      <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowDetail}>Next payment</Text><Text style={styles.rowTitle}>Nov 28 · Minimum ₦26,000</Text></View></View>
    </View>
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Recent activity</Text>
      {CARD_TRANSACTIONS.map((transaction) => (
        <View key={transaction.id} style={styles.row}>
          <View style={styles.rowCopy}><Text style={styles.rowTitle}>{transaction.merchant}</Text><Text style={styles.rowDetail}>{transaction.category} · {transaction.date}</Text></View>
          <View><Text style={styles.rowTitle}>{formatNaira(transaction.amount)}</Text><Text style={styles.rowDetail}>{transaction.status}</Text></View>
        </View>
      ))}
      <Pressable onPress={() => router.push('/creditflow/settings')} style={styles.buttonSecondary}><Text style={styles.buttonText}>Card settings</Text></Pressable>
    </View>
  </CreditFlowPage>
  );
};
