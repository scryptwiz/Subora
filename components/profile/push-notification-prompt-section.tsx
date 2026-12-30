import { useNotificationPermission } from "@/contexts/notification-permission-context";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export function PushNotificationPromptSection() {
  const { colors } = useThemeColors();
  const {
    permissionStatus,
    refresh,
    requestPermission,
    openSystemSettings,
    showEnableNotificationsCue,
  } = useNotificationPermission();
  const [busy, setBusy] = useState(false);

  useFocusEffect(
    useCallback(() => {
      void refresh();
    }, [refresh]),
  );

  const onPrimaryPress = async () => {
    setBusy(true);
    try {
      if (permissionStatus === "denied") {
        openSystemSettings();
      } else {
        await requestPermission();
      }
    } finally {
      setBusy(false);
    }
  };

  const primaryLabel =
    permissionStatus === "denied"
      ? "Open system settings"
      : "Allow notifications";
  const subtitle =
    permissionStatus === "denied"
      ? "Notifications were turned off. Open Settings, tap Notifications, and turn them on for Subora."
      : "Get renewal reminders on this device. You can change this anytime in Settings.";

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.mutedText }]}>
        Push notifications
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
        <View style={styles.cardContent}>
          <View style={styles.row}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: colors.tertiaryBackground },
              ]}
            >
              <Feather name="bell" size={18} color={colors.secondaryText} />
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: colors.text }]}>
                Enable notifications
              </Text>
              <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
                {subtitle}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={() => void onPrimaryPress()}
            disabled={busy}
            accessibilityRole="button"
            accessibilityLabel={primaryLabel}
            style={[
              styles.button,
              { backgroundColor: colors.tertiaryBackground },
            ]}
          >
            {busy ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <Text style={[styles.buttonText, { color: colors.text }]}>
                {primaryLabel}
              </Text>
            )}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  sectionTitle: {
    paddingHorizontal: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardContent: { gap: 12, padding: 16 },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconContainer: {
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  textContainer: { minWidth: 0, flex: 1 },
  title: { ...Typography.bodyMedium },
  subtitle: { marginTop: 4, ...Typography.small },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    paddingVertical: 12,
  },
  buttonText: { ...Typography.bodyMedium },
});
