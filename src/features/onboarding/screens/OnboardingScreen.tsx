import React, { useRef } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { styles } from "@/styles";
import AppText from "@/components/app-text";
import { SafeAreaView } from "react-native-safe-area-context";
import StaticAppBar from "../../../shared/components/StaticAppBar";
import WelcomeScreen from "../components/WelcomeScreen";
import CardItems from "../components/CardItems";
import { InstitutionalLedgerBanner } from "../components/InstitutionalLedgerBanner";
import BankGradeSession from "../components/BankGradeSession";
import ComplianceCardsSection from "../components/ComplianceCardSection";
import { CitywideFooter } from "../components/FinalFooter";
import { screenStyles } from "../styles/OnboardingScreen.styles";
import { CreditLineCta } from "../components/CreditLineCta";

export default function OnboardingScreen(): React.JSX.Element {
  // API INTEGRATION:
  // Public marketing state can stay static, but authenticated entry points should
  // call GET /auth/session before routing.
  // Example:
  // const session = await getCurrentSession();
  // router.replace(session ? '/home' : '/login');
  const { width } = useWindowDimensions();
  const router = useRouter();
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView> | null>(
    null,
  );
  const financialEnginesY = useRef(0);
  const isCompact = width < 600;
  const goToSignUp = (): void => router.push("/signup");
  const goToLogin = (): void => router.push("/login");
  const goToFinancialEngines = (): void => {
    scrollViewRef.current?.scrollTo({
      y: financialEnginesY.current,
      animated: true,
    });
  };

  return (
    <SafeAreaView style={styles.background}>
      <StaticAppBar
        title="Citywide"
        onLoginPress={goToLogin}
        onGetStartedPress={goToSignUp}
      />
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={[
          styles.backgroundscroll,
          isCompact
            ? screenStyles.scrollContentCompact
            : screenStyles.scrollContentWide,
        ]}
        showsHorizontalScrollIndicator={false}
      >
        <WelcomeScreen
          onCreateAccount={goToSignUp}
          onExploreFeatures={goToFinancialEngines}
        />

        <View style={styles.instiArea}>
          <View style={styles.institutional}>
            <AppText font="mono" style={styles.instiText}>
              INSTITUTIONAL SUITE
            </AppText>
          </View>
        </View>

        <View
          style={screenStyles.contentSection}
          onLayout={(event) => {
            financialEnginesY.current = event.nativeEvent.layout.y;
          }}
        >
          <AppText
            style={[
              styles.finEngine,
              isCompact && screenStyles.finEngineCompact,
            ]}
          >
            Three Financial Engines. One United Platform
          </AppText>
          <AppText
            style={[styles.engText, isCompact && screenStyles.copyCompact]}
          >
            Engineering to replace cumbersome credit processes and provide easy
            access to credit.
          </AppText>
          <AppText
            style={[styles.engText2, isCompact && screenStyles.copyCompact]}
          >
            Verifiable Escrow Contracts and Sovereign-Backed Yield
          </AppText>
        </View>

        <View style={styles.guaranteeSession}>
          <CardItems
            title="GuaranTee Lowest Payback Credit Cards"
            icon="credit-card"
            color="rgba(18, 24, 27, 1)"
            iconTextColor="rgb(93, 189, 236)"
            contentText={
              "Break free from predatory micro-lenders.\nAccess instant physical cards with pre-approved limits up to ₦2,500,000.00 and zero collateral requirements."
            }
            badgeText="10% LOWEST GUARANTEE"
            actionText="Apply for Platinum Card"
            actionIcon="arrow-right"
            bulletPoints={[
              "Instant digital issuance linked to Apple Pay wallet",
              "Fixed 10% lowest payback terms across 30, 60, 90 days",
              "Zero hidden penalty fees with automated balance clearance",
            ]}
          />
          <CardItems
            title="Domestic & Cross-Border Escrow"
            icon="shield-alt"
            contentText={
              "Eliminate transaction fraud.\nA secure, multi-signature contract vault holds funds until physical delivery and buyer sign-off are verified."
            }
            color="rgba(26, 54, 59, 1)"
            iconContainerColor="rgba(26,54, 59, 1)"
            iconColor="rgba(32,185,206,1)"
            iconTextColor="rgba(32,185,206,1)"
            bulletIconColor="rgba(32,185,206,1)"
            actionIconColor="rgba(32,185,206,1)"
            actionTextColor="rgba(32,185,206,1)"
            badgeText="10% LOWEST GUARANTEE"
            actionText="Start Escrow contract"
            actionIcon="arrow-right"
            bulletPoints={[
              "MilleStone-based payouts for goods, real estate, and freelance contracts",
              "Automated 48-hours inspection window with dispute mediation",
              "USD & NGN multi-currency vaults with real-time FX locks",
            ]}
          />

          <CardItems
            title="High-Yeild Savings & Automated Treasury"
            icon="piggy-bank"
            contentText={
              "Put idle capital to work.\nEarn daily compounded returns backed by institutional treasury bills and government-backed sovereign bonds with zero lock-in penalties."
            }
            color="rgba(21, 56, 45, 1)"
            iconContainerColor="rgba(21, 56, 45, 1)"
            iconColor="rgba(52, 211, 137, 1)"
            iconTextColor="rgba(52, 211, 137, 1)"
            bulletIconColor="rgba(52, 211, 137, 1)"
            actionTextColor="rgba(52, 211, 137, 1)"
            actionIconColor="rgba(52, 211, 137, 1)"
            badgeText="10% LOWEST GUARANTEE"
            actionText="Open High-Yield Vault"
            actionIcon="arrow-right"
            bulletPoints={[
              "Daily interest payouts credited directly at midnight UTC",
              "Automated recurring sweeps from external commercail banks",
              "instant 24/7 liquidity access without early withdrawal forfeits",
            ]}
          />
        </View>

        <InstitutionalLedgerBanner />
        <BankGradeSession />
        <ComplianceCardsSection />
        <View
          style={
            isCompact ? screenStyles.ctaBleedCompact : screenStyles.ctaBleedWide
          }
        >
          <CreditLineCta onCreateAccount={goToSignUp} onLogin={goToLogin} />
        </View>
        <View
          style={
            isCompact
              ? screenStyles.footerBleedCompact
              : screenStyles.footerBleedWide
          }
        >
          <CitywideFooter />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
