import React from "react";
import { Text, View, useWindowDimensions } from "react-native";
import { Gavel, ShieldCheck, Lock, BadgeCheck } from "lucide-react-native";
import { styles } from "../styles/ComplianceCardSection.styles";

interface ComplianceItem {
  id: string;
  title: string;
  description: string;
  iconBgColor: string;
  iconColor: string;
  renderIcon: (color: string) => React.JSX.Element;
}

const COMPLIANCE_ITEMS: ComplianceItem[] = [
  {
    id: "cbn",
    title: "CBN Regulated",
    description:
      "Operating strictly within Central Bank of Nigeria financial framework directives.",
    iconBgColor: "#1E293B",
    iconColor: "#60A5FA",
    renderIcon: (color: string): React.JSX.Element => (
      <Gavel size={18} color={color} strokeWidth={2} />
    ),
  },
  {
    id: "ndic",
    title: "NDIC Insured",
    description:
      "Eligible customer accounts and deposits insured via Nigeria Deposit Insurance Corp.",
    iconBgColor: "#172E28",
    iconColor: "#34D399",
    renderIcon: (color: string): React.JSX.Element => (
      <ShieldCheck size={18} color={color} strokeWidth={2} />
    ),
  },
  {
    id: "tls",
    title: "256-Bit TLS Security",
    description:
      "End-to-end cryptographic channel isolation protects all transaction telemetry.",
    iconBgColor: "#162D36",
    iconColor: "#22D3EE",
    renderIcon: (color: string): React.JSX.Element => (
      <Lock size={18} color={color} strokeWidth={2} />
    ),
  },
  {
    id: "iso",
    title: "ISO/IEC 27001",
    description:
      "Certified information security standards safeguarding merchant keys and escrow vaults.",
    iconBgColor: "#1B2838",
    iconColor: "#7DD3FC",
    renderIcon: (color: string): React.JSX.Element => (
      <BadgeCheck size={18} color={color} strokeWidth={2} />
    ),
  },
];

export default function ComplianceCardsSection(): React.JSX.Element {
  const { width } = useWindowDimensions();
  const pagePadding = width < 600 ? 32 : 40;
  const isCompact = width < 700;
  const columns = isCompact ? 1 : COMPLIANCE_ITEMS.length;
  const cardWidth =
    (width -
      pagePadding -
      styles.container.paddingHorizontal * 2 -
      styles.container.gap * (columns - 1)) /
    columns;

  return (
    <View style={[styles.container, isCompact && styles.containerCompact]}>
      {COMPLIANCE_ITEMS.map((item) => (
        <View
          key={item.id}
          style={[
            styles.card,
            isCompact && styles.cardCompact,
            { width: cardWidth },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              isCompact && styles.iconContainerCompact,
              { backgroundColor: item.iconBgColor },
            ]}
          >
            {item.renderIcon(item.iconColor)}
          </View>

          <View style={styles.textContainer}>
            <Text style={[styles.title, isCompact && styles.titleCompact]}>
              {item.title}
            </Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
