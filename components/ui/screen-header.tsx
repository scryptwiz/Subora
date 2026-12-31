import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

type Props = {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  hideBack?: boolean;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
};

/**
 * Consistent top header used across non-tab screens. Sits inline with the
 * scrollable content rather than as a fixed nav bar so it scrolls naturally.
 */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  hideBack,
  rightSlot,
  leftSlot,
}: Props) {
  const router = useRouter();
  const { colors } = useThemeColors();

  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
  };

  return (
    <View>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          {!hideBack && (
            <Pressable
              onPress={handleBack}
              style={({ pressed }) => [
                {
                  height: 44,
                  width: 44,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colors.separator,
                  backgroundColor: colors.secondaryBackground,
                },
                pressed ? { opacity: 0.8 } : undefined,
              ]}
            >
              <Feather name="arrow-left" size={18} color={colors.text} />
            </Pressable>
          )}
          {leftSlot}
        </View>
        {rightSlot}
      </View>

      {(title || subtitle) && (
        <View className="mt-6">
          {title && (
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 30,
                lineHeight: 36,
                color: colors.text,
              }}
            >
              {title}
            </Text>
          )}
          {subtitle && (
            <Text
              style={{
                marginTop: 4,
                fontFamily: "Inter_400Regular",
                fontSize: 14,
                color: colors.secondaryText,
              }}
            >
              {subtitle}
            </Text>
          )}
        </View>
      )}
    </View>
  );
}
