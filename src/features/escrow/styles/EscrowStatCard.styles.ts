import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 220,
    backgroundColor: AppColors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.formBorder,
    padding: 20,
    justifyContent: 'space-between',
  },
  title: {
    color: AppColors.textMuted,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 12,
  },
  count: {
    color: AppColors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  countWarning: { color: AppColors.warning },
  subtitle: {
    color: AppColors.textMuted,
    fontSize: 12,
    flexShrink: 1,
  },
  mobileCard: {
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: 'auto',
    width: '100%',
    minWidth: 0,
    alignSelf: 'stretch',
    alignItems: 'center',
    padding: 16,
  },
  mobileBottomRow: { flexDirection: 'column', alignItems: 'center', gap: 4 },
  mobileCenteredText: { textAlign: 'center' },
});
