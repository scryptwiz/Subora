import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function FieldLabel({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  label: string;
}) {
  const { colors } = useThemeColors();
  return (
    <View style={styles.labelContainer}>
      <Feather name={icon} size={14} color={colors.secondaryText} />
      <Text style={[styles.labelText, { color: colors.secondaryText }]}>
        {label}
      </Text>
    </View>
  );
}

export function DetailRow({
  icon,
  title,
  value,
  onPress,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  value: string;
  onPress: () => void;
}) {
  const { colors } = useThemeColors();
  return (
    <Pressable onPress={onPress} style={styles.rowContainer}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: colors.tertiaryBackground },
        ]}
      >
        <Feather name={icon} size={16} color={colors.secondaryText} />
      </View>
      <Text style={[styles.rowTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.rowValue, { color: colors.secondaryText }]}>
        {value}
      </Text>
      <Feather name="chevron-right" size={16} color={colors.mutedText} />
    </Pressable>
  );
}

export function RowDivider() {
  const { colors } = useThemeColors();
  return <View style={[styles.divider, { backgroundColor: colors.separator }]} />;
}

const styles = StyleSheet.create({
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  labelText: {
    ...Typography.caption,
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  iconContainer: {
    height: 32,
    width: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  rowTitle: {
    flex: 1,
    ...Typography.bodyMedium,
  },
  rowValue: {
    ...Typography.small,
  },
  divider: {
    marginLeft: 60,
    height: StyleSheet.hairlineWidth,
  },
});
