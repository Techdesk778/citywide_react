import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { ProfilePage } from '../components/ProfilePage';
import { styles } from '../styles/Profile.styles';

export const ProfileScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // Load GET /users/me and merge server KYC/card status here.
  // Example:
  // const profile = await apiRequest('/users/me');
  // const kyc = await apiRequest('/kyc/status');
  // router.push({ pathname: '/profile/settings', params: { profileVersion: kyc.updatedAt } });
  const user = useAppSelector((state) => state.auth.currentUser);
  const verification = useAppSelector((state) => state.creditFlow.verification);
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const completedChecks = Object.values(verification).filter(Boolean).length;
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  return (
    <ProfilePage title="Your profile" subtitle="Manage your personal information and account access.">
      <View style={styles.panel}>
        <View style={styles.profileIdentity}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{user.initials}</Text></View>
          <View style={styles.identityCopy}>
            <Text style={styles.fullName}>{fullName}</Text>
            <Text style={styles.identityDetail}>Citywide account · {user.tier}</Text>
          </View>
          <View style={styles.tierBadge}><Text style={styles.tierText}>{user.tier}</Text></View>
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Personal information</Text>
        <View style={styles.infoRow}>
          <View style={styles.infoIcon}><Ionicons name="mail-outline" size={17} color={AppColors.infoText} /></View>
          <View style={styles.infoCopy}><Text style={styles.infoLabel}>Email address</Text><Text style={styles.infoValue}>{user.email || 'Add an email address'}</Text></View>
          <Ionicons name="checkmark-circle" size={18} color={AppColors.success} />
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoIcon}><Ionicons name="call-outline" size={17} color={AppColors.infoText} /></View>
          <View style={styles.infoCopy}><Text style={styles.infoLabel}>Phone number</Text><Text style={styles.infoValue}>{user.phoneNumber ? `+234 ${user.phoneNumber}` : 'Add a phone number'}</Text></View>
          <Ionicons name="checkmark-circle" size={18} color={AppColors.success} />
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.push('/profile/settings')} style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Edit profile and security settings</Text>
          <Ionicons name="chevron-forward" size={17} color={AppColors.textMuted} />
        </Pressable>
      </View>

      <View style={styles.panel}>
        <View style={styles.profileIdentity}>
          <View style={styles.infoCopy}>
            <Text style={styles.panelTitle}>Identity verification</Text>
            <Text style={styles.progressCopy}>
              {hasActiveCard ? 'Verified for your active credit card' : `${completedChecks} of 4 card verification checks complete`}
            </Text>
          </View>
          <Text style={styles.verifiedText}>{hasActiveCard ? 'Verified' : `${completedChecks}/4`}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${(completedChecks / 4) * 100}%` }]} />
        </View>
        {!hasActiveCard && completedChecks < 4 ? (
          <Pressable accessibilityRole="button" onPress={() => router.push('/creditflow/verify')} style={styles.button}>
            <Text style={styles.buttonText}>Continue verification</Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Account</Text>
        <Pressable accessibilityRole="button" onPress={() => router.push('/account')} style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Wallet and account details</Text>
          <Ionicons name="chevron-forward" size={17} color={AppColors.textMuted} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push('/account/history')} style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Transaction history and statements</Text>
          <Ionicons name="chevron-forward" size={17} color={AppColors.textMuted} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push('/profile/settings')} style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Security and notifications</Text>
          <Ionicons name="chevron-forward" size={17} color={AppColors.textMuted} />
        </Pressable>
      </View>
    </ProfilePage>
  );
};
