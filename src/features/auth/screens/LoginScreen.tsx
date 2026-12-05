import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons"; // Or 'react-native-vector-icons/Ionicons'
import { router } from "expo-router";
import { LOGIN_DATA } from "../data/loginData";
import { SIGNUP_DATA } from "../data/signUpData";
import { CustomTextInput } from "@/shared/components/CustomTextInput";
import { CustomButton } from "@/shared/components/CustomButton";
import { styles } from "../styles/LoginScreen.styles";
import { AppColors } from "@/shared/theme/Colors";
import StaticAppBar from "@/shared/components/StaticAppBar";
import { useAppDispatch } from '@/core/reduxHooks';
import { setMockUser } from '../redux/authSlice';
import { MOCK_USER } from '../data/mockUser';
import { getMockLoginValidationError } from '../data/authValidation';

export const LoginScreen = (): React.JSX.Element => {
  const dispatch = useAppDispatch();
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 900;
  const [form, setForm] = useState({
    method: 'email' as 'email' | 'phone',
    email: '',
    phoneNumber: '',
  });
  const [password, setPassword] = useState('');

  const handlePhoneNumberChange = (value: string): void => {
    setForm((current) => ({ ...current, phoneNumber: value.replace(/\D/g, "").slice(0, 10) }));
  };

  const handleSignIn = (): void => {
    // API INTEGRATION: replace getMockLoginValidationError and setMockUser.
    // Example:
    // const session = await apiClient.post('/auth/login', {
    //   identifier: form.method === 'email' ? form.email : form.phoneNumber,
    //   password,
    // });
    // await secureSessionStore.save(session);
    // dispatch(setAuthenticatedUser(session.user));
    // Clear password before leaving this screen.
    // Screen handoff example:
    // router.replace({
    //   pathname: '/home',
    //   params: { sessionVersion: session.refreshVersion },
    // });
    const validationError = getMockLoginValidationError(
      form.method,
      form.email,
      form.phoneNumber,
      password,
    );
    if (validationError) {
      Alert.alert('Check your sign-in details', validationError);
      return;
    }

    dispatch(setMockUser(MOCK_USER));
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StaticAppBar
        title={LOGIN_DATA.brand.name}
        navigationItems={[]}
        onGetStartedPress={() => router.push("/signup")}
      />
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Content Grid */}
        <View
          style={[
            styles.mainContent,
            isWideScreen ? styles.mainContentRow : styles.mainContentMobile,
          ]}
        >
          {/* Left Column: Hero & Escrow Info */}
          <View
            style={[
              styles.leftSection,
              isWideScreen ? styles.leftSectionWide : styles.leftSectionMobile,
            ]}
          >
            <Text
              style={[
                styles.heroTitle,
                !isWideScreen && styles.heroTitleMobile,
              ]}
            >
              {LOGIN_DATA.hero.title}
            </Text>
            <Text
              style={[
                styles.heroSubtitle,
                !isWideScreen && styles.heroSubtitleMobile,
              ]}
            >
              {LOGIN_DATA.hero.subtitle}
            </Text>

            <View
              style={[
                styles.newUserRow,
                !isWideScreen && styles.newUserRowMobile,
              ]}
            >
              <Text style={styles.mutedText}>
                {LOGIN_DATA.hero.newUserPrompt}
              </Text>
              <TouchableOpacity onPress={() => router.push("/signup")}>
                <Text style={styles.linkText}>
                  {LOGIN_DATA.hero.createAccountText}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.divider} />

            {/* Escrow Card */}
            <View style={styles.escrowCard}>
              <View style={styles.escrowHeader}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={18}
                  color={AppColors.success}
                />
                <Text style={styles.escrowTitle}>
                  {LOGIN_DATA.escrowCard.title}
                </Text>
              </View>
              <Text style={styles.escrowDescription}>
                {LOGIN_DATA.escrowCard.description}
              </Text>
              <View style={styles.badgesRow}>
                {LOGIN_DATA.escrowCard.badges.map((badge) => (
                  <View key={badge.id} style={styles.badgeItem}>
                    <View
                      style={[
                        styles.badgeDot,
                        { backgroundColor: badge.dotColor },
                      ]}
                    />
                    <Text style={styles.badgeText}>{badge.label}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Feature Highlights */}
            <View style={styles.highlightsContainer}>
              {LOGIN_DATA.highlights.map((item) => (
                <View key={item.id} style={styles.highlightRow}>
                  <Ionicons
                    name={
                      item.icon === "card"
                        ? "card-outline"
                        : "lock-closed-outline"
                    }
                    size={16}
                    color={AppColors.accent}
                    style={styles.highlightIcon}
                  />
                  <Text style={styles.highlightText}>
                    {item.boldText ? (
                      <Text style={styles.highlightBold}>{item.boldText}</Text>
                    ) : null}
                    {item.regularText}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Right Column: Login Form Card */}
          <View style={[styles.formCard, isWideScreen && styles.formCardWide]}>
            <View style={styles.loginMethodToggle}>
              <TouchableOpacity
                accessibilityRole="tab"
                accessibilityState={{ selected: form.method === "email" }}
                onPress={() => setForm((current) => ({ ...current, method: "email" }))}
                style={[
                  styles.loginMethodButton,
                  form.method === "email" && styles.loginMethodButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.loginMethodLabel,
                    form.method === "email" && styles.loginMethodLabelActive,
                  ]}
                >
                  {LOGIN_DATA.form.emailTabLabel}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="tab"
                accessibilityState={{ selected: form.method === "phone" }}
                onPress={() => setForm((current) => ({ ...current, method: "phone" }))}
                style={[
                  styles.loginMethodButton,
                  form.method === "phone" && styles.loginMethodButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.loginMethodLabel,
                    form.method === "phone" && styles.loginMethodLabelActive,
                  ]}
                >
                  {LOGIN_DATA.form.phoneTabLabel}
                </Text>
              </TouchableOpacity>
            </View>
            {form.method === "email" ? (
              <CustomTextInput
                label={LOGIN_DATA.form.emailLabel}
                placeholder={LOGIN_DATA.form.emailPlaceholder}
                keyboardType="email-address"
                value={form.email}
                onChangeText={(value) => setForm((current) => ({ ...current, email: value }))}
              />
            ) : (
              <>
                <Text style={styles.phoneFieldLabel}>
                  {LOGIN_DATA.form.phoneLabel}
                </Text>
                <View style={styles.phoneRow}>
                  <View style={styles.countryCodeBox}>
                    <Text style={styles.countryCodeText}>
                      {SIGNUP_DATA.form.phoneCode}
                    </Text>
                    <Ionicons
                      name="chevron-down"
                      size={14}
                      color={AppColors.textMuted}
                    />
                  </View>
                  <View style={styles.phoneInputFlex}>
                    <CustomTextInput
                      label=""
                      placeholder={LOGIN_DATA.form.phonePlaceholder}
                      keyboardType="number-pad"
                      value={form.phoneNumber}
                      onChangeText={handlePhoneNumberChange}
                    />
                  </View>
                </View>
              </>
            )}

            <CustomTextInput
              label={LOGIN_DATA.form.passwordLabel}
              placeholder={LOGIN_DATA.form.passwordPlaceholder}
              isPassword
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.forgotPasswordBtn}>
              <Text style={styles.linkText}>
                {LOGIN_DATA.form.forgotPasswordText}
              </Text>
            </TouchableOpacity>

            <CustomButton
              title={LOGIN_DATA.form.submitButtonText}
              onPress={handleSignIn}
            />
          </View>
        </View>

        {/* Bottom Footer */}
        <View style={[styles.footer, isWideScreen && styles.footerRow]}>
          <View style={styles.footerLeft}>
            <Text style={styles.footerText}>
              {LOGIN_DATA.footer.troublePrompt}
            </Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>
                {LOGIN_DATA.footer.chatAction}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.regulatoryText}>
            {LOGIN_DATA.footer.regulatoryText}
          </Text>

          <View style={styles.footerRight}>
            <TouchableOpacity>
              <Text style={styles.footerText}>
                {LOGIN_DATA.footer.privacyText}
              </Text>
            </TouchableOpacity>
            <Text style={styles.footerSeparator}>|</Text>
            <TouchableOpacity>
              <Text style={styles.footerText}>
                {LOGIN_DATA.footer.termsText}
              </Text>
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

export default LoginScreen;
