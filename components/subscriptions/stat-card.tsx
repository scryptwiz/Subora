import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
  value: string;
  caption?: string;
};

export function StatCard({ label, value, caption }: Props) {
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
      <Text style={[styles.label, { color: colors.secondaryText }]}>{label}</Text>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      {caption ? (
        <Text style={[styles.caption, { color: colors.mutedText }]}>
          {caption}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  label: {
    ...Typography.caption,
  },
  value: {
    marginTop: 8,
    ...Typography.titleBold,
    fontVariant: ["tabular-nums"],
  },
  caption: {
    marginTop: 4,
    ...Typography.caption,
  },
});
