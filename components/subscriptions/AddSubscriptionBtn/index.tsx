import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { FontFamilies } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";

export default function AddSubscriptionBtn() {
  const { colors } = useThemeColors();

  return (
    <Pressable
      onPress={() => router.push("/(home)/NewSubscription")}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.text },
        pressed ? { opacity: 0.85 } : undefined,
      ]}
      accessibilityLabel="Add subscription"
    >
      <Feather name="plus" size={20} color={colors.background} />
    </Pressable>
  );
}

export function LargeAddSubscriptionBtn({ onAdd }: { onAdd: () => void }) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      onPress={onAdd}
      style={[styles.largeButton, { backgroundColor: colors.text }]}
    >
      <Feather name="plus" size={16} color={colors.background} />
      <Text style={[styles.buttonText, { color: colors.background }]}>
        Add subscription
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  largeButton: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44,
  },
  buttonText: {
    fontFamily: FontFamilies.medium,
    fontSize: 14,
  },
});
