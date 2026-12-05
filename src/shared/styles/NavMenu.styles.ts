import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  side: {
    width: 230,
    backgroundColor: AppColors.surface,
    borderRightWidth: 1,
    borderRightColor: AppColors.border,
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  list: { flex: 1, gap: 2 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  itemBottom: { flexDirection: 'column', gap: 2, paddingHorizontal: 14 },
  itemActive: { backgroundColor: AppColors.infoSurface },
  itemPressed: { opacity: 0.7 },
  label: { color: AppColors.textMuted, fontSize: 15, fontWeight: '600' },
  labelBottom: { fontSize: 12 },
  labelActive: { color: AppColors.infoText },
  bottom: {
    backgroundColor: AppColors.surface,
    borderTopWidth: 1,
    borderTopColor: AppColors.border,
  },
  bottomRow: { paddingHorizontal: 6, paddingVertical: 6 },
  dropdown: {
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderWidth: 1,
    borderRadius: 14,
    padding: 8,
    gap: 2,
  },
});
