import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Pressable, StyleSheet, Text, View } from "react-native";

const OPTIONS = [
  { label: "Same day", value: 0 },
  { label: "1 day", value: 1 },
  { label: "2 days", value: 2 },
  { label: "3 days", value: 3 },
  { label: "5 days", value: 5 },
  { label: "7 days", value: 7 },
  { label: "14 days", value: 14 },
] as const;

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
      {OPTIONS.map((opt) => {
        const active = selected.includes(opt.value);
        const chipDisabled = disabled || (!active && selected.length >= 3);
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
              {opt.label}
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
    ...Typography.caption,
  },
});
