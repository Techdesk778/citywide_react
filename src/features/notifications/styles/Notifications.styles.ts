import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: AppColors.background },
  content: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 20, paddingBottom: 40 },
  backButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  backText: { color: AppColors.textPrimary, fontSize: 14, fontWeight: '600' },
  title: { color: AppColors.textPrimary, fontSize: 28, fontWeight: '800', marginTop: 16 },
  subtitle: { color: AppColors.textMuted, fontSize: 14, lineHeight: 20, marginTop: 5, marginBottom: 22 },
  emptyState: { alignItems: 'center', gap: 10, padding: 28, backgroundColor: AppColors.surface, borderRadius: 16, borderWidth: 1, borderColor: AppColors.border },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, padding: 18, marginBottom: 12, backgroundColor: AppColors.surface, borderWidth: 1, borderColor: AppColors.border, borderRadius: 16 },
  unreadItem: { borderColor: AppColors.infoBorder },
  icon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: AppColors.infoSurface },
  copy: { flex: 1 },
  itemTitle: { color: AppColors.textPrimary, fontSize: 16, fontWeight: '700' },
  message: { color: AppColors.textMuted, fontSize: 13, lineHeight: 19, marginTop: 5 },
  action: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 11, marginTop: 14, borderRadius: 10, backgroundColor: AppColors.primary },
  actionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
});
