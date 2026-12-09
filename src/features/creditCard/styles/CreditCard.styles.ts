import { AppColors } from '@/shared/theme/Colors';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardPreview: {
    backgroundColor: '#17233E',
    borderColor: AppColors.creditCardBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    minHeight: 145,
    justifyContent: 'space-between',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardName: { color: AppColors.textPrimary, fontSize: 14, fontWeight: '700' },
  cardTag: {
    color: AppColors.textMuted,
    backgroundColor: AppColors.surface,
    borderRadius: 9,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 10,
  },
  cardNumber: {
    color: AppColors.textPrimary,
    fontSize: 16,
    letterSpacing: 1.5,
    marginTop: 18,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  cardNameSmall: {
    color: AppColors.textMuted,
    fontSize: 10,
    fontFamily: 'SpaceMono_400Regular',
  },
});
