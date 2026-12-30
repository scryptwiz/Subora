import { CurrencyPickerModal } from "@/components/profile/CurrencyPicker.tsx";
import { DeleteAccountModal } from "@/components/profile/DeleteAcountModal.tsx";
import { EditProfileModal } from "@/components/profile/EditProfileModal";
import { ExportDataModal } from "@/components/profile/ExportDataModal";
import ProfileImage from "@/components/profile/ProfileImage";
import { PushNotificationPromptSection } from "@/components/profile/push-notification-prompt-section";
import { ScrollRevealTopChrome } from "@/components/scroll-reveal-top-chrome";
import { SettingsRow } from "@/components/settings/SettingsRow";
import { SectionCard } from "@/components/settings/SettingsSectionCard";
import { getCurrencyOption } from "@/constants/currencies";
import { usePreferences } from "@/contexts/preferences-context";
import { useProfileActions } from "@/hooks/use-profile-actions";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { profileDisplayName } from "@/lib/profile-display-name";
import { Typography } from "@/theme/typography";
import { useUser } from "@clerk/expo";
import Constants from "expo-constants";
import { Stack, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { user } = useUser();
  const { colors } = useThemeColors();
  const [scrollY] = useState(() => new Animated.Value(0));

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
    },
  );

  const displayName = profileDisplayName(user);
  const email = user?.primaryEmailAddress?.emailAddress ?? "—";

  const {
    displayCurrency,
    loading: prefsLoading,
    setDisplayCurrency,
  } = usePreferences();
  const [currencyPickerOpen, setCurrencyPickerOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [exportDataOpen, setExportDataOpen] = useState(false);

  const {
    deleting,
    deleteError,
    deleteOpen,
    setDeleteOpen,
    setDeleteError,
    handleDeleteAccount,
    confirmSignOut,
  } = useProfileActions();

  const currencySubtitle = prefsLoading
    ? "Loading…"
    : `${displayCurrency} · ${getCurrencyOption(displayCurrency).label}`;

  return (
    <Stack.Screen
      options={{
        title: "",
        headerShown: false,
        headerLargeTitle: true,
        headerTransparent: true,
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Animated.ScrollView
          style={styles.scrollView}
          contentContainerStyle={{
            paddingTop: insets.top + 16,
            paddingHorizontal: 20,
            paddingBottom: insets.bottom + 126,
            gap: 24,
          }}
          scrollEventThrottle={16}
          onScroll={onScroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Profile card */}
          <View
            style={[
              styles.profileCard,
              {
                borderColor: colors.separator,
                backgroundColor: colors.secondaryBackground,
              },
            ]}
          >
            <ProfileImage />
            <View style={styles.profileInfo}>
              <Text style={[styles.displayName, { color: colors.text }]}>
                {displayName}
              </Text>
              <Text style={[styles.email, { color: colors.secondaryText }]}>
                {email}
              </Text>
            </View>
          </View>

          <PushNotificationPromptSection />

          {/* Account section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedText }]}>
              Account
            </Text>
            <SectionCard>
              <SettingsRow
                icon="user"
                title="Edit profile"
                subtitle="Username, name, and photo"
                onPress={() => setEditProfileOpen(true)}
              />
              <SettingsRow
                icon="bell"
                title="Reminders"
                subtitle="Renewal alerts"
                onPress={() => router.push("/(home)/Notifications")}
              />
            </SectionCard>
          </View>

          {/* Preferences section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedText }]}>
              Preferences
            </Text>
            <SectionCard>
              <SettingsRow
                icon="dollar-sign"
                title="Currency"
                subtitle={currencySubtitle}
                onPress={() => setCurrencyPickerOpen(true)}
              />
              <SettingsRow
                icon="download"
                title="Export data"
                subtitle="CSV for spreadsheets"
                onPress={() => setExportDataOpen(true)}
              />
            </SectionCard>
          </View>

          {/* Support */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.mutedText }]}>
              Support
            </Text>
            <SectionCard>
              <SettingsRow icon="help-circle" title="Help center" />
              <SettingsRow icon="shield" title="Privacy policy" />
              <SettingsRow icon="file-text" title="Terms of service" />
            </SectionCard>
          </View>

          {/* Sign out */}
          <SectionCard>
            <SettingsRow
              icon="log-out"
              title="Sign out"
              onPress={confirmSignOut}
              danger
            />
          </SectionCard>

          {/* Danger zone */}
          <View style={styles.section}>
            <Text style={[styles.dangerSectionTitle, { color: colors.danger }]}>
              Danger zone
            </Text>
            <SectionCard>
              <SettingsRow
                icon="trash-2"
                title="Delete account"
                subtitle="Permanently erase your data"
                onPress={() => router.push("/(home)/DeleteAccount")}
                danger
              />
            </SectionCard>
          </View>

          <Text style={[styles.versionText, { color: colors.mutedText }]}>
            Subora · v{Constants.expoConfig?.version ?? "1.0.0"}
          </Text>
        </Animated.ScrollView>

        <ScrollRevealTopChrome scrollY={scrollY} topInset={insets.top} />

        <CurrencyPickerModal
          visible={currencyPickerOpen}
          selectedCode={displayCurrency}
          onClose={() => setCurrencyPickerOpen(false)}
          onSelect={(code) => {
            void setDisplayCurrency(code).catch(() => {
              Alert.alert("Could not save", "Try again in a moment.");
            });
          }}
        />

        <EditProfileModal
          visible={editProfileOpen}
          onClose={() => setEditProfileOpen(false)}
        />

        <ExportDataModal
          visible={exportDataOpen}
          onClose={() => setExportDataOpen(false)}
        />

        <DeleteAccountModal
          visible={deleteOpen}
          email={user?.primaryEmailAddress?.emailAddress ?? undefined}
          deleting={deleting}
          error={deleteError}
          onClose={() => {
            if (deleting) return;
            setDeleteOpen(false);
          }}
          onConfirm={() => void handleDeleteAccount()}
        />
      </View>
    </Stack.Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 24,
  },
  profileInfo: {
    alignItems: "center",
  },
  displayName: {
    ...Typography.titleBold,
  },
  email: {
    marginTop: 4,
    ...Typography.base,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    paddingHorizontal: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  dangerSectionTitle: {
    paddingHorizontal: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
  versionText: {
    textAlign: "center",
    fontFamily: "Inter_400Regular",
    fontSize: 12,
  },
});
