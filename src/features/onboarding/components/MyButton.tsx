import React from "react";
import {
  View,
  TouchableOpacity,
  GestureResponderEvent,
} from "react-native";
import { styles } from "@/styles";
import AppText from "@/components/app-text";

interface MyButtonProps {
  title: string;
  color?: string;
  onPress?: (event: GestureResponderEvent) => void;
  icon?: React.ReactNode;
}

export default function MyButton({
  title,
  color = "white",
  onPress,
  icon,
}: MyButtonProps): React.JSX.Element {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      style={styles.myButton}
      onPress={onPress}
    >
      {icon != null && <View>{icon}</View>}
      <AppText style={[styles.buttonText, { color }]}>{title}</AppText>
    </TouchableOpacity>
  );
}
