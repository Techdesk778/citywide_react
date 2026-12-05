import { StyleSheet } from "react-native";

export const welcomeStyles = StyleSheet.create({
  introCompact: {
    padding: 16,
    minHeight: 0,
  },
  introWide: {
    padding: 16,
    minHeight: 500,
  },
  instantTextTiny: {
    fontSize: 10,
  },
  smartFintechCompact: {
    flexDirection: "column",
    alignItems: "stretch",
  },
  smartFintechWide: {
    flexDirection: "row",
    alignItems: "center",
  },
  fintechCardWide: {
    width: "auto",
    maxWidth: 480,
    alignSelf: "center",
    flexGrow: 0,
    flexShrink: 1,
  },
  fintechCardTiny: {
    padding: 12,
    marginTop: 12,
  },
  fintechCardCompact: {
    minHeight: 0,
    flexGrow: 0,
  },
  headerTiny: {
    gap: 6,
    flexWrap: "nowrap",
    justifyContent: "flex-start",
  },
  windowDotRed: {
    backgroundColor: "#FF5F56",
  },
  windowDotYellow: {
    backgroundColor: "#FFBD2E",
  },
  windowDotGreen: {
    backgroundColor: "#27C93F",
  },
  urlTextTiny: {
    fontSize: 11,
    marginLeft: 4,
  },
  livePreviewBadgeTiny: {
    marginLeft: "auto",
    paddingHorizontal: 7,
  },
});
