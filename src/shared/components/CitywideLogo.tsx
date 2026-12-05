import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import { styles } from '../styles/CitywideLogo.styles';

export interface CitywideLogoProps {
  title: string;
  variant?: 'login' | 'navigation';
  subtitle?: string;
  onPress?: () => void;
}

export const CitywideLogo = ({
  title,
  variant = 'login',
  subtitle,
  onPress,
}: CitywideLogoProps): React.JSX.Element => {
  const isNavigation = variant === 'navigation';
  const content = (
    <>
      <View
        style={[
          styles.mark,
          isNavigation ? styles.navigationMark : styles.loginMark,
        ]}
      >
        {isNavigation ? (
          <Text style={styles.letterMark}>C</Text>
        ) : (
          <Ionicons name="shield-checkmark" size={18} color={AppColors.text} />
        )}
      </View>
      <View>
        <View style={styles.titleRow}>
          <Text style={[styles.title, isNavigation && styles.navigationTitle]}>
            {title}
          </Text>
          {isNavigation && <View style={styles.statusDot} />}
        </View>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    </>
  );
  const containerStyle = [
    styles.container,
    isNavigation && styles.navigationContainer,
  ];

  return (
    onPress ? (
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${title} home`}
        onPress={onPress}
        style={containerStyle}
      >
        {content}
      </Pressable>
    ) : (
      <View style={containerStyle}>{content}</View>
    )
  );
};

export default CitywideLogo;
