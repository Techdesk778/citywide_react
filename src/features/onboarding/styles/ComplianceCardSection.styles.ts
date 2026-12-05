import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    alignSelf: "stretch",
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "flex-start",
    gap: 16,
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  containerCompact: {
    flexDirection: "column",
  },
  card: {
    backgroundColor: "#15181E",
    borderColor: "#22262F",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 20,
  },
  cardCompact: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  iconContainerCompact: {
    width: 28,
    height: 28,
    marginTop: 0,
  },
  textContainer: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: "#F3F4F6",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 6,
    letterSpacing: 0.1,
  },
  titleCompact: {
    fontSize: 10,
    lineHeight: 13,
  },
  description: {
    color: "#8E95A2",
    fontSize: 12.5,
    lineHeight: 19,
    fontWeight: "400",
  },
});
