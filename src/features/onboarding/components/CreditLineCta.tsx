import React from 'react';
import {
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { styles } from '../styles/CreditLineCta.styles';

export interface CreditLineCtaProps {
  onCreateAccount?: () => void;
  onLogin?: () => void;
}

export const CreditLineCta = ({
  onCreateAccount,
  onLogin,
}: CreditLineCtaProps): React.JSX.Element => {
  const { width } = useWindowDimensions();
  const isCompact = width < 520;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={[styles.heading, isCompact && styles.headingCompact]}>
          Ready to Claim Your ₦2.5M Credit Line?
        </Text>

        <Text style={styles.subtitle}>
          Join thousands of verified business owners and smart professionals who transact with 100%
          confidence on Citywide.
        </Text>

        <View style={[styles.actionsRow, isCompact && styles.actionsColumn]}>
          <Pressable
            accessibilityRole="button"
            onPress={onCreateAccount}
            style={({ pressed }) => [
              styles.primaryButton,
              isCompact && styles.fullWidthButton,
              pressed && styles.primaryButtonPressed,
            ]}
          >
            <Text style={styles.primaryButtonText}>
              Create Free Account Now  →
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={onLogin}
            style={({ pressed }) => [
              styles.secondaryButton,
              isCompact && styles.fullWidthButton,
              pressed && styles.secondaryButtonPressed,
            ]}
          >
            <Text style={styles.secondaryButtonText}>
              Already have an account? Log In
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default CreditLineCta;