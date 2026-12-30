import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function NotificationsPermissionBanner() {
  const { colors } = useThemeColors();
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    void Notifications.getPermissionsAsync().then(({ status: s }) =>
      setStatus(s),
    );
  }, []);

  if (status !== "denied") return null;

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
      ]}
    >
      <Text style={[styles.header, { color: colors.text }]}>
        Notifications are off
      </Text>
      <Text style={[styles.description, { color: colors.secondaryText }]}>
        Enable alerts in system Settings so Subora can remind you before
        renewals
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  header: {
    ...Typography.smallMedium,
  },
  description: {
    marginTop: 4,
    ...Typography.caption,
  },
});
