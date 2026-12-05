import React from "react";
import { TouchableOpacity, View, useWindowDimensions } from "react-native";
import { ChevronDown, Zap } from "lucide-react-native";
import classes from "./hero-session.module.css";
import FooterSection from "./FooterSection";
import { styles } from "@/styles";
import AppText from "@/components/app-text";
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
      <AppText style={[titleStyle, isCompact && heroStyles.compactTitle]}>
        <span className={classes.gradientText}>Instant Credit &amp;</span>
      </AppText>
      <AppText style={[titleStyle, isCompact && heroStyles.compactTitle]}>
        Protected Commerce
      </AppText>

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

      <View style={[styles.ctaRow, isCompact && heroStyles.compactCtaRow]}>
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
