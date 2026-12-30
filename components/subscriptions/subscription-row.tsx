import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type AccessibilityActionEvent,
} from "react-native";
import {
  billingCycleLabel,
  formatCurrency,
  renewalCountdownLabel,
  type Subscription,
} from "../../lib/subscriptions";
import { SubscriptionLogo } from "./subscription-logo";

type Variant = "history" | "list";

type Props = {
  subscription: Subscription;
  variant?: Variant;
  onPress: () => void;
  /** Swipe actions, exposed here so VoiceOver and TalkBack can reach them. */
  onToggleActive: () => void;
  onDelete: () => void;
};

export function SubscriptionRow({
  subscription,
  variant = "list",
  onPress,
  onToggleActive,
  onDelete,
}: Props) {
  const { colors } = useThemeColors();
  const { active } = subscription;
  const primaryColor = active ? colors.text : colors.secondaryText;
  const statusLabel = active
    ? renewalCountdownLabel(subscription.nextRenewal)
    : "Paused";
  const cycleLabel = billingCycleLabel(subscription.billingCycle);

  const rowBody = (
    <>
      <View style={active ? undefined : styles.pausedLogo}>
        <SubscriptionLogo
          name={subscription.name}
          domain={subscription.domain}
          iconSlug={subscription.iconSlug}
          emoji={subscription.emoji}
          size={44}
        />
      </View>

      <View style={styles.copy}>
        <Text style={[styles.subscriptionName, { color: primaryColor }]}>
          {subscription.name}
        </Text>
        <Text style={[styles.renewalLabel, { color: colors.secondaryText }]}>
          {statusLabel}
        </Text>
      </View>

      <View style={styles.amount}>
        <Text style={[styles.priceLabel, { color: primaryColor }]}>
          {formatCurrency(subscription.price, subscription.currency)}
        </Text>
        <Text style={[styles.cycleLabel, { color: colors.secondaryText }]}>
          {cycleLabel}
        </Text>
      </View>
    </>
  );

  const accessibilityProps = {
    accessibilityRole: "button" as const,
    accessibilityLabel: `Edit ${subscription.name}, ${statusLabel}`,
    accessibilityActions: [
      { name: "toggleActive", label: active ? "Deactivate" : "Reactivate" },
      { name: "delete", label: "Delete" },
    ],
    onAccessibilityAction: (e: AccessibilityActionEvent) => {
      if (e.nativeEvent.actionName === "toggleActive") onToggleActive();
      if (e.nativeEvent.actionName === "delete") onDelete();
    },
  };

  const cardStyle = [
    styles.container,
    {
      borderColor: colors.separator,
      backgroundColor: colors.secondaryBackground,
    },
  ];

  if (variant === "list") {
    return (
      <View style={cardStyle}>
        <Pressable
          onPress={onPress}
          style={styles.pressable}
          {...accessibilityProps}
        >
          {rowBody}
        </Pressable>
        <Feather name="chevron-right" size={18} color={colors.mutedText} />
      </View>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={cardStyle}
      {...accessibilityProps}
    >
      {rowBody}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 68,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  amount: {
    alignItems: "flex-end",
  },
  pausedLogo: { opacity: 0.5 },
  pressable: {
    flex: 1,
    gap: 12,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
  },
  subscriptionName: {
    ...Typography.bodyMedium,
  },
  renewalLabel: {
    marginTop: 2,
    ...Typography.caption,
  },
  priceLabel: {
    ...Typography.bodyMedium,
    fontVariant: ["tabular-nums"],
  },
  cycleLabel: {
    marginTop: 2,
    ...Typography.caption,
  },
});
