import { useThemeColors } from "@/hooks/use-theme-colors";
import type { ImportFilter } from "@/types/pdf-import";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const FILTERS: { id: ImportFilter; label: string }[] = [
  { id: "suggested", label: "Suggested" },
  { id: "all", label: "All" },
  { id: "not", label: "Other" },
];

type ImportPdfFilterChipsProps = {
  value: ImportFilter;
  onChange: (f: ImportFilter) => void;
};

export function ImportPdfFilterChips({
  value,
  onChange,
}: ImportPdfFilterChipsProps) {
  const { colors } = useThemeColors();

  return (
    <View style={styles.row}>
      {FILTERS.map((f) => {
        const active = value === f.id;
        return (
          <Pressable
            key={f.id}
            onPress={() => onChange(f.id)}
            style={[
              styles.chip,
              {
                borderColor: active ? colors.text : colors.separator,
                backgroundColor: active
                  ? colors.text
                  : colors.secondaryBackground,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                { color: active ? colors.background : colors.secondaryText },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 36,
    justifyContent: "center",
  },
  label: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    lineHeight: 16,
  },
});
