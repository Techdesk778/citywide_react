import React, { useId } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // Or 'react-native-vector-icons/Ionicons'
import AppText from '@/components/app-text';
import { styles } from '../styles/CustomTextInput.styles';
import { AppColors } from '@/shared/theme/Colors';
import { togglePasswordVisibility } from '@/core/appSlice';
import { useAppDispatch, useAppSelector } from '@/core/reduxHooks';

export interface CustomTextInputProps extends TextInputProps {
  label: string;
  isPassword?: boolean;
}

export const CustomTextInput = ({
  label,
  isPassword = false,
  style,
  ...rest
}: CustomTextInputProps): React.JSX.Element => {
  const id = useId();
  const dispatch = useAppDispatch();
  const isPasswordVisible = useAppSelector(
    (state) => state.app.passwordVisibility[id] ?? false,
  );

  return (
    <View style={styles.container}>
      {label.length > 0 && <AppText style={styles.label}>{label}</AppText>}
      <View style={[styles.inputWrapper, rest.multiline && styles.multilineWrapper]}>
        <TextInput
          style={[styles.input, rest.multiline && styles.multilineInput, style]}
          placeholderTextColor={AppColors.textSubtle}
          underlineColorAndroid="transparent"
          secureTextEntry={isPassword && !isPasswordVisible}
          autoCapitalize="none"
          {...rest}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => dispatch(togglePasswordVisibility(id))}
            style={styles.eyeButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={AppColors.textSubtle}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
