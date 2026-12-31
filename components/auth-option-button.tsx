import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import { ActivityIndicator, Text } from "react-native";

type AuthOptionButtonProps = {
  label: string;
  iconName: React.ComponentProps<typeof FontAwesome>["name"];
  iconSize?: number;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

export function AuthOptionButton({
  label,
  iconName,
  iconSize = 20,
  onPress,
  disabled = false,
  loading = false,
}: AuthOptionButtonProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      style={({ pressed }) => [
        {
          height: 56,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
        pressed ? { opacity: 0.8 } : undefined,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      {loading ? (
        <ActivityIndicator color={colors.text} />
      ) : (
        <>
          <FontAwesome name={iconName} size={iconSize} color={colors.text} />
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 16,
              color: colors.text,
            }}
          >
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}
