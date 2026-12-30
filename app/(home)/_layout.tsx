import { NotificationPermissionProvider } from "@/contexts/notification-permission-context";
import { PreferencesProvider } from "@/contexts/preferences-context";
import { SubscriptionsProvider } from "@/contexts/subscriptions-context";
import { usePushRegistration } from "@/hooks/use-push-registration";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useAuth } from "@clerk/expo";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Redirect, Stack } from "expo-router";
import { Platform } from "react-native";

function PushTokenRegistration() {
  usePushRegistration();
  return null;
}

export default function Layout() {
  const { isSignedIn, isLoaded } = useAuth();
  const { colors } = useThemeColors();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <PreferencesProvider>
      <NotificationPermissionProvider>
        <SubscriptionsProvider>
          <PushTokenRegistration />
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen
              name="(tabs)"
              options={{
                title: "",
                contentStyle: {
                  backgroundColor: colors.background,
                },
              }}
            />
            <Stack.Screen
              name="NewSubscription"
              options={{
                headerShown: Platform.OS === "ios",
                headerLargeTitle: true,
                headerTransparent: isLiquidGlassAvailable(),
                headerTintColor: colors.text,
                headerTitleStyle: { color: colors.text },
                headerLargeTitleStyle: { color: colors.text },
                title: "Add subscription",
                presentation: "formSheet",
                animation: "slide_from_bottom",
              }}
            />
            <Stack.Screen
              name="DeleteAccount"
              options={{
                title: "",
                headerTintColor: colors.text,
                headerTitleStyle: { color: colors.text },
                headerLargeTitleStyle: { color: colors.text },
                headerLargeTitle: true,
                presentation: "formSheet",
                animation: "slide_from_bottom",
              }}
            />
            <Stack.Screen
              name="import-subscriptions-from-pdf"
              options={{
                presentation: "modal",
                animation: "slide_from_bottom",
              }}
            />
            <Stack.Screen name="Notifications" />
          </Stack>
        </SubscriptionsProvider>
      </NotificationPermissionProvider>
    </PreferencesProvider>
  );
}
