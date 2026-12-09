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
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 36,
  },
  headerRightOnly: {
    justifyContent: 'flex-end',
  },
  headerRightOnlyCompact: {
    justifyContent: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRightCompact: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  headerDivider: {
    color: AppColors.textFaint,
    marginHorizontal: 14,
  },
  inlinePrompt: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mutedText: {
    color: AppColors.textMuted,
    fontSize: 12,
  },
  linkText: {
    color: AppColors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  linkBoldText: {
    color: AppColors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  mainContent: {
    width: '100%',
    maxWidth: 1160,
    alignSelf: 'center',
  },
  mainContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: AppColors.heroSuccessSurface,
    borderWidth: 1,
    borderColor: AppColors.heroSuccessBorder,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 18,
    gap: 6,
  },
  pillBadgeText: {
    color: AppColors.successText,
    fontSize: 11,
    fontWeight: '600',
  },
  heroTitle: {
    color: AppColors.text,
    fontSize: 42,
    fontWeight: '800',
    lineHeight: 48,
    letterSpacing: -1,
    marginBottom: 14,
  },
  heroTitleMobile: {
    textAlign: 'center',
  },
  heroSubtitle: {
    color: AppColors.textPrimary,
    fontSize: 19,
    fontWeight: '600',
    lineHeight: 27,
    marginBottom: 14,
  },
  heroSubtitleMobile: {
    textAlign: 'center',
  },
  heroDescription: {
    color: AppColors.textMuted,
    fontSize: 13,
    lineHeight: 20,
    maxWidth: 460,
    marginBottom: 24,
  },
  heroDescriptionMobile: {
    textAlign: 'center',
  },
  featureList: {
    gap: 12,
    maxWidth: 460,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: AppColors.featureSurface,
    borderWidth: 1,
    borderColor: AppColors.featureBorder,
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  featureIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: AppColors.featureIconSurface,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  featureTextGroup: {
    flex: 1,
  },
  featureTitle: {
    color: AppColors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },
  featureDescription: {
    color: AppColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  formCard: {
    backgroundColor: AppColors.elevatedSurface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: AppColors.formBorder,
    padding: 24,
    width: '100%',
  },
  formCardWide: {
    width: 450,
  },
  formHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  formHeading: {
    color: AppColors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  instantBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.successSurface,
    borderWidth: 1,
    borderColor: AppColors.successBorder,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    gap: 5,
  },
  instantDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: AppColors.success,
  },
  instantBadgeText: {
    color: AppColors.successText,
    fontSize: 10,
    fontWeight: '600',
  },
  formSubheading: {
    color: AppColors.textMuted,
    fontSize: 12,
    marginBottom: 20,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  compactInput: {
    height: '100%',
  },
  labelMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  customFieldLabel: {
    color: AppColors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 6,
  },
  optionalText: {
    color: AppColors.textSubtle,
    fontSize: 11,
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
  strengthBarsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: -10,
    marginBottom: 16,
  },
  strengthSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: AppColors.divider,
  },
  strengthSegmentActive: {
    backgroundColor: AppColors.success,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 10,
  },
  checkboxBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: AppColors.checkboxBorder,
    backgroundColor: AppColors.checkboxSurface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: AppColors.primary,
    borderColor: AppColors.primary,
  },
  termsText: {
    flex: 1,
    color: AppColors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  termsLink: {
    color: AppColors.accent,
    fontWeight: '500',
  },
  noCreditPullRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  noCreditPullText: {
    color: AppColors.textSubtle,
    fontSize: 11,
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
    maxWidth: 480,
    lineHeight: 15,
  },
  footerSeparator: {
    color: AppColors.textFaint,
    marginHorizontal: 10,
    fontSize: 11,
  },
});
