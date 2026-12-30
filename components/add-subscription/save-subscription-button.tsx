import { useThemeColors } from "@/hooks/use-theme-colors";
import { formatCurrency } from "@/lib/subscriptions";
import { Typography } from "@/theme/typography";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

type SaveSubscriptionButtonProps = {
  isValid: boolean;
  saving: boolean;
  isEditing: boolean;
  priceNumber: number;
  currency: string;
  cycle: string;
  onPress: () => void;
};

export function SaveSubscriptionButton({
  isValid,
  saving,
  isEditing,
  priceNumber,
  currency,
  cycle,
  onPress,
}: SaveSubscriptionButtonProps) {
  const { colors } = useThemeColors();
  const active = isValid && !saving;

  return (
    <Pressable
      onPress={onPress}
      disabled={!active}
      style={[
        styles.button,
        {
          backgroundColor: active ? colors.text : colors.secondaryBackground,
        },
      ]}
    >
      {saving ? (
        <ActivityIndicator color={colors.background} />
      ) : (
        <Text
          style={[
            styles.label,
            { color: active ? colors.background : colors.secondaryText },
          ]}
        >
          {isValid
            ? isEditing
              ? `Save · ${formatCurrency(priceNumber, currency)} / ${cycle}`
              : `Add ${formatCurrency(priceNumber, currency)} / ${cycle}`
            : isEditing
              ? "Save changes"
              : "Add subscription"}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  label: {
    ...Typography.bodyMedium,
  },
});
