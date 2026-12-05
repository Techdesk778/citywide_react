import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  background: {
    backgroundColor: "#0b0e14",
    flex: 1,
    gap: 0,
  },

  backgroundscroll: {
    flexGrow: 1,
    alignItems: "stretch",
    paddingTop: 8,
    paddingBottom: 32,
    width: "100%",
  },

  appBarContainer: {
    backgroundColor: "#0b0e14",
    borderBottomWidth: 1,
    borderBottomColor: "#1f2937",
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 8,
    zIndex: 1,
  },
  appBarRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  tinyDot: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },

  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#10b981",
  },

  creditCardSession: {
    flexDirection: "row",
    flexShrink: 1,
  },

  headerText: {
    color: "grey",
    fontSize: 14,
    flexShrink: 1,
  },

  creditCardsession2: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },

  textButtonNew: {
    color: "grey",
    fontSize: 15,
  },

  myButton: {
    minHeight: 44,
    minWidth: 140,
    paddingHorizontal: 16,
    backgroundColor: "#0d74ff",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },

  buttonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "bold",
  },

  lastHeadrButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },

  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  mobileMenu: {
    width: "100%",
    paddingTop: 8,
  },

  mobileMenuItem: {
    minHeight: 44,
    justifyContent: "center",
    borderTopWidth: 1,
    borderTopColor: "#1f2937",
  },

  mobileMenuActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
    paddingTop: 8,
  },

  introContainer: {
    width: "100%",
    maxWidth: "100%",
    alignSelf: "stretch",
    flexShrink: 1,
    minHeight: 500,
    borderRadius: 10,
    marginTop: 20,
    borderColor: "grey",
    padding: 28,
    overflow: "hidden",
  },

  introBox: {
    minHeight: 35,
    maxWidth: "100%",
    backgroundColor: "#1f2023",
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },

  instantText: {
    color: "#10b981",
    fontSize: 12,
    flexShrink: 1,
  },

  greendot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: "#10b981",
  },

  smartFintech: {
    width: "100%",
    flexGrow: 1,
    gap: 28,
    paddingTop: 32,
  },

  fintechText: {
    fontSize: 20,
    color: "white",
  },

  fintechCard: {
    width: "100%",
    alignSelf: "stretch",
    maxWidth: 420,
    minWidth: 0,
    minHeight: 360,
    backgroundColor: "#1f2023",
    borderRadius: 8,
    flexGrow: 1,
    padding: 10,
  },

  welcomeMessage: {
    width: "100%",
    minHeight: 80,
    flex: 1,
    minWidth: 0,
  },

  // the card session design

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  windowControls: {
    flexDirection: "row",
    gap: 6,
  },

  urlText: {
    color: "#94A3B8",
    fontSize: 13,
    fontFamily: "monospace",
  },

  livePreviewBadge: {
    borderWidth: 1,
    flexShrink: 1,
    borderColor: "#10B981",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: "rgba(16, 185, 129, 0.1)",
  },

  livePreviewText: {
    color: "#10B981",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // escrow session

  sectionCard: {
    backgroundColor: "#181F4E",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2B374E",
    marginBottom: 12,
  },

  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  leftInfoGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  shieldIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(14, 116, 144, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(14, 116, 144, 0.4)",
  },

  titleWithDot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#10B981",
  },

  sectionSubText: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 3,
    fontWeight: "500",
  },

  yeildSubText: {
    color: "#10B981",
    fontSize: 12,
    marginTop: 3,
  },

  bullet: {
    color: "#64748B",
  },

  inspectBadge: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#334155",
  },

  inspectionText: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "600",
  },

  trendIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(16, 185, 129, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(16, 185, 129, 0.3)",
  },

  trendArrow: {
    transform: [{ rotate: "45deg" }],
  },

  rightAmountGroup: {
    alignItems: "flex-end",
  },

  positiveAmount: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  payoutLabel: {
    color: "#94A3B8",
    fontSize: 11,
    marginTop: 12,
  },

  // Hero session design

  headerSection: {
    marginBottom: 16,
    gap: 15,
    width: "100%",
  },

  gradientRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "stretch",
  },

  gradientFill: {
    alignSelf: "flex-start",
  },

  heroTitle: {
    fontSize: 50,
    fontWeight: "800",
    color: "#FFFFFF",
    lineHeight: 51,
    letterSpacing: 5,
  },

  maskText: {
    backgroundColor: "transparent",
  },

  invisibleText: {
    opacity: 0,
  },

  subtitle: {
    fontSize: 20,
    color: "#9CA3AF",
    lineHeight: 28,
    marginBottom: 26,
  },

  ctaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
  },

  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1D72F3",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 10,
    shadowColor: "#1D72F3",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E2229",
    borderWidth: 1,
    borderColor: "#2D333F",
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  secondaryButtonText: {
    color: "#D1D5DB",
    fontSize: 13,
    fontWeight: "600",
  },

  btnIcon: {
    marginLeft: 6,
  },

  //divider

  divider: {
    height: 1,
    backgroundColor: "#1F242D",
    marginVertical: 28,
  },

  // footersession design

  footerSection: {
    gap: 12,
  },
  eyebrowText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6B7280",
    letterSpacing: 1.2,
  },

  badgesAndRatingWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },

  storeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12,
  },

  storeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#14171D",
    borderWidth: 1,
    borderColor: "#262B34",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  storeIcon: {
    marginRight: 8,
  },

  storeLabelSmall: {
    fontSize: 7.5,
    color: "#6B7280",
    fontWeight: "600",
    letterSpacing: 0.4,
  },

  storeLabelLarge: {
    fontSize: 12,
    color: "#FFFFFF",
    fontWeight: "700",
    marginTop: 1,
  },

  // start rating design

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },

  starsRow: {
    flexDirection: "row",
    marginRight: 6,
  },

  starIcon: {
    marginRight: 1.5,
  },

  ratingScore: {
    fontSize: 11.5,
    fontWeight: "700",
    color: "#FFFFFF",
    marginRight: 4,
  },

  reviewCount: {
    fontSize: 11,
    color: "#6B7280",
    fontWeight: "bold",
  },

  // institude

  institutional: {
    alignSelf: "center",
    backgroundColor: "#1f2023",
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "#6B7280",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },

  instiArea: {
    alignItems: "center",
    paddingVertical: 48,
    gap: 14,
  },

  instiText: {
    color: "#3468d0",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 6,
  },

  finEngine: {
    fontSize: 30,
    color: "#FFFFFF",
    letterSpacing: 8,
    fontWeight: "bold",
    lineHeight: 40,
    width: "100%",
    flexShrink: 1,
    textAlign: "center",
  },

  engText: {
    color: "#6B7280",
    letterSpacing: 4,
    fontSize: 14,
    fontWeight: "700",
    paddingHorizontal: 15,
    width: "100%",
    flexShrink: 1,
    textAlign: "center",
  },

  engText2: {
    color: "#6B7280",
    letterSpacing: 4,
    fontSize: 14,
    paddingHorizontal: 0,
    fontWeight: "700",
    width: "100%",
    flexShrink: 1,
    textAlign: "center",
  },

  // Guarantee session

  guaranteeSession: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "100%",
    gap: 20,
    paddingVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  cardContainer: {
    backgroundColor: "#161b2e",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#21263b",
    padding: 20,
    minWidth: 0,
    flexShrink: 1,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },

  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1e294b",
    alignItems: "center",
    justifyContent: "center",
  },

  badgeContainer: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },

  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  titleText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },

  contentText: {
    color: "#9CA3AF",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
    flexShrink: 1,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  bulletIcon: {
    marginRight: 10,
    marginTop: 2,
  },
  bulletText: {
    color: "#D1D5DB",
    fontSize: 13,
    flex: 1,
    lineHeight: 18,
  },
  dividerG: {
    height: 1,
    backgroundColor: "#21263B",
    marginVertical: 16,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
