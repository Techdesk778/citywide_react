import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  card: { backgroundColor: AppColors.surface, borderColor: AppColors.border, borderWidth: 1, borderRadius: 16, padding: 24 },
  title: { color: AppColors.text, fontSize: 17, fontWeight: '700', marginBottom: 14 },
  presets: { flexDirection: 'row', gap: 10 },
  preset: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: AppColors.border },
  presetOn: { borderColor: AppColors.primary, backgroundColor: AppColors.infoSurface },
  presetText: { color: AppColors.textPrimary, fontWeight: '700', fontSize: 15 },
  presetTextOn: { color: AppColors.primary },
  disabled: { opacity: 0.55 },
  cta: { marginTop: 18, backgroundColor: AppColors.primary, borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  ctaDisabled: { opacity: 0.5 },
  ctaText: { color: AppColors.text, fontWeight: '700', fontSize: 15 },
});
