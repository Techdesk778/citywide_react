import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useAppDispatch } from '@/core/reduxHooks';
import { CREDIT_LIMIT, formatNaira } from '../data/creditFlowData';
import { completeCardRequest } from '../redux/creditFlowSlice';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const CreditLimitScreen = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const submitRequest = (): void => {
    // API INTEGRATION: replace local completion with POST /credit/card-requests.
    // Example:
    // const request = await apiClient.post('/credit/card-requests', {
    //   limit: CREDIT_LIMIT,
    //   idempotencyKey,
    // });
    // dispatch(setCreditRequestStatus(request.status));
    // Screen handoff example:
    // router.push({
    //   pathname: '/creditflow/approval',
    //   params: { requestId: request.id, status: request.status },
    // });
    dispatch(completeCardRequest());
    router.push('/creditflow/approval');
  };

  return (
    <CreditFlowPage title="Your credit limit" subtitle="Account verified. This is what you qualify for." backLabel="Verify account" onBack={() => router.back()}>
      <View style={styles.panel}>
        <Text style={styles.label}>PRE-APPROVED LIMIT</Text>
        <Text style={styles.metric}>{formatNaira(CREDIT_LIMIT)}</Text>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Interest rate</Text><Text style={styles.rowDetail}>10% APR</Text></View></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Deposit</Text><Text style={styles.rowDetail}>None needed</Text></View></View>
        <View style={styles.row}><View style={styles.rowCopy}><Text style={styles.rowTitle}>Credit score</Text><Text style={styles.rowDetail}>782</Text></View></View>
        <Text style={styles.bodyText}>Checking your limit does not affect your score.</Text>
        <Pressable accessibilityRole="button" onPress={submitRequest} style={styles.button}><Text style={styles.buttonText}>Accept limit and submit</Text></Pressable>
      </View>
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Approval status</Text>
        <Text style={styles.bodyText}>✓  Request submitted{'\n'}✓  Account verified{'\n'}✓  Credit limit checked{'\n'}4  Under review{'\n'}5  Card approved{'\n'}6  Card on its way</Text>
      </View>
    </CreditFlowPage>
  );
};
