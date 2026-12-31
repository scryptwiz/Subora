import { NotificationsReminderOffsetsChips } from "@/components/notifications/notifications-reminder-offsets-chips";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { StyleSheet, Switch, Text, View } from "react-native";

type Props = {
  notificationsEnabled: boolean;
  reminderOffsets: number[];
  saving: boolean;
  onToggleMaster: (value: boolean) => void;
  onChangeOffsets: (next: number[]) => void;
};

export function NotificationsPrefsSection({
  notificationsEnabled,
  reminderOffsets,
  saving,
  onToggleMaster,
  onChangeOffsets,
}: Props) {
  const { colors, isDark } = useThemeColors();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.card,
          {
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
          },
        ]}
      >
        <View style={styles.row}>
          <View style={styles.textContainer}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Renewal reminders
            </Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={onToggleMaster}
            disabled={saving}
            trackColor={{
              false: colors.tertiaryBackground,
              true: colors.accent,
            }}
            thumbColor={isDark ? colors.text : "#ffffff"}
          />
        </View>
        <View style={[styles.divider, { backgroundColor: colors.separator }]} />
        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Days before renewal
            </Text>
            <Text style={[styles.rowDescription, { color: colors.secondaryText }]}>
              Pick up to 3. Subscriptions with their own reminders keep them
            </Text>
          </View>
          <NotificationsReminderOffsetsChips
            selected={reminderOffsets}
            disabled={saving}
            onChange={onChangeOffsets}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  textContainer: { flex: 1 },
  rowTitle: { ...Typography.bodyMedium },
  sectionTitle: { ...Typography.smallMedium },
  rowDescription: {
    ...Typography.small,
  },
  divider: { height: StyleSheet.hairlineWidth },
  detailsContainer: {
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerRow: { gap: 4 },
});
