import { useNotificationPermission } from "@/contexts/notification-permission-context";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Entypo, Feather, FontAwesome } from "@expo/vector-icons";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Tabs, useRouter } from "expo-router";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TAB_HEIGHT = 68;
const TAB_ICON_SIZE = 22;
const FAB_ICON_SIZE = 22;

const isGlassAvailable = isLiquidGlassAvailable();

/** ─── Liquid-Glass NativeTabs (iOS 26+) ─────────────────────────── */
function LiquidGlassTabLayout() {
  const router = useRouter();
  return (
    <NativeTabs minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="index" accessibilityLabel="Home">
        <NativeTabs.Trigger.Label hidden>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="house.fill" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger
        name="subscriptions"
        accessibilityLabel="Subscriptions"
      >
        <NativeTabs.Trigger.Label hidden>
          Subscriptions
        </NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="list.bullet" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger
        name="create"
        accessibilityLabel="Add subscription"
        disabled
        listeners={{
          tabPress: () => {
            router.push("/(home)/NewSubscription");
          },
        }}
      >
        <NativeTabs.Trigger.Label hidden>Create</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="plus" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile" accessibilityLabel="Profile">
        <NativeTabs.Trigger.Label hidden>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="person.fill" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

/** ─── Classic custom tab bar (iOS < 26 / fallback) ──────────────── */
function ClassicTabLayout() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useThemeColors();
  const { showEnableNotificationsCue } = useNotificationPermission();

  const bottomInset = Math.max(insets.bottom, 10);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.mutedText,
          tabBarStyle: {
            ...styles.tabStyle,
            height: TAB_HEIGHT + bottomInset,
            paddingBottom: bottomInset,
            backgroundColor: colors.tabBar,
            borderTopColor: colors.hairline,
          },
          tabBarItemStyle: styles.tabItemStyle,
          tabBarIconStyle: { marginTop: 8 },
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <Entypo name="home" size={TAB_ICON_SIZE} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: "Add Subscription",
            tabBarButton: () => (
              <View style={styles.NewSubContainer}>
                <Pressable
                  onPress={() => router.push("/(home)/NewSubscription")}
                  accessibilityRole="button"
                  accessibilityLabel="Add subscription"
                  style={[styles.addSubBtn, { backgroundColor: colors.text }]}
                >
                  <Feather
                    name="plus"
                    size={FAB_ICON_SIZE}
                    color={colors.background}
                  />
                </Pressable>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <View style={styles.profileBtnContainer}>
                <FontAwesome name="user" size={TAB_ICON_SIZE} color={color} />
                {showEnableNotificationsCue ? (
                  <View
                    style={[
                      styles.notificationDot,
                      {
                        backgroundColor: colors.danger,
                        borderColor: colors.background,
                      },
                    ]}
                    accessibilityLabel="Notifications are off"
                  />
                ) : null}
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="subscriptions"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </View>
  );
}

/** ─── Layout export ─────────────────────────────────────────────── */
export default function TabsLayout() {
  if (isGlassAvailable) {
    return <LiquidGlassTabLayout />;
  }
  return <ClassicTabLayout />;
}

const styles = StyleSheet.create({
  tabStyle: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderRadius: 0,
    paddingTop: 8,
    paddingHorizontal: 0,
    elevation: 0,
  },
  tabItemStyle: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  NewSubContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  addSubBtn: {
    height: 56,
    width: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    marginTop: -20,
  },
  profileBtnContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notificationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: "absolute",
    top: 2,
    right: -4,
    borderWidth: 2,
  },
});
