import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

type RowProps = {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  subtitle?: string;
  onPress?: () => void;
  danger?: boolean;
};

export function SettingsRow({
  icon,
  title,
  subtitle,
  onPress,
  danger,
}: RowProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: danger ? colors.dangerMuted : colors.tertiaryBackground,
          },
        ]}
      >
        <Feather
          name={icon}
          size={18}
          color={danger ? colors.danger : colors.secondaryText}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: danger ? colors.danger : colors.text }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {!danger ? (
        <Feather name="chevron-right" size={18} color={colors.mutedText} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 56,
  },
  iconContainer: {
    height: 32,
    width: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...Typography.bodyMedium,
  },
  subtitle: {
    marginTop: 2,
    ...Typography.xs,
  },
});
