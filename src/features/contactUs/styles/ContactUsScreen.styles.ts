import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  header: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.divider,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: AppColors.textPrimary,
  },
  headerTitle: {
    color: AppColors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 96,
  },
  title: {
    color: AppColors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    color: AppColors.textMuted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 24,
  },
  methods: {
    gap: 12,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 24,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.infoBorder,
    backgroundColor: AppColors.infoSurface,
  },
  securityIcon: {
    color: AppColors.infoText,
    marginTop: 1,
  },
  securityText: {
    flex: 1,
    color: AppColors.textMuted,
    fontSize: 12,
    lineHeight: 18,
  },
});
