import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import { AppColors } from '@/shared/theme/Colors';
import type { RouteKey } from '@/features/home/data/types';
import { styles } from '../styles/Account.styles';

interface AccountPageProps {
  title: string;
  subtitle: string;
  breadcrumbPage?: string;
  children: React.ReactNode;
}

const navigateToRoute = (key: RouteKey): void => {
  // API INTEGRATION:
  // Navigation should carry IDs only. Screens fetch:
  // /accounts/me, /escrow/deals/{dealId}, /cards/me, or /users/me.
  // Example:
  // router.push({ pathname: '/account', params: { accountId: account.id } });
  if (key === 'home') router.push('/home');
  else if (key === 'escrow') router.push('/escrow');
  else if (key === 'creditCard') router.push('/creditflow');
  else if (key === 'account') router.push('/account');
  else router.push('/profile');
};

export const AccountPage = ({ title, subtitle, breadcrumbPage, children }: AccountPageProps): React.JSX.Element => (
  <View style={styles.root}>
    <AppNavigationHeader activeKey="account" onSelectRoute={navigateToRoute} onLogoPress={() => router.push('/home')} />
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.breadcrumbRow}>
        <Pressable accessibilityRole="link" onPress={() => router.push('/home')}>
          <Text style={styles.breadcrumbLink}>HOME</Text>
        </Pressable>
        <Text style={styles.breadcrumbSlash}>/</Text>
        <Pressable accessibilityRole="link" onPress={() => router.push('/account')}>
          <Text style={styles.breadcrumbLink}>ACCOUNT</Text>
        </Pressable>
        {breadcrumbPage ? (
          <>
            <Text style={styles.breadcrumbSlash}>/</Text>
            <Text style={styles.breadcrumbCurrent}>{breadcrumbPage.toUpperCase()}</Text>
          </>
        ) : null}
      </View>
      <View style={styles.pageTitleRow}>
        <View style={styles.pageTitleIcon}>
          <Ionicons name={breadcrumbPage === 'History' ? 'time-outline' : 'wallet-outline'} size={21} color={AppColors.infoText} />
        </View>
        <Text style={styles.title}>{title}</Text>
      </View>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {children}
    </ScrollView>
  </View>
);
