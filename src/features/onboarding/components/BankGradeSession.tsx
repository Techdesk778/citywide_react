import React from "react";
import { View, useWindowDimensions } from "react-native";
import AppText from "@/components/app-text";
import { styles } from "../styles/BankGradeSession.styles";

interface BankGradeSessionProps {
  title?: string;
  contentText?: string;
  boxText?: string;
  iconBoxColor?: string;
  iconColor?: string;
}

export default function BankGradeSession({
  title,
  contentText,
  boxText,
  iconBoxColor,
  iconColor,
}: BankGradeSessionProps): React.JSX.Element {
  const { width } = useWindowDimensions();
  const isCompact = width < 600;

  return (
    <View style={[styles.bankGrade, isCompact && styles.bankGradeCompact]}>
      <AppText font="mono" style={styles.bankText}>
        BANK-GRADE FOUNDATION
      </AppText>
      <AppText
        font="mono"
        style={[styles.headline, isCompact && styles.headlineCompact]}
      >
        Built Under Strict Regulatory Supervison
      </AppText>
      <AppText
        font="roboto"
        style={[styles.subheadline, isCompact && styles.subheadlineCompact]}
      >
        Your deposit transactions and trade escrow funds are governed by
        premier domestic and international financial standards.
      </AppText>
    </View>
  );
}
