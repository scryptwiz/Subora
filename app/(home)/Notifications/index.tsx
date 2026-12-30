import { NotificationsPermissionBanner } from "@/components/notifications/notifications-permission-banner";
import { NotificationsPrefsSection } from "@/components/notifications/notifications-prefs-section";
import { NotificationsPrefsSkeleton } from "@/components/skeletons/notifications-prefs-skeleton";
import { usePreferences } from "@/contexts/preferences-context";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useThemeColors();
  const {
    notificationsEnabled,
    reminderOffsets,
    setNotificationsEnabled,
    setReminderOffsets,
    loading,
  } = usePreferences();
  const [saving, setSaving] = useState(false);

  const onToggleMaster = useCallback(
    async (value: boolean) => {
      setSaving(true);
      try {
        await setNotificationsEnabled(value);
      } catch {
        Alert.alert("Could not save", "Try again in a moment.");
      } finally {
        setSaving(false);
      }
    },
    [setNotificationsEnabled],
  );

  const onChangeOffsets = useCallback(
    async (next: number[]) => {
      setSaving(true);
      try {
        await setReminderOffsets(next);
      } catch {
        Alert.alert("Could not save", "Try again in a moment.");
      } finally {
        setSaving(false);
      }
    },
    [setReminderOffsets],
  );

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, backgroundColor: colors.background },
      ]}
    >
      <View
        style={[styles.headerContainer, { borderBottomColor: colors.hairline }]}
      >
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={12}
          style={styles.backButton}
        >
          <Feather
            name="arrow-left"
            size={22}
            color={colors.text}
          />
        </Pressable>
        <Text style={[styles.headerText, { color: colors.text }]}>
          Notifications
        </Text>
      </View>

      <ScrollView
        className="flex-1 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom + 24, gap: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.descriptionText, { color: colors.secondaryText }]}>
          Subora reminds you before your subscriptions renew based on the
          renewal dates you save. Reminders are sent once per day (UTC) using
          your default lead times below (up to three).
        </Text>

        <NotificationsPermissionBanner />

        {loading ? (
          <NotificationsPrefsSkeleton />
        ) : (
          <NotificationsPrefsSection
            notificationsEnabled={notificationsEnabled}
            reminderOffsets={reminderOffsets}
            saving={saving}
            onToggleMaster={onToggleMaster}
            onChangeOffsets={onChangeOffsets}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  backButton: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    ...Typography.titleBold,
  },
  descriptionText: {
    ...Typography.small,
  },
});
