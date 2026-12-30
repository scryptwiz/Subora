import { useThemeColors } from "@/hooks/use-theme-colors";
import React from "react";
import { StyleSheet, View } from "react-native";

export function SectionCard({ children }: { children: React.ReactNode }) {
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
      {React.Children.toArray(children).map((child, idx, arr) => (
        <View key={idx}>
          {child}
          {idx < arr.length - 1 ? (
            <View
              style={[styles.separator, { backgroundColor: colors.separator }]}
            />
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  separator: {
    marginLeft: 64,
    height: StyleSheet.hairlineWidth,
  },
});
