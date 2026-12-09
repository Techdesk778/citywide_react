import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { View, useWindowDimensions } from "react-native";
import { styles } from "@/styles";
import { ArrowUp, ShieldCheck } from "lucide-react-native";
import HeroSession from "./HeroSession";
import AppText from "@/components/app-text";
import { welcomeStyles } from "../styles/WelcomeScreen.styles";
import { CitywideCreditCard } from "@/features/creditCard/components/CitywideCreditCard";

interface WelcomeScreenProps {
  welcomeTittle?: string;
  welcomeMessage?: string;
  onCreateAccount?: () => void;
  onExploreFeatures?: () => void;
}

export default function WelcomeScreen({
  welcomeTittle,
  welcomeMessage,
  onCreateAccount,
  onExploreFeatures,
}: WelcomeScreenProps): React.JSX.Element {
  const { width } = useWindowDimensions();
  const isCompact = width < 900;

  return (
    <LinearGradient
      colors={["#0a0c10", "#17223b"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.introContainer,
        isCompact ? welcomeStyles.introCompact : welcomeStyles.introWide,
      ]}
    >
      <View style={styles.introBox}>
        <View style={styles.greendot} />
        <AppText
          font="mono"
          style={[styles.instantText, width < 360 && welcomeStyles.instantTextTiny]}
        >
          INSTANT TIER-2 VERIFICATION
        </AppText>
      </View>

      <View
        style={[
          styles.smartFintech,
          isCompact
            ? welcomeStyles.smartFintechCompact
            : welcomeStyles.smartFintechWide,
        ]}
      >
        <View style={styles.welcomeMessage}>
          <HeroSession
            onCreateAccount={onCreateAccount}
            onExploreFeatures={onExploreFeatures}
          />
        </View>

        <View
          style={[
            styles.fintechCard,
            !isCompact && welcomeStyles.fintechCardWide,
            isCompact && welcomeStyles.fintechCardCompact,
            width < 420 && welcomeStyles.fintechCardTiny,
          ]}
        >
          {/* top header of card */}

          <View
            style={[
              styles.header,
              width < 420 && welcomeStyles.headerTiny,
            ]}
          >
            <View style={styles.windowControls}>
              <View               style={[styles.dot, welcomeStyles.windowDotRed]} />
              <View               style={[styles.dot, welcomeStyles.windowDotYellow]} />
              <View               style={[styles.dot, welcomeStyles.windowDotGreen]} />
            </View>
            <AppText
              style={[styles.urlText, width < 420 && welcomeStyles.urlTextTiny]}
            >
              citywide.pay
            </AppText>
            <View
              style={[
                styles.livePreviewBadge,
                width < 420 && welcomeStyles.livePreviewBadgeTiny,
              ]}
            >
              <AppText font="mono" style={styles.livePreviewText}>
                LIVE PREVIEW
              </AppText>
            </View>
          </View>

          <CitywideCreditCard brandCode="CW" />

          {/* Escrow Vault */}

          <View style={styles.sectionCard}>
            <View style={styles.sectionRow}>
              <View style={styles.leftInfoGroup}>
                <View style={styles.shieldIconBox}>
                  <ShieldCheck size={20} color="#38BDF8" />
                </View>
              </View>
              <View style={styles.titleWithDot}>
                <View>
                  <AppText style={styles.sectionTitle}>
                    Smart Escrow Vault
                  </AppText>

                  <AppText style={styles.sectionSubText}>
                    ₦850,000 Locked <AppText style={styles.bullet}>.</AppText>{" "}
                    Goods Dispatched
                  </AppText>
                </View>
              </View>

              <View style={styles.inspectBadge}>
                <AppText style={styles.inspectionText}>48h Inspection</AppText>
              </View>
            </View>
          </View>

          {/* Automated Treasury Yeild */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionRow}>
              <View style={styles.leftInfoGroup}>
                <View style={styles.trendIconBox}>
                  <ArrowUp
                    size={20}
                    color="#10B981"
                    style={styles.trendArrow}
                  />
                </View>
              </View>
              <View>
                <AppText style={styles.sectionTitle}>
                  Automated Treasury
                </AppText>
                <AppText style={styles.yeildSubText}>
                  12.4% APY<AppText style={styles.bullet}>.</AppText> Daily
                  Sweeps
                </AppText>
              </View>
              <View style={styles.rightAmountGroup}>
                <AppText style={styles.positiveAmount}>+₦4,120.50</AppText>
                <AppText style={styles.payoutLabel}>Todays Payout</AppText>
              </View>
            </View>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
