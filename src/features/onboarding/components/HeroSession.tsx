import React from "react";
import { styles } from "@/styles";
import { View, TouchableOpacity, useWindowDimensions } from "react-native";
import AppText from "@/components/app-text";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronDown, Zap } from "lucide-react-native";
import FooterSection from "./FooterSection";
import { heroStyles } from "../styles/HeroSession.styles";

interface HeroSessionProps {
  onCreateAccount?: () => void;
  onExploreFeatures?: () => void;
}

export default function HeroSession({
  onCreateAccount,
  onExploreFeatures,
}: HeroSessionProps): React.JSX.Element {
  const { width } = useWindowDimensions();
  const isCompact = width < 600;
  const titleVariant =
    width < 360
      ? heroStyles.titleTiny
      : width < 420
        ? heroStyles.titleSmall
        : width < 700
          ? heroStyles.titleMedium
          : heroStyles.titleWide;
  const titleStyle = [styles.heroTitle, titleVariant];

  return (
    <View style={[styles.headerSection, isCompact && heroStyles.compactHeader]}>
      <AppText style={[titleStyle, isCompact && heroStyles.compactTitle]}>
        The Smart Fintech for
      </AppText>
      <View
        style={[styles.gradientRow, isCompact && heroStyles.compactGradientRow]}
      >
        <LinearGradient
          colors={["#818CF8", "#3B82F6", "#38BDF8"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[
            styles.gradientFill,
            isCompact && heroStyles.compactGradientFill,
          ]}
        >
          <AppText
            style={[
              titleStyle,
              styles.invisibleText,
              isCompact && heroStyles.compactTitle,
            ]}
          >
            Instant Credit &amp;
          </AppText>
        </LinearGradient>
      </View>
      <View>
        <AppText style={[titleStyle, isCompact && heroStyles.compactTitle]}>
          Protected Commerce
        </AppText>
      </View>

      <View>
        <AppText
          style={[styles.subtitle, width < 600 && heroStyles.compactSubtitle]}
        >
          Citywide empowers ambitious indiduals and businesses across Nigeria
          with istant-approval credit cards
        </AppText>
        <AppText
          style={[styles.subtitle, width < 600 && heroStyles.compactSubtitle]}
        >
          {" "}
          at guaranteed 10% lowest payback rates, multi-signature trade escrow,
          and high-yeild automated savings.
        </AppText>
      </View>

      {/* the Two buttons */}

      <View style={[styles.ctaRow, isCompact && heroStyles.compactCtaRow]}>
        {/*the primary blue button*/}
        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          style={[
            styles.primaryButton,
            isCompact && heroStyles.compactCtaButton,
          ]}
          onPress={onCreateAccount}
        >
          <AppText
            style={[
              styles.primaryButtonText,
              isCompact && heroStyles.compactCtaButtonText,
            ]}
          >
            Create Account
          </AppText>
          <Zap size={14} color="#FFFFFF" style={styles.btnIcon} />
        </TouchableOpacity>

        {/*secondary dark button*/}
        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          style={[
            styles.secondaryButton,
            isCompact && heroStyles.compactCtaButton,
          ]}
          onPress={onExploreFeatures}
        >
          <AppText
            style={[
              styles.secondaryButtonText,
              isCompact && heroStyles.compactCtaButtonText,
            ]}
          >
            Explore Features
          </AppText>
          <ChevronDown size={14} color="#D1D5DB" style={styles.btnIcon} />
        </TouchableOpacity>
      </View>
      <View style={styles.divider} />
      <FooterSection />
    </View>
  );
}
