import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { CreditFlowPage } from '../components/CreditFlowPage';
import { styles } from '../styles/CreditFlow.styles';

export const CreditApprovalScreen = (): React.JSX.Element => {
  // API INTEGRATION: poll or subscribe to GET /credit/card-requests/{requestId}.
  // Example:
  // const request = await apiRequest(`/credit/card-requests/${requestId}`);
  // dispatch(setCreditRequestStatus(request.status));
  // Do not determine approval status from a demo/local Redux flag.
  const isApproved = useAppSelector((state) => state.creditFlow.approvalStatus === 'approved');

  const viewCreditScore = (): void => {
    // API INTEGRATION:
    // Refresh GET /credit/card-requests/{requestId} and GET /credit/cards/me.
    // Then pass cardId/requestId to the score screen:
    // router.replace({
    //   pathname: '/creditflow/score',
    //   params: { cardId: card.id, requestId: request.id },
    // });
    router.replace('/creditflow/score');
  };

  return (
    <CreditFlowPage
      title={isApproved ? 'Card approved' : 'Card request successful'}
      subtitle={isApproved ? 'Your credit card request has been approved.' : 'Your request has been received.'}
      backLabel="Home"
      onBack={() => router.replace('/home')}
    >
      <View style={styles.panel}>
        <View style={styles.requestSuccessIcon}>
          <Ionicons name={isApproved ? 'checkmark-circle' : 'checkmark'} size={26} color={AppColors.successText} />
        </View>
        <Text style={styles.panelTitle}>{isApproved ? 'Your card is approved' : 'Your card request was successful'}</Text>
        <Text style={styles.bodyText}>
          {isApproved
            ? 'Your approved credit limit and score are available on your credit score screen.'
            : 'Your application has been submitted. You can view your credit score while we review your request.'}
        </Text>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: '75%' }]} /></View>
        <Text style={styles.rowTitle}>{isApproved ? 'Approved' : 'Waiting approval'}</Text>
        <Text style={styles.rowDetail}>{isApproved ? 'Your credit card is ready.' : 'Card approval · Usually 24 to 48 hours'}</Text>
        <Pressable accessibilityRole="button" onPress={viewCreditScore} style={styles.button}>
          <Text style={styles.buttonText}>View credit score</Text>
        </Pressable>
      </View>
    </CreditFlowPage>
  );
};
