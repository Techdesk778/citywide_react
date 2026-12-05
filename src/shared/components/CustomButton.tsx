import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Or 'react-native-vector-icons/Ionicons'
import { styles } from '../styles/CustomButton.styles';
import { AppColors } from '@/shared/theme/Colors';
import AppText from '@/components/app-text';

export interface CustomButtonProps extends TouchableOpacityProps {
  title: string;
  showArrow?: boolean;
  isLoading?: boolean;
}

export const CustomButton = ({
  title,
  showArrow = true,
  isLoading = false,
  style,
  disabled,
  ...rest
}: CustomButtonProps): React.JSX.Element => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled, style]}
      activeOpacity={0.85}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color={AppColors.text} />
      ) : (
        <View style={styles.content}>
          <AppText style={styles.text}>{title}</AppText>
          {showArrow && (
            <Ionicons
              name="arrow-forward"
              size={16}
              color={AppColors.text}
              style={styles.icon}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

