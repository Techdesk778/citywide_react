import React from "react";
import {
  StyleSheet,
  Text as NativeText,
  type TextProps,
} from "react-native";

interface AppTextProps extends TextProps {
  font?: "roboto" | "mono";
}

export default function AppText({
  font = "roboto",
  style,
  ...props
}: AppTextProps): React.JSX.Element {
  const fontWeight = String(StyleSheet.flatten(style)?.fontWeight ?? "400");
  const isBold = ["bold", "600", "700", "800", "900"].includes(fontWeight);
  const isMedium = fontWeight === "500";
  const fontFamily =
    font === "mono"
      ? isBold
        ? "SpaceMono_700Bold"
        : "SpaceMono_400Regular"
      : isBold
        ? "Roboto_700Bold"
        : isMedium
          ? "Roboto_500Medium"
          : "Roboto_400Regular";

  return (
    <NativeText
      {...props}
      style={[style, { fontFamily }]}
    />
  );
}
