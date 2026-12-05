import React from "react";
import {
  View,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { styles } from "@/styles";
import {
  ArrowRight,
  CheckCircle,
  CreditCard,
  PiggyBank,
  ShieldCheck,
} from "lucide-react-native";
import AppText from "@/components/app-text";
import { cardStyles } from "../styles/CardItems.styles";

const CARD_ICONS = {
  "credit-card": CreditCard,
  "shield-alt": ShieldCheck,
  "piggy-bank": PiggyBank,
};

interface CardItemsProps {
  title: string;
  icon: keyof typeof CARD_ICONS;
  contentText: string;
  badgeText?: string;
  bulletPoints: string[];
  actionText?: string;
  actionIcon?: "arrow-right";
  color?: string;
  iconContainerColor?: string;
  iconTextColor?: string;
  iconColor?: string;
  bulletIconColor?: string;
  actionTextColor?: string;
  actionIconColor?: string;
}

export default function CardItems({
  title,
  icon,
  contentText,
  bulletPoints,
  badgeText,
  actionText,
  actionIcon,
  color = "#1b233a",
  iconContainerColor = "#1B233a",
  iconTextColor = "#1b233a",
  iconColor = "#5f6c93",
  bulletIconColor = "#93c5Fd",
  actionTextColor = "#8AB4F8",
  actionIconColor = "#8AB4F8",
}: CardItemsProps): React.JSX.Element {
  const { width } = useWindowDimensions();
  const CardIcon = CARD_ICONS[icon];
  const cardWidth =
    width < 700
      ? cardStyles.cardNarrow
      : width < 1100
        ? cardStyles.cardMedium
        : cardStyles.cardWide;

  return (
    <View style={[styles.cardContainer, cardWidth]}>
      {/* card session header */}

      <View style={styles.headerRow}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: iconContainerColor },
          ]}
        >
          <CardIcon size={28} color={iconColor} />
        </View>

        <View style={[styles.badgeContainer, { backgroundColor: color }]}>
          <AppText style={[styles.badgeText, { color: iconTextColor }]}>
            {badgeText}
          </AppText>
        </View>
      </View>

      {/* title & content Text */}

      <AppText style={styles.titleText}>{title}</AppText>
      <AppText style={styles.contentText}>{contentText}</AppText>

      {/* bullet points */}

      {bulletPoints.map((point) => (
        <View key={point} style={styles.bulletRow}>
          <CheckCircle
            size={14}
            color={bulletIconColor}
            style={styles.bulletIcon}
          />
          <AppText style={styles.bulletText}>{point}</AppText>
        </View>
      ))}

      <View style={styles.dividerG} />

      {/* action button */}

      <TouchableOpacity style={styles.actionRow}>
        <AppText style={[styles.actionText, { color: actionTextColor }]}>
          {actionText}
        </AppText>
        {actionIcon === "arrow-right" && (
          <ArrowRight size={14} color={actionIconColor} />
        )}
      </TouchableOpacity>
    </View>
  );
}
