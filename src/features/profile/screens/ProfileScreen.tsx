import React, { useState } from 'react';
import { Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';
import { AppColors } from '@/shared/theme/Colors';
import { logout } from '@/features/auth/redux/authSlice';
import { resetAccount } from '@/features/account/redux/accountSlice';
import { resetCreditFlow } from '@/features/creditFlow/redux/creditFlowSlice';
import { resetCreditCard } from '@/features/creditCard/redux/creditCardSlice';
import { KYC_VERIFICATION_STEPS, resetKyc } from '@/features/kyc/redux/kycSlice';
import { clearPersistedKycSnapshot } from '@/features/kyc/services/kycPersistence';
import { clearNotifications } from '@/features/notifications/redux/notificationsSlice';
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
  const dispatch = useAppDispatch();
  const [logoutError, setLogoutError] = useState('');
  const { width } = useWindowDimensions();
  const isMobile = width < 600;
  const verification = useAppSelector((state) => state.kyc.verification);
  const kycStatus = useAppSelector((state) => state.kyc.status);
  const hasActiveCard = useAppSelector((state) => state.creditFlow.hasActiveCard);
  const completedChecks = Object.values(verification).filter(Boolean).length;
  const verificationComplete = kycStatus === 'verified' || hasActiveCard;
  const fullName = `${user.firstName} ${user.lastName}`.trim();

  const handleLogout = async (): Promise<void> => {
    setLogoutError('');
    try {
      // API INTEGRATION: revoke the server session before clearing local account state.
      // Example: await apiRequest('/auth/logout', { method: 'POST', accessToken });
      await clearPersistedKycSnapshot();
      dispatch(logout());
      dispatch(resetAccount());
      dispatch(resetKyc());
      dispatch(resetCreditFlow());
      dispatch(resetCreditCard());
      dispatch(clearNotifications());
      router.replace('/login');
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Unable to log out. Please try again.');
    }
  };

  return (
    <ProfilePage title="Your profile" subtitle="Manage your personal information and account access.">
      <View style={styles.panel}>
        <View style={[styles.profileIdentity, isMobile && styles.mobileProfileIdentity]}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{user.initials}</Text></View>
          <View style={[styles.identityCopy, isMobile && styles.mobileIdentityCopy]}>
            <Text style={[styles.fullName, isMobile && styles.mobileCenteredText]}>{fullName}</Text>
            <Text style={[styles.identityDetail, isMobile && styles.mobileCenteredText]}>Citywide account · {user.tier}</Text>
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
        <View style={[styles.profileIdentity, isMobile && styles.mobileProfileIdentity]}>
          <View style={[styles.infoCopy, isMobile && styles.mobileIdentityCopy]}>
            <Text style={[styles.panelTitle, isMobile && styles.mobileCenteredText]}>Verify account</Text>
            <Text style={[styles.progressCopy, isMobile && styles.mobileCenteredText]}>
              {verificationComplete ? 'Your account is verified' : `${completedChecks} of ${KYC_VERIFICATION_STEPS.length} account verification checks complete`}
            </Text>
          </View>
          <Text style={[styles.verifiedText, isMobile && styles.mobileCenteredText]}>{verificationComplete ? 'Verified' : `${completedChecks}/${KYC_VERIFICATION_STEPS.length}`}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${(completedChecks / KYC_VERIFICATION_STEPS.length) * 100}%` }]} />
        </View>
        {!verificationComplete ? (
          <Pressable accessibilityRole="button" onPress={() => router.push('/kyc/verify')} style={styles.button}>
            <Text style={styles.buttonText}>{completedChecks ? 'Continue verification' : 'Verify account'}</Text>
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
        {logoutError ? <Text accessibilityRole="alert" style={styles.logoutError}>{logoutError}</Text> : null}
        <Pressable accessibilityRole="button" onPress={() => void handleLogout()} style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={17} color={AppColors.dangerText} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
      </View>
    </ProfilePage>
  );
};
