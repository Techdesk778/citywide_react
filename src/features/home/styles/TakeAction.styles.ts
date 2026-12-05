import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  title: { color: AppColors.text, fontSize: 17, fontWeight: '700', marginBottom: 14 },
  list: { gap: 14 },
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: AppColors.surface,
    borderColor: AppColors.border, borderWidth: 1, borderRadius: 16, padding: 18,
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: AppColors.elevatedSurface,
  },
  itemContent: { flex: 1 },
  itemPressed: { borderColor: AppColors.primary },
  itemTitle: { color: AppColors.text, fontSize: 15, fontWeight: '700' },
  itemSub: { color: AppColors.textMuted, fontSize: 14, marginTop: 2 },
});
