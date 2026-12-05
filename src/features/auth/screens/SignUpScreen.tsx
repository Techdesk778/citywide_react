import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons'; // Or 'react-native-vector-icons/Ionicons'
import { router } from 'expo-router';
import { SIGNUP_DATA } from '../data/signUpData';
import { CustomTextInput } from '@/shared/components/CustomTextInput';
import { CustomButton } from '@/shared/components/CustomButton';
import { CitywideCreditCard } from '@/shared/components/CitywideCreditCard';
import { styles } from '../styles/SignUpScreen.styles';
import { AppColors } from '@/shared/theme/Colors';
import StaticAppBar from '@/shared/components/StaticAppBar';
import { useAppDispatch } from '@/core/reduxHooks';
import { setMockUser } from '../redux/authSlice';
import { getMockSignUpValidationError } from '../data/authValidation';
import { DEMO_CARD_LAST_FOUR } from '@/shared/data/demoAccount';

export const SignUpScreen = (): React.JSX.Element => {
  // API INTEGRATION:
  // const session = await register({
  //   firstName: form.firstName,
  //   lastName: form.lastName,
  //   email: form.email,
  //   phoneNumber: form.phoneNumber,
  //   password,
  //   agreedToTerms: form.agreedToTerms,
  // });
  // Example screen handoff:
  // await secureSessionStore.save(session);
  // router.replace({
  //   pathname: '/creditflow/request',
  //   params: { userId: session.userId, nextStep: 'kyc' },
  // });
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 960;
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    otherNames: '',
    email: '',
    phoneNumber: '',
    agreedToTerms: false,
  });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const getPasswordStrengthCount = (pwd: string): number => {
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return score;
  };

  const strengthCount = getPasswordStrengthCount(password);
  const handlePhoneNumberChange = (value: string): void => {
    setForm((current) => ({ ...current, phoneNumber: value.replace(/\D/g, '').slice(0, 10) }));
  };

  const handleCreateAccount = (): void => {
    // API INTEGRATION: replace mock validation and setMockUser.
    // Example:
    // const session = await apiClient.post('/auth/register', {
    //   ...form,
    //   password,
    //   termsAccepted: form.agreedToTerms,
    // });
    // await secureSessionStore.save(session);
    // dispatch(setAuthenticatedUser(session.user));
    const validationError = getMockSignUpValidationError(form, password, confirmPassword);
    if (validationError) {
      Alert.alert('Check your account details', validationError);
      return;
    }

    const firstName = form.firstName.trim();
    const lastName = form.lastName.trim();
    dispatch(setMockUser({
      firstName,
      lastName,
      initials: `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase(),
      tier: 'Tier 2',
      email: form.email.trim(),
      phoneNumber: form.phoneNumber,
    }));
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StaticAppBar
        title={SIGNUP_DATA.brand.name}
        logoSubtitle={SIGNUP_DATA.brand.badgeText}
        navigationItems={[]}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header */}
        <View
          style={[
            styles.header,
            styles.headerRightOnly,
            !isWideScreen && styles.headerRightOnlyCompact,
          ]}
        >
          <View style={[styles.headerRight, !isWideScreen && styles.headerRightCompact]}>
            <View style={styles.inlinePrompt}>
              <Text style={styles.mutedText}>
                {SIGNUP_DATA.brand.existingAccountPrompt}
              </Text>
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.linkText}>{SIGNUP_DATA.brand.signInText}</Text>
              </TouchableOpacity>
            </View>
            {isWideScreen && <Text style={styles.headerDivider}>|</Text>}
            {isWideScreen && (
              <View style={styles.inlinePrompt}>
                <Text style={styles.mutedText}>{SIGNUP_DATA.brand.supportPrompt}</Text>
                <TouchableOpacity>
                  <Text style={styles.linkBoldText}>
                    {SIGNUP_DATA.brand.supportAction}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Main Content */}
        <View
          style={[
            styles.mainContent,
            isWideScreen ? styles.mainContentRow : styles.mainContentMobile,
          ]}
        >
          {/* Left Column: Hero, Card Preview & Features */}
          <View
            style={[
              styles.leftSection,
              isWideScreen ? styles.leftSectionWide : styles.leftSectionMobile,
            ]}
          >
            <View style={styles.pillBadge}>
              <Ionicons name="checkmark-circle" size={13} color={AppColors.success} />
              <Text style={styles.pillBadgeText}>{SIGNUP_DATA.hero.pillText}</Text>
            </View>

            <Text
              style={[
                styles.heroTitle,
                !isWideScreen && styles.heroTitleMobile,
              ]}
            >
              {SIGNUP_DATA.hero.title}
            </Text>
            <Text
              style={[
                styles.heroSubtitle,
                !isWideScreen && styles.heroSubtitleMobile,
              ]}
            >
              {SIGNUP_DATA.hero.subtitle}
            </Text>
            <Text
              style={[
                styles.heroDescription,
                !isWideScreen && styles.heroDescriptionMobile,
              ]}
            >
              {SIGNUP_DATA.hero.description}
            </Text>

            <CitywideCreditCard
              brandCode={SIGNUP_DATA.cardPreview.brandCode}
              cardLabel={SIGNUP_DATA.cardPreview.label}
              statusBadge={SIGNUP_DATA.cardPreview.statusBadge}
              cardNumber={`••••  ••••  ••••  ${DEMO_CARD_LAST_FOUR}`}
              cardholderLabel={SIGNUP_DATA.cardPreview.cardholderLabel}
              cardholderName={
                `${form.firstName.trim()} ${form.lastName.trim()}`.trim().toUpperCase()
                || SIGNUP_DATA.cardPreview.cardholderName
              }
              validThruLabel={SIGNUP_DATA.cardPreview.validThruLabel}
              validThruValue={SIGNUP_DATA.cardPreview.validThruValue}
            />

            {/* Feature Boxes */}
            <View style={styles.featureList}>
              {SIGNUP_DATA.features.map((feature) => (
                <View key={feature.id} style={styles.featureCard}>
                  <View style={styles.featureIconBox}>
                    <Ionicons
                      name={
                        feature.icon === 'card'
                          ? 'card-outline'
                          : feature.icon === 'shield'
                          ? 'shield-checkmark-outline'
                          : 'lock-closed-outline'
                      }
                      size={16}
                      color={feature.icon === 'shield' ? AppColors.success : AppColors.accent}
                    />
                  </View>
                  <View style={styles.featureTextGroup}>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                    <Text style={styles.featureDescription}>{feature.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Right Column: Registration Form */}
          <View style={[styles.formCard, isWideScreen && styles.formCardWide]}>
            <View style={styles.formHeaderRow}>
              <Text style={styles.formHeading}>{SIGNUP_DATA.form.heading}</Text>
              <View style={styles.instantBadge}>
                <View style={styles.instantDot} />
                <Text style={styles.instantBadgeText}>
                  {SIGNUP_DATA.form.approvalBadge}
                </Text>
              </View>
            </View>
            <Text style={styles.formSubheading}>{SIGNUP_DATA.form.subheading}</Text>

            {/* First & Last Name Row */}
            <View style={styles.rowInputs}>
              <View style={styles.halfInput}>
                <CustomTextInput
                  label={SIGNUP_DATA.form.firstNameLabel}
                  placeholder={SIGNUP_DATA.form.firstNamePlaceholder}
                  value={form.firstName}
                  onChangeText={(value) => setForm((current) => ({ ...current, firstName: value }))}
                  style={styles.compactInput}
                />
              </View>
              <View style={styles.halfInput}>
                <CustomTextInput
                  label={SIGNUP_DATA.form.lastNameLabel}
                  placeholder={SIGNUP_DATA.form.lastNamePlaceholder}
                  value={form.lastName}
                  onChangeText={(value) => setForm((current) => ({ ...current, lastName: value }))}
                  style={styles.compactInput}
                />
              </View>
            </View>

            {/* Other Names (with Optional tag) */}
            <View style={styles.labelMetaRow}>
              <Text style={styles.customFieldLabel}>{SIGNUP_DATA.form.otherNamesLabel}</Text>
              <Text style={styles.optionalText}>{SIGNUP_DATA.form.otherNamesOptional}</Text>
            </View>
            <CustomTextInput
              label=""
              placeholder={SIGNUP_DATA.form.otherNamesPlaceholder}
              value={form.otherNames}
              onChangeText={(value) => setForm((current) => ({ ...current, otherNames: value }))}
            />

            {/* Email */}
            <CustomTextInput
              label={SIGNUP_DATA.form.emailLabel}
              placeholder={SIGNUP_DATA.form.emailPlaceholder}
              keyboardType="email-address"
              value={form.email}
              onChangeText={(value) => setForm((current) => ({ ...current, email: value }))}
            />

            {/* Phone Number with Country Code Prefix */}
            <Text style={styles.customFieldLabel}>{SIGNUP_DATA.form.phoneLabel}</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryCodeBox}>
                <Text style={styles.countryCodeText}>{SIGNUP_DATA.form.phoneCode}</Text>
                <Ionicons name="chevron-down" size={14} color={AppColors.textMuted} />
              </View>
              <View style={styles.phoneInputFlex}>
                <CustomTextInput
                  label=""
                  placeholder={SIGNUP_DATA.form.phonePlaceholder}
                  keyboardType="number-pad"
                  value={form.phoneNumber}
                  onChangeText={handlePhoneNumberChange}
                />
              </View>
            </View>

            {/* Password + Strength Meter */}
            <View style={styles.labelMetaRow}>
              <Text style={styles.customFieldLabel}>{SIGNUP_DATA.form.passwordLabel}</Text>
              <Text style={styles.optionalText}>{SIGNUP_DATA.form.passwordHint}</Text>
            </View>
            <CustomTextInput
              label=""
              placeholder={SIGNUP_DATA.form.passwordPlaceholder}
              isPassword
              value={password}
              onChangeText={setPassword}
            />
            <View style={styles.strengthBarsRow}>
              {[1, 2, 3, 4, 5].map((segment) => (
                <View
                  key={segment}
                  style={[
                    styles.strengthSegment,
                    segment <= strengthCount && styles.strengthSegmentActive,
                  ]}
                />
              ))}
            </View>

            {/* Confirm Password */}
            <CustomTextInput
              label={SIGNUP_DATA.form.confirmPasswordLabel}
              placeholder={SIGNUP_DATA.form.confirmPasswordPlaceholder}
              isPassword
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            {/* Terms Checkbox */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setForm((current) => ({ ...current, agreedToTerms: !current.agreedToTerms }))}
              activeOpacity={0.8}
            >
              <View
                style={[styles.checkboxBox, form.agreedToTerms && styles.checkboxBoxChecked]}
              >
                {form.agreedToTerms && (
                  <Ionicons name="checkmark" size={12} color={AppColors.text} />
                )}
              </View>
              <Text style={styles.termsText}>
                {SIGNUP_DATA.form.termsPrefix}
                <Text style={styles.termsLink}>{SIGNUP_DATA.form.termsLink}</Text>,{' '}
                <Text style={styles.termsLink}>{SIGNUP_DATA.form.escrowRulesLink}</Text>,
                and{' '}
                <Text style={styles.termsLink}>{SIGNUP_DATA.form.privacyLink}</Text>.
              </Text>
            </TouchableOpacity>

            {/* Submit Button */}
            <CustomButton
              title={SIGNUP_DATA.form.submitButtonText}
              onPress={handleCreateAccount}
            />

            {/* Bottom Note */}
            <View style={styles.noCreditPullRow}>
              <Ionicons
                name="shield-checkmark-outline"
                size={13}
                color={AppColors.success}
              />
              <Text style={styles.noCreditPullText}>
                {SIGNUP_DATA.form.noCreditPullNote}
              </Text>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View style={[styles.footer, isWideScreen && styles.footerRow]}>
          <View style={styles.inlinePrompt}>
            <Text style={styles.footerText}>{SIGNUP_DATA.footer.troublePrompt}</Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>{SIGNUP_DATA.footer.chatAction}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.regulatoryText}>{SIGNUP_DATA.footer.regulatoryText}</Text>

          <View style={styles.inlinePrompt}>
            <TouchableOpacity>
              <Text style={styles.footerText}>{SIGNUP_DATA.footer.privacyText}</Text>
            </TouchableOpacity>
            <Text style={styles.footerSeparator}>|</Text>
            <TouchableOpacity>
              <Text style={styles.footerText}>{SIGNUP_DATA.footer.termsText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Floating Support Chat FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={22}
          color={AppColors.text}
        />
        <View style={styles.fabOnlineDot} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default SignUpScreen;