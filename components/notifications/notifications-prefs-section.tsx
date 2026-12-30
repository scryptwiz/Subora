import { NotificationsReminderOffsetsChips } from "@/components/notifications/notifications-reminder-offsets-chips";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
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
      <Text style={[styles.sectionHeader, { color: colors.mutedText }]}>
        Reminders
      </Text>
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
              Push and local alerts
            </Text>
            <Text style={[styles.rowDescription, { color: colors.secondaryText }]}>
              We also send a server reminder when your device is online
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
            <View style={styles.subHeader}>
              <Feather name="clock" size={16} color={colors.secondaryText} />
              <Text style={[styles.rowTitle, { color: colors.text }]}>
                Days before renewal
              </Text>
            </View>
            <Text style={[styles.rowDescription, { color: colors.secondaryText }]}>
              Default for subscriptions without their own reminder pattern. Pick
              up to 3. Server matching uses UTC; local alerts use device time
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
  sectionHeader: {
    paddingHorizontal: 4,
    ...Typography.caption,
  },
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
  rowDescription: {
    marginTop: 2,
    ...Typography.caption,
  },
  divider: { height: StyleSheet.hairlineWidth },
  detailsContainer: {
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  subHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerRow: { gap: 8 },
});
