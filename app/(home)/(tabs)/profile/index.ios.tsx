import CurrencyPicker from "@/components/profile/CurrencyPicker.tsx/index.ios";
import { DeleteAccountModalIOS } from "@/components/profile/DeleteAcountModal.tsx/index.ios";
import { EditProfileModal } from "@/components/profile/EditProfileModal";
import { ExportDataModal } from "@/components/profile/ExportDataModal";
import ProfileImage from "@/components/profile/ProfileImage";
import { SettingsLinkRow } from "@/components/profile/SettingsLinkRow.ios";
import { useProfileActions } from "@/hooks/use-profile-actions";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { profileDisplayName } from "@/lib/profile-display-name";
import { useUser } from "@clerk/expo";
import {
  Button,
  Form,
  Host,
  HStack,
  Section,
  Spacer,
  Image as SwiftUIImage,
  Text,
  VStack,
} from "@expo/ui/swift-ui";
import {
  background,
  buttonStyle,
  cornerRadius,
  font,
  foregroundStyle,
  frame,
  imageScale,
  listRowBackground,
  padding,
  scrollContentBackground,
  scrollIndicators,
} from "@expo/ui/swift-ui/modifiers";
import Constants from "expo-constants";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { router, Stack } from "expo-router";
import { useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreenIOS() {
  const { user } = useUser();
  const insets = useSafeAreaInsets();
  const { colors, scheme } = useThemeColors();
  const [exportDataOpen, setExportDataOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const displayName = profileDisplayName(user);
  const email = user?.primaryEmailAddress?.emailAddress ?? "—";

  const { confirmSignOut } = useProfileActions();

  return (
    <Stack.Screen
      options={{
        headerShown: true,
        headerLargeTitle: true,
        headerTransparent: isLiquidGlassAvailable(),
        headerTitleStyle: { color: colors.text },
        headerLargeTitleStyle: { color: colors.text },
        title: "Settings",
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Host colorScheme={scheme} style={{ flex: 1 }}>
        <Form
          modifiers={[
            scrollIndicators("hidden"),
            padding({ bottom: isLiquidGlassAvailable() ? 0 : insets.bottom }),
            scrollContentBackground("hidden"),
            background(colors.background),
          ]}
        >
          <Section>
            <Button
              onPress={() => setEditProfileOpen(true)}
              modifiers={[buttonStyle("plain")]}
            >
              <HStack alignment="center" spacing={16}>
                <HStack
                  modifiers={[
                    frame({ width: 60, height: 60 }),
                    cornerRadius(100),
                  ]}
                >
                  <ProfileImage />
                </HStack>
                <VStack alignment="leading" spacing={2}>
                  <Text
                    modifiers={[
                      font({ size: 22, weight: "medium" }),
                      foregroundStyle(colors.text),
                    ]}
                  >
                    {displayName}
                  </Text>
                  <Text modifiers={[foregroundStyle(colors.secondaryText)]}>
                    {email}
                  </Text>
                </VStack>
                <Spacer />
                <SwiftUIImage
                  systemName="chevron.right"
                  size={16}
                  modifiers={[
                    foregroundStyle(colors.secondaryText),
                    imageScale("small"),
                  ]}
                />
              </HStack>
            </Button>

            <CurrencyPicker />
          </Section>

          <Section>
            <SettingsLinkRow
              systemName="bell"
              title="Reminders"
              onPress={() => router.push("/(home)/Notifications")}
            />
            <SettingsLinkRow
              systemName="square.and.arrow.down"
              title="Export data"
              onPress={() => setExportDataOpen(true)}
            />
          </Section>

          <Section>
            <SettingsLinkRow systemName="questionmark.circle" title="Help center" />
            <SettingsLinkRow systemName="shield" title="Privacy policy" />
            <SettingsLinkRow systemName="doc.text" title="Terms of service" />
          </Section>

          <Section>
            <SettingsLinkRow
              systemName="rectangle.portrait.and.arrow.right"
              title="Sign out"
              onPress={confirmSignOut}
              danger
              showChevron={false}
            />
          </Section>

          <Section title="Danger zone">
            <SettingsLinkRow
              systemName="trash"
              title="Delete account"
              onPress={() => setDeleteOpen(true)}
              danger
              showChevron={false}
            />
          </Section>

          <Section
            modifiers={[
              listRowBackground("clear"),
              padding({ bottom: isLiquidGlassAvailable() ? 0 : 52 }),
            ]}
          >
            <HStack>
              <Spacer />
              <Text
                modifiers={[
                  font({ size: 12 }),
                  foregroundStyle(colors.mutedText),
                ]}
              >
                Subora · v{Constants.expoConfig?.version ?? "1.0.2"}
              </Text>
              <Spacer />
            </HStack>
          </Section>
        </Form>
        <ExportDataModal
          visible={exportDataOpen}
          onClose={() => setExportDataOpen(false)}
        />
        <DeleteAccountModalIOS
          email={email}
          visible={deleteOpen}
          onClose={() => setDeleteOpen(false)}
        />
        <EditProfileModal
          visible={editProfileOpen}
          onClose={() => setEditProfileOpen(false)}
        />
      </Host>
    </Stack.Screen>
  );
}
