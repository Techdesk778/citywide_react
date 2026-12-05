import React from 'react';
import {
  Linking,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { styles } from '../styles/FinalFooter.styles';

export interface FooterLinkItem {
  label: string;
  href?: string;
  isMonospace?: boolean;
  onPress?: () => void;
}

export interface FooterColumn {
  title: string;
  items: FooterLinkItem[];
}

export interface CitywideFooterProps {
  onPressLink?: (item: FooterLinkItem) => void;
  onPressSocial?: (platform: 'x' | 'linkedin' | 'instagram') => void;
  onPressSupportChat?: () => void;
}

const PRODUCTS_COLUMN: FooterColumn = {
  title: 'PRODUCTS',
  items: [
    { label: 'Platinum Credit Card', href: 'https://citywide.pay/products/credit-card' },
    { label: 'Merchant Escrow Vault', href: 'https://citywide.pay/products/escrow-vault' },
    { label: 'Automated Treasury (APY)', href: 'https://citywide.pay/products/treasury' },
    { label: 'Mobile App (iOS & Android)', href: 'https://citywide.pay/app' },
    { label: 'Developer Escrow API', href: 'https://citywide.pay/docs/escrow-api' },
  ],
};

const COMPANY_COLUMN: FooterColumn = {
  title: 'COMPANY & TRUST',
  items: [
    { label: 'About Citywide', href: 'https://citywide.pay/about' },
    { label: 'Security & Regulatory', href: 'https://citywide.pay/security' },
    { label: 'Careers (Hiring)', href: 'https://citywide.pay/careers' },
    { label: 'Press & Media Kit', href: 'https://citywide.pay/press' },
    { label: 'Terms of Service', href: 'https://citywide.pay/terms' },
    { label: 'Privacy Policy', href: 'https://citywide.pay/privacy' },
  ],
};

const SUPPORT_COLUMN: FooterColumn = {
  title: 'SUPPORT & CONTACT',
  items: [
    { label: 'Help Center / FAQ', href: 'https://citywide.pay/help' },
    { label: 'Dispute Resolution', href: 'https://citywide.pay/disputes' },
    { label: 'Arbitration Desk', href: 'https://citywide.pay/arbitration' },
    { label: 'support@citywide.pay', href: 'mailto:support@citywide.pay' },
    { label: '24/7 Concierge Hotline', isMonospace: true },
  ],
};

const COLUMNS: FooterColumn[] = [PRODUCTS_COLUMN, COMPANY_COLUMN, SUPPORT_COLUMN];

export const CitywideFooter = ({
  onPressLink,
  onPressSocial,
  onPressSupportChat,
}: CitywideFooterProps): React.JSX.Element => {
  const { width } = useWindowDimensions();
  const isWide = width >= 840;
  const isCompact = width < 600;

  const handleLinkPress = (item: FooterLinkItem): void => {
    if (onPressLink) {
      onPressLink(item);
      return;
    }
    if (item.onPress) {
      item.onPress();
      return;
    }
    if (item.href) {
      void Linking.openURL(item.href);
    }
  };

  const handleSocialPress = (platform: 'x' | 'linkedin' | 'instagram'): void => {
    if (onPressSocial) {
      onPressSocial(platform);
      return;
    }
    const urls: Record<'x' | 'linkedin' | 'instagram', string> = {
      x: 'https://x.com/citywidepay',
      linkedin: 'https://www.linkedin.com/company/citywidepay',
      instagram: 'https://www.instagram.com/citywidepay',
    };
    void Linking.openURL(urls[platform]);
  };

  return (
    <View style={[styles.container, isCompact && styles.containerCompact]}>
      <View
        style={[
          styles.topSection,
          isWide ? styles.topSectionWide : styles.topSectionStack,
          isCompact && styles.topSectionCompact,
        ]}
      >
        {/* Brand & Socials */}
        <View
          style={[
            styles.brandBlock,
            isWide && styles.brandBlockWide,
            isCompact && styles.brandBlockCompact,
          ]}
        >
          <View style={styles.brandRow}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoGlyph}>🌐</Text>
            </View>
            <Text style={styles.brandName}>Citywide</Text>
          </View>

          <Text
            style={[
              styles.brandDescription,
              isCompact && styles.brandDescriptionCompact,
            ]}
          >
            Citywide Financial Technologies Ltd provides institutional-grade credit lines, smart
            multi-signature trade escrow, and sovereign treasury yields designed for Africa&apos;s
            economic powerhouses.
          </Text>

          <View style={styles.socialRow}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Citywide on X"
              onPress={() => handleSocialPress('x')}
              style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
            >
              <Text style={styles.socialGlyph}>𝕏</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Citywide on LinkedIn"
              onPress={() => handleSocialPress('linkedin')}
              style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
            >
              <Text style={styles.socialGlyphBold}>in</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Citywide on Instagram"
              onPress={() => handleSocialPress('instagram')}
              style={({ pressed }) => [styles.socialButton, pressed && styles.pressed]}
            >
              <Text style={styles.socialGlyph}>◎</Text>
            </Pressable>
          </View>
        </View>

        {/* Link Columns */}
        <View
          style={[
            styles.columnsContainer,
            isWide && styles.columnsContainerWide,
            isCompact && styles.columnsContainerCompact,
          ]}
        >
          {COLUMNS.map((column) => (
            <View
              key={column.title}
              style={[
                styles.column,
                isWide && styles.columnWide,
                isCompact && styles.columnCompact,
              ]}
            >
              <Text style={styles.columnTitle}>{column.title}</Text>
              {column.items.map((item) => {
                const isInteractive = Boolean(item.href || item.onPress || onPressLink);
                return (
                  <Pressable
                    key={item.label}
                    disabled={!isInteractive}
                    onPress={() => handleLinkPress(item)}
                    style={({ pressed }) => [
                      styles.linkHitbox,
                      isCompact && styles.linkHitboxCompact,
                      pressed && isInteractive && styles.pressed,
                    ]}
                  >
                    <Text
                      style={[
                        styles.linkText,
                        item.isMonospace && styles.monospaceText,
                        isCompact && styles.linkTextCompact,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.divider} />

      {/* Regulatory Disclaimer */}
      <Text style={[styles.disclaimer, isCompact && styles.disclaimerCompact]}>
        Disclaimer: Citywide is a financial technology company and not a depository commercial bank.
        Banking services, credit underwriting, and debit/credit card issuance are provided in
        partnership with licensed CBN-regulated partner banks and NDIC-insured financial
        institutions. All loan offerings are subject to identity verification and credit review.
      </Text>

      {/* Bottom Meta Row */}
      <View
        style={[
          styles.bottomBar,
          isWide ? styles.bottomBarRow : styles.bottomBarStack,
          isCompact && styles.bottomBarCompact,
        ]}
      >
        <Text style={styles.bottomMonoText}>
          © 2025 Citywide Financial Technologies Limited. All rights reserved.
        </Text>

        <View
          style={[
            styles.statusRow,
            isCompact && styles.statusRowCompact,
          ]}
        >
          <View style={styles.statusDot} />
          <Text style={styles.bottomMonoText}>Core Systems Nominal</Text>
          <Text style={styles.bottomMonoMuted}>Lagos · Abuja · London</Text>
        </View>
      </View>

      {/* Floating Support Bubble */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open support chat"
        onPress={onPressSupportChat}
        style={({ pressed }) => [styles.chatFab, pressed && styles.chatFabPressed]}
      >
        <Text style={styles.chatFabIcon}>💬</Text>
      </Pressable>
    </View>
  );
};

export default CitywideFooter;