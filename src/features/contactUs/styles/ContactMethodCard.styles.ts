import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.border,
    backgroundColor: AppColors.surface,
  },
  cardPressed: {
    opacity: 0.75,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.infoSurface,
  },
  icon: {
    color: AppColors.infoText,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: AppColors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  description: {
    color: AppColors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  arrow: {
    color: AppColors.textMuted,
  },
});
