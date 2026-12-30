import { useThemeColors } from "@/hooks/use-theme-colors";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

export default function NotificationBellBtn({ size = 18 }: { size?: number }) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      onPress={() => router.push("/(home)/Notifications")}
      accessibilityRole="button"
      accessibilityLabel="Notifications"
      style={[
        styles.button,
        {
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
      ]}
      hitSlop={8}
    >
      <Feather name="bell" size={size} color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
