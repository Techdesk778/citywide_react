import React from "react";
import {
  View,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import { router } from "expo-router";
import { styles } from "@/styles";
import { ArrowRight, Menu, X } from "lucide-react-native";
import MyTextButton from "../../features/onboarding/components/MyTextButton";
import MyButton from "../../features/onboarding/components/MyButton";
import AppText from "@/components/app-text";
import { appBarStyles } from "../../features/onboarding/styles/StaticAppBar.styles";
import { CitywideLogo } from "@/shared/components/CitywideLogo";
import { setStaticAppBarMenuOpen } from "@/core/appSlice";
import { useAppDispatch, useAppSelector } from "@/core/reduxHooks";

export interface StaticAppBarNavigationItem {
  id: string;
  label: string;
  onPress?: () => void;
}

interface StaticAppBarProps {
  title: string;
  logoSubtitle?: string;
  navigationItems?: StaticAppBarNavigationItem[];
  onMenuPress?: () => void;
  onLogoPress?: () => void;
  onLoginPress?: () => void;
  onGetStartedPress?: () => void;
}

const DEFAULT_NAVIGATION_ITEMS: StaticAppBarNavigationItem[] = [
  { id: "credit-card", label: "Credit Card" },
  { id: "escrow", label: "Escrow" },
  { id: "savings", label: "Savings & Yield" },
  { id: "security", label: "Security" },
  { id: "about-us", label: "About Us" },
];

export default function StaticAppBar({
  title,
  logoSubtitle = "Credit & Escrow",
  navigationItems = DEFAULT_NAVIGATION_ITEMS,
  onMenuPress,
  onLogoPress,
  onLoginPress,
  onGetStartedPress,
}: StaticAppBarProps): React.JSX.Element {
  // API INTEGRATION:
  // Public navigation should restore /auth/session before routing into protected
  // screens. Example:
  // const session = await apiRequest('/auth/session');
  // router.replace(session ? '/home' : '/login');
  const { width } = useWindowDimensions();
  const dispatch = useAppDispatch();
  const isMenuOpen = useAppSelector((state) => state.app.staticAppBarMenuOpen);
  const isCompact = width < 900;
  const hasMenuContent =
    navigationItems.length > 0 || Boolean(onLoginPress || onGetStartedPress);
  const goToOnboarding = onLogoPress ?? (() => router.replace("/onboardingRoute"));

  return (
    <View
      style={[
        styles.appBarContainer,
        isCompact &&
          (width < 600 ? appBarStyles.compactNarrow : appBarStyles.compact),
      ]}
    >
      <StatusBar barStyle="light-content" />
      <View style={styles.appBarRow}>
        <CitywideLogo
          title={title}
          subtitle={logoSubtitle}
          variant="navigation"
          onPress={goToOnboarding}
        />

        {isCompact ? (
          hasMenuContent ? (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              accessibilityState={{ expanded: isMenuOpen }}
              onPress={() => {
                dispatch(setStaticAppBarMenuOpen(!isMenuOpen));
                onMenuPress?.();
              }}
              style={styles.menuButton}
            >
              {isMenuOpen ? (
                <X size={24} color="white" />
              ) : (
                <Menu size={24} color="white" />
              )}
            </TouchableOpacity>
          ) : null
        ) : (
          <>
            <View style={styles.creditCardSession}>
              <View style={styles.creditCardsession2}>
                {navigationItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    accessibilityRole="button"
                    onPress={item.onPress}
                  >
                    <AppText font="roboto" style={styles.headerText}>
                      {item.label}
                    </AppText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {(onLoginPress || onGetStartedPress) && (
              <View style={styles.lastHeadrButton}>
                {onLoginPress && (
                  <MyTextButton tittle="Log In" onPress={onLoginPress} />
                )}
                {onGetStartedPress && (
                  <MyButton
                    color="white"
                    icon={<ArrowRight size={18} color="white" />}
                    onPress={onGetStartedPress}
                    title="Get Started"
                  />
                )}
              </View>
            )}
          </>
        )}
      </View>

      {isCompact && isMenuOpen && (
        <View style={styles.mobileMenu}>
          {navigationItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              accessibilityRole="button"
              onPress={() => {
                item.onPress?.();
                dispatch(setStaticAppBarMenuOpen(false));
              }}
              style={styles.mobileMenuItem}
            >
              <AppText font="roboto" style={styles.headerText}>
                {item.label}
              </AppText>
            </TouchableOpacity>
          ))}
          {(onLoginPress || onGetStartedPress) && (
            <View style={styles.mobileMenuActions}>
              {onLoginPress && (
                <MyTextButton tittle="Log In" onPress={onLoginPress} />
              )}
              {onGetStartedPress && (
                <MyButton
                  color="white"
                  icon={<ArrowRight size={18} color="white" />}
                  onPress={onGetStartedPress}
                  title="Get Started"
                />
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );
}
