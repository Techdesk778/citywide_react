import React from 'react';
import { Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors } from '@/shared/theme/Colors';
import type { ProfilePreferenceOption } from '../data/profileData';
import { styles } from '../styles/Profile.styles';

interface ProfileSettingRowProps {
  option: ProfilePreferenceOption;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

export const ProfileSettingRow = ({
  option,
  enabled,
  onChange,
}: ProfileSettingRowProps): React.JSX.Element => (
  <View style={styles.preferenceRow}>
    <View style={styles.preferenceIcon}>
      <Ionicons name={option.icon} size={18} color={AppColors.infoText} />
    </View>
    <View style={styles.preferenceCopy}>
      <Text style={styles.preferenceTitle}>{option.title}</Text>
      <Text style={styles.preferenceDescription}>{option.description}</Text>
    </View>
    <Switch
      value={enabled}
      onValueChange={onChange}
      trackColor={{ false: AppColors.inputSurface, true: AppColors.primary }}
      thumbColor={AppColors.text}
    />
  </View>
);
