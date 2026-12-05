import { StyleSheet } from 'react-native';
import { AppColors } from '@/shared/theme/Colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mutedText: {
    color: AppColors.textMuted,
    fontSize: 13,
  },
  linkText: {
    color: AppColors.link,
    fontSize: 13,
    fontWeight: '600',
  },
  mainContent: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
  },
  mainContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainContentMobile: {
    alignItems: 'center',
  },
  leftSection: {
    marginBottom: 32,
  },
  leftSectionMobile: {
    width: '100%',
    alignItems: 'center',
  },
  leftSectionWide: {
    flex: 1,
    paddingRight: 48,
    marginBottom: 0,
  },
  heroTitle: {
    color: AppColors.text,
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 46,
    letterSpacing: -1,
    marginBottom: 16,
  },
  heroTitleMobile: {
    textAlign: 'center',
  },
  heroSubtitle: {
    color: AppColors.textSecondary,
    fontSize: 18,
    lineHeight: 26,
    marginBottom: 20,
  },
  heroSubtitleMobile: {
    textAlign: 'center',
  },
  newUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newUserRowMobile: {
    justifyContent: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.divider,
    marginVertical: 24,
  },
  escrowCard: {
    backgroundColor: AppColors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.border,
    padding: 18,
    marginBottom: 20,
  },
  escrowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  escrowTitle: {
    color: AppColors.text,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  escrowDescription: {
    color: AppColors.textMuted,
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 14,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  badgeText: {
    color: AppColors.textMuted,
    fontSize: 11,
  },
  highlightsContainer: {
    gap: 12,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  highlightIcon: {
    marginRight: 10,
  },
  highlightText: {
    color: AppColors.textMuted,
    fontSize: 12,
    flex: 1,
  },
  highlightBold: {
    color: AppColors.textPrimary,
    fontWeight: '600',
  },
  formCard: {
    backgroundColor: AppColors.elevatedSurface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: AppColors.formBorder,
    padding: 28,
    width: '100%',
  },
  formCardWide: {
    width: 420,
  },
  loginMethodToggle: {
    flexDirection: 'row',
    backgroundColor: AppColors.inputSurface,
    borderRadius: 10,
    padding: 4,
    marginBottom: 18,
  },
  loginMethodButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 9,
    borderRadius: 7,
  },
  loginMethodButtonActive: {
    backgroundColor: AppColors.primary,
  },
  loginMethodLabel: {
    color: AppColors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  loginMethodLabelActive: {
    color: AppColors.text,
  },
  phoneFieldLabel: {
    color: AppColors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 6,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  countryCodeBox: {
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: AppColors.inputSurface,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: AppColors.inputBorder,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countryCodeText: {
    color: AppColors.textPrimary,
    fontSize: 12,
    fontWeight: '500',
  },
  phoneInputFlex: {
    flex: 1,
  },
  forgotPasswordBtn: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  footer: {
    marginTop: 48,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: AppColors.footerBorder,
    alignItems: 'center',
    gap: 12,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    color: AppColors.textMuted,
    fontSize: 11,
  },
  footerLink: {
    color: AppColors.link,
    fontSize: 11,
    fontWeight: '600',
  },
  regulatoryText: {
    color: AppColors.textSubtle,
    fontSize: 10,
    textAlign: 'center',
    maxWidth: 460,
    lineHeight: 15,
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerSeparator: {
    color: AppColors.textFaint,
    marginHorizontal: 10,
    fontSize: 11,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: AppColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  fabOnlineDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.success,
    borderWidth: 2,
    borderColor: AppColors.background,
  },
});
