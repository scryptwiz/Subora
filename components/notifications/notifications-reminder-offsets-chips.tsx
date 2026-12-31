import {
  MAX_REMINDER_OFFSETS,
  REMINDER_OFFSET_OPTIONS,
} from "@/constants/reminder-offsets";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  selected: number[];
  disabled?: boolean;
  onChange: (next: number[]) => void;
};

export function NotificationsReminderOffsetsChips({
  selected,
  disabled,
  onChange,
}: Props) {
  const { colors } = useThemeColors();

  return (
    <View style={styles.container}>
      {REMINDER_OFFSET_OPTIONS.map((opt) => {
        const active = selected.includes(opt.value);
        const chipDisabled =
          disabled || (!active && selected.length >= MAX_REMINDER_OFFSETS);
        return (
          <Pressable
            key={opt.value}
            onPress={() =>
              onChange(
                active
                  ? selected.filter((v) => v !== opt.value)
                  : [...selected, opt.value].slice(0, 3),
              )
            }
            disabled={chipDisabled}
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
                    : chipDisabled
                      ? colors.mutedText
                      : colors.text,
                  opacity: chipDisabled && !active ? 0.5 : 1,
                },
              ]}
            >
              {opt.shortLabel}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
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
    ...Typography.small,
  },
});
