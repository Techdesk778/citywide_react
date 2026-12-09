import React from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import type { RouteKey } from '@/features/home/data/types';
import { styles } from '../styles/CreditFlow.styles';

interface CreditFlowPageProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  children: React.ReactNode;
  backLabel?: string;
  onBack?: () => void;
  centerOnMobile?: boolean;
}

const navigateToRoute = (key: RouteKey): void => {
  // API INTEGRATION:
  // Cross-feature navigation should pass opaque cardId/requestId values only.
  // Example:
  // router.push({
  //   pathname: '/creditflow/score',
  //   params: { requestId: request.id, cardId: card.id },
  // });
  if (key === 'home') router.push('/home');
  else if (key === 'escrow') router.push('/escrow');
  else if (key === 'account') router.push('/account');
  else if (key === 'profile') router.push('/profile');
  else router.push('/creditflow');
};

export const CreditFlowPage = ({
  title,
  subtitle,
  eyebrow = 'CREDIT CARD',
  children,
  backLabel,
  onBack,
  centerOnMobile = false,
}: CreditFlowPageProps): React.JSX.Element => {
  const { width } = useWindowDimensions();
  const centerContent = centerOnMobile && width < 600;

  return (
    <View style={styles.root}>
      <AppNavigationHeader activeKey="creditCard" onSelectRoute={navigateToRoute} onLogoPress={() => router.push('/home')} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {backLabel && onBack ? (
          <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹ {backLabel}</Text>
          </Pressable>
        ) : null}
        <Text style={[styles.eyebrow, centerContent && styles.mobileCenteredText]}>{eyebrow}</Text>
        <Text style={[styles.title, centerContent && styles.mobilePageTitle]}>{title}</Text>
        <Text style={[styles.subtitle, centerContent && styles.mobileCenteredText]}>{subtitle}</Text>
        {children}
      </ScrollView>
    </View>
  );
};
