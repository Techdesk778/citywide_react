import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { AppNavigationHeader } from '@/shared/components/AppNavigationHeader';
import type { RouteKey } from '@/features/home/data/types';
import { AppColors } from '@/shared/theme/Colors';
import { styles } from '../styles/Profile.styles';

interface ProfilePageProps {
  title: string;
  subtitle: string;
  backLabel?: string;
  onBack?: () => void;
  children: React.ReactNode;
}

const navigateToRoute = (key: RouteKey): void => {
  // API INTEGRATION:
  // Pass userId/profileVersion to a destination only when needed.
  // Example:
  // router.push({
  //   pathname: '/profile/settings',
  //   params: { profileVersion: profile.updatedAt },
  // });
  if (key === 'home') router.push('/home');
  else if (key === 'escrow') router.push('/escrow');
  else if (key === 'account') router.push('/account');
  else if (key === 'creditCard') router.push('/creditflow');
  else router.push('/profile');
};

export const ProfilePage = ({
  title,
  subtitle,
  backLabel,
  onBack,
  children,
}: ProfilePageProps): React.JSX.Element => (
  <View style={styles.root}>
    <AppNavigationHeader activeKey="profile" onSelectRoute={navigateToRoute} onLogoPress={() => router.push('/home')} />
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {backLabel && onBack ? (
        <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={16} color={AppColors.textPrimary} />
          <Text style={styles.backText}>{backLabel}</Text>
        </Pressable>
      ) : null}
      <Pressable
        accessibilityRole="link"
        accessibilityLabel="Account / Profile, go to account"
        onPress={() => router.push('/account')}
        style={styles.profileBreadcrumb}
      >
        <Text style={styles.eyebrow}>ACCOUNT / PROFILE</Text>
        <Ionicons name="chevron-forward" size={12} color={AppColors.textMuted} />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {children}
    </ScrollView>
  </View>
);
