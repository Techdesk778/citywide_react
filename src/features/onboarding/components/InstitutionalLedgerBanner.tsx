import React from "react";
import {
  View,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import {
  Apple,
  CircleCheck,
  Globe,
  Play,
  Smartphone,
  Star,
} from "lucide-react-native";
import { LinearGradient } from "expo-linear-gradient";
import AppText from "@/components/app-text";
import { styles } from "../styles/InstitutionalLedgerBanner.styles";

export interface InstitutionalLedgerBannerProps {
  onPressAppleStore?: () => void;
  onPressGooglePlay?: () => void;
}

const FEATURES = [
  "Instant FaceID & PIN login",
  "Push alerts for escrow release",
  "One-tap virtual card freeze",
];

export const InstitutionalLedgerBanner = ({
  onPressAppleStore,
  onPressGooglePlay,
}: InstitutionalLedgerBannerProps): React.JSX.Element => {
  const { width } = useWindowDimensions();
  const isWide = width >= 1024;
  const isCompact = width < 600;

  return (
    <View
      style={[
        styles.cardContainer,
        width < 600 ? styles.cardContainerCompact : styles.cardContainerWide,
      ]}
    >
      {/* Subtle Top-Right Blue Ambient Glow */}
      <LinearGradient
        colors={["rgba(55, 59, 68, 0.28)", "rgba(36, 64, 103, 0)"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0.4, y: 0.8 }}
        style={styles.gradientFill}
      />

      <View style={[styles.contentWrapper, isWide && styles.contentWrapperRow]}>
        {/* LEFT COLUMN */}
        <View
          style={[
            styles.leftSection,
            isWide && styles.leftSectionWide,
            isCompact && styles.leftSectionCompact,
          ]}
        >
          {/* Top Ecosystem Pill */}
          <View style={[styles.badge, isCompact && styles.badgeCompact]}>
            <Smartphone size={12} color="#60A5FA" />
            <AppText font="mono" style={styles.badgeText}>
              IOS & ANDROID ECOSYSTEM
            </AppText>
          </View>

          {/* Main Headline */}
          <AppText style={[styles.headline, isCompact && styles.headlineCompact]}>
            Your Complete Institutional Ledger in Your Pocket.
          </AppText>

          {/* Subheadline */}
          <AppText style={[styles.subheadline, isCompact && styles.subheadlineCompact]}>
            Approve escrow disbursements on the go, freeze cards with biometric
            tap, and track daily compounding interest wherever you are in the
            world.
          </AppText>

          {/* Store Download Buttons */}
          <View
            style={[
              styles.storeButtonsRow,
              isCompact && styles.storeButtonsRowCompact,
            ]}
          >
            <TouchableOpacity
              style={[styles.storeButton, isCompact && styles.storeButtonCompact]}
              activeOpacity={0.8}
              onPress={onPressAppleStore}
            >
              <Apple size={22} color="#FFFFFF" />
              <View style={styles.storeButtonTextGroup}>
                <AppText style={styles.storeLabelSmall}>DOWNLOAD ON THE</AppText>
                <AppText style={styles.storeLabelLarge}>Apple App Store</AppText>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.storeButton, isCompact && styles.storeButtonCompact]}
              activeOpacity={0.8}
              onPress={onPressGooglePlay}
            >
              <Play size={20} color="#FFFFFF" />
              <View style={styles.storeButtonTextGroup}>
                <AppText style={styles.storeLabelSmall}>GET IT ON</AppText>
                <AppText style={styles.storeLabelLarge}>Google Play Store</AppText>
              </View>
            </TouchableOpacity>
          </View>

          {/* Star Rating Footer */}
          <View style={[styles.ratingRow, isCompact && styles.ratingRowCompact]}>
            <View style={styles.starsGroup}>
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  size={13}
                  color="#F59E0B"
                  style={styles.starIcon}
                />
              ))}
            </View>
            <AppText style={[styles.ratingText, isCompact && styles.ratingTextCompact]}>
              4.9 / 5.0 rating verified by 25,000+ Nigerian merchants and
              cardholders.
            </AppText>
          </View>
        </View>

        {/* RIGHT / CENTER-RIGHT SECTION: QR Card + Feature List */}
        <View
          style={[
            styles.rightSection,
            !isWide && styles.rightSectionCompact,
            isCompact && styles.rightSectionMobile,
            isWide && styles.rightSectionWide,
          ]}
        >
          {/* QR Code Card */}
          <View style={styles.qrCard}>
            <View style={styles.qrBox}>
              {/* Replace this inner placeholder with react-native-qrcode-svg */}
              <View style={styles.qrMockPattern}>
                <View style={styles.qrFinderTopLeft} />
                <View style={styles.qrFinderTopRight} />
                <View style={styles.qrFinderBottomLeft} />
                <View style={styles.qrCenterDashes}>
                  <View style={styles.qrDash} />
                  <View style={styles.qrDash} />
                  <View style={styles.qrDash} />
                </View>
                {/* Blue Globe Badge */}
                <View style={styles.qrGlobeBadge}>
                  <Globe size={12} color="#FFFFFF" />
                </View>
              </View>
            </View>

            <AppText style={styles.qrTitle}>Scan to Install</AppText>
            <AppText style={styles.qrSubtitle}>Direct iOS & Android</AppText>
            <AppText style={styles.qrSubtitle}>Link</AppText>
          </View>

          {/* Feature Checklist */}
          <View
            style={[
              styles.featuresList,
              !isWide && styles.featuresListCompact,
              isCompact && styles.featuresListMobile,
            ]}
          >
            {FEATURES.map((item, index) => (
              <View
                key={index}
                style={[styles.featureItem, isCompact && styles.featureItemMobile]}
              >
                <CircleCheck
                  size={14}
                  color="#34D399"
                  style={styles.featureIcon}
                />
                <AppText
                  style={[styles.featureText, isCompact && styles.featureTextMobile]}
                >
                  {item}
                </AppText>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

export default InstitutionalLedgerBanner;
