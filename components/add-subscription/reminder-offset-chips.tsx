import {
  MAX_REMINDER_OFFSETS,
  REMINDER_OFFSET_OPTIONS,
  toggleReminderOffset,
} from "@/constants/reminder-offsets";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ReminderOffsetChipsProps = {
  reminderOffsets: number[];
  onChange: React.Dispatch<React.SetStateAction<number[]>>;
};

export function ReminderOffsetChips({
  reminderOffsets,
  onChange,
}: ReminderOffsetChipsProps) {
  const { colors } = useThemeColors();

  return (
    <View style={styles.container}>
      <Text style={[styles.header, { color: colors.secondaryText }]}>
        Reminders, up to 3
      </Text>
      <View style={styles.chipsContainer}>
        {REMINDER_OFFSET_OPTIONS.map((opt) => {
          const active = reminderOffsets.includes(opt.value);
          const disabled =
            !active && reminderOffsets.length >= MAX_REMINDER_OFFSETS;
          return (
            <Pressable
              key={opt.value}
              onPress={() =>
                onChange((prev) => toggleReminderOffset(prev, opt.value))
              }
              disabled={disabled}
              style={[
                styles.chip,
                {
                  borderColor: active ? colors.text : colors.separator,
                  backgroundColor: active
                    ? colors.text
                    : colors.tertiaryBackground,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  {
                    color: active
                      ? colors.background
                      : disabled
                        ? colors.mutedText
                        : colors.text,
                    opacity: disabled && !active ? 0.5 : 1,
                  },
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  header: {
    ...Typography.caption,
  },
  chipsContainer: {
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
  chipText: {
    ...Typography.caption,
  },
});
