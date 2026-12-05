import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#07080A',
    paddingTop: 44,
    paddingHorizontal: 28,
    paddingBottom: 28,
    position: 'relative',
  },
  containerCompact: {
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 72,
  },
  topSection: {
    justifyContent: 'space-between',
    gap: 36,
  },
  topSectionWide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  topSectionStack: {
    flexDirection: 'column',
  },
  topSectionCompact: {
    gap: 28,
    alignItems: 'center',
  },
  brandBlock: {
    gap: 16,
  },
  brandBlockCompact: {
    alignItems: 'center',
  },
  brandBlockWide: {
    maxWidth: 320,
    flexShrink: 0,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoBadge: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: '#1E6EF3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlyph: {
    fontSize: 15,
    color: '#FFFFFF',
  },
  brandName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  brandDescription: {
    color: '#9CA3AF',
    fontSize: 12.5,
    lineHeight: 19,
  },
  brandDescriptionCompact: {
    textAlign: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 4,
  },
  socialButton: {
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  socialGlyph: {
    color: '#A1A1AA',
    fontSize: 15,
  },
  socialGlyphBold: {
    color: '#A1A1AA',
    fontSize: 14,
    fontWeight: '700',
  },
  columnsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 28,
  },
  columnsContainerWide: {
    flex: 1,
    justifyContent: 'space-between',
    maxWidth: 760,
  },
  columnsContainerCompact: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 20,
  },
  column: {
    minWidth: 150,
  },
  columnWide: {
    minWidth: 0,
    flex: 1,
  },
  columnCompact: {
    alignItems: 'center',
  },
  columnTitle: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    marginBottom: 14,
    textTransform: 'uppercase',
  },
  linkHitbox: {
    paddingVertical: 5,
  },
  linkHitboxCompact: {
    alignSelf: 'center',
  },
  linkText: {
    color: '#D1D5DB',
    fontSize: 12.5,
    lineHeight: 18,
  },
  linkTextCompact: {
    textAlign: 'center',
  },
  monospaceText: {
    fontFamily: 'Courier',
    fontSize: 11.5,
    color: '#9CA3AF',
  },
  divider: {
    height: 1,
    backgroundColor: '#1C1F26',
    marginTop: 36,
    marginBottom: 18,
  },
  disclaimer: {
    color: '#6B7280',
    fontSize: 11,
    lineHeight: 16.5,
    maxWidth: 1080,
  },
  disclaimerCompact: {
    lineHeight: 17,
    textAlign: 'center',
  },
  bottomBar: {
    marginTop: 22,
    paddingRight: 56,
    gap: 12,
  },
  bottomBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomBarStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  bottomBarCompact: {
    alignItems: 'center',
    paddingRight: 0,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusRowCompact: {
    justifyContent: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22C55E',
  },
  bottomMonoText: {
    fontFamily: 'Courier',
    fontSize: 11,
    color: '#71717A',
  },
  bottomMonoMuted: {
    fontFamily: 'Courier',
    fontSize: 11,
    color: '#52525B',
    marginLeft: 6,
  },
  chatFab: {
    position: 'absolute',
    right: 20,
    bottom: 18,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1E6EF3',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  chatFabPressed: {
    backgroundColor: '#1658C7',
  },
  chatFabIcon: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.65,
  },
});
