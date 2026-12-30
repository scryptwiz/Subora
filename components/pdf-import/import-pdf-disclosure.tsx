import { useThemeColors } from "@/hooks/use-theme-colors";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export function ImportPdfDisclosure() {
  const { colors } = useThemeColors();

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
      ]}
    >
      <Text style={[styles.text, { color: colors.secondaryText }]}>
        Subora does not store the file. Only upload statements you are
        comfortable sharing.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  text: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 20,
  },
});
