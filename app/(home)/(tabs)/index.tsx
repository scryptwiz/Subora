import { dashboardStyles as styles } from "@/components/dashboard/dashboard-styles";
import NotificationBellBtn from "@/components/NotificationBellBtn";
import { SwipeableSubscriptionRow } from "@/components/subscriptions/swipeable-subscription-row";
import { usePreferences } from "@/contexts/preferences-context";
import { useSubscriptions } from "@/contexts/subscriptions-context";
import { useConvertedSpendTotals } from "@/hooks/use-converted-totals";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useToggleSubscriptionActive } from "@/hooks/use-toggle-subscription-active";
import { formatSpendLabelForPeriod } from "@/lib/spend-by-period";
import { Feather } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useMemo, useRef } from "react";
import { Alert, Animated, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScrollRevealTopChrome } from "../../../components/scroll-reveal-top-chrome";
import { DashboardSkeleton } from "../../../components/skeletons/dashboard-skeleton";
import { StatCard } from "../../../components/subscriptions/stat-card";
import { type Subscription } from "../../../lib/subscriptions";

const TODAY_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useThemeColors();
  const {
    subscriptions: subs,
    loading: subsLoading,
    error,
    deleteSubscription,
  } = useSubscriptions();
  const toggleActive = useToggleSubscriptionActive();
  const { displayCurrency, loading: prefsLoading } = usePreferences();
  const converted = useConvertedSpendTotals();
  const initializing = subsLoading || prefsLoading || !converted.fxAttempted;
  const scrollY = useRef(new Animated.Value(0)).current;
  const todayLabel = useMemo(() => TODAY_FORMATTER.format(new Date()), []);

  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    { useNativeDriver: false },
  );

  const monthSpend = useMemo(() => {
    const now = new Date();
    return formatSpendLabelForPeriod(
      subs,
      "month",
      displayCurrency,
      converted.snapshot,
      now,
    );
  }, [subs, displayCurrency, converted.snapshot]);

  const yearSpend = useMemo(() => {
    const now = new Date();
    return formatSpendLabelForPeriod(
      subs,
      "year",
      displayCurrency,
      converted.snapshot,
      now,
    );
  }, [subs, displayCurrency, converted.snapshot]);

  const upcoming = useMemo(
    () =>
      [...subs]
        .filter((s) => s.active)
        .sort(
          (a, b) =>
            new Date(a.nextRenewal).getTime() -
            new Date(b.nextRenewal).getTime(),
        )
        .slice(0, 5),
    [subs],
  );

  const activeCount = subs.filter((s) => s.active).length;

  const handleDelete = (sub: Subscription, cancel: () => void) => {
    Alert.alert(
      `Delete ${sub.name}?`,
      "This will remove the subscription from your tracker. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel", onPress: cancel },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteSubscription(sub.id);
            } catch (e) {
              const message =
                e instanceof Error ? e.message : "Could not delete.";
              Alert.alert("Delete failed", message);
              cancel();
            }
          },
        },
      ],
      { onDismiss: cancel },
    );
  };

  if (initializing) {
    return <DashboardSkeleton />;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 32,
          gap: 24,
        }}
        scrollEventThrottle={16}
        onScroll={onScroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerRow}>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.todayLabel, { color: colors.secondaryText }]}>
              {todayLabel}
            </Text>
            <Text style={[styles.titleText, { color: colors.text }]}>
              This month
            </Text>
          </View>
          <NotificationBellBtn />
        </View>

        {error ? (
          <Text
            style={[
              styles.errorText,
              {
                borderColor: colors.danger,
                backgroundColor: colors.dangerMuted,
                color: colors.danger,
              },
            ]}
          >
            {error}
          </Text>
        ) : null}

        <View
          style={[
            styles.mainCard,
            {
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
        >
          <Text style={[styles.cardLabel, { color: colors.secondaryText }]}>
            Spend this month
          </Text>
          <View style={styles.cardSpendRow}>
            <Text style={[styles.cardSpendText, { color: colors.text }]}>
              {monthSpend}
            </Text>
            <Text style={[styles.cardSpendPeriod, { color: colors.secondaryText }]}>
              /mo
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <StatCard label="Active" value={String(activeCount)} caption="services" />
          <StatCard label="Per year" value={yearSpend} caption="at this pace" />
        </View>

        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Upcoming
            </Text>
            <Link href="/(home)/(tabs)/subscriptions" asChild>
              <Pressable hitSlop={8}>
                <Text style={[styles.showAllText, { color: colors.secondaryText }]}>
                  Show all
                </Text>
              </Pressable>
            </Link>
          </View>
          <View style={styles.upcomingList}>
            {upcoming.length === 0 ? (
              <Text
                style={[
                  styles.emptyText,
                  {
                    borderColor: colors.separator,
                    backgroundColor: colors.secondaryBackground,
                    color: colors.secondaryText,
                  },
                ]}
              >
                No upcoming renewals. Add a subscription to see it here.
              </Text>
            ) : (
              upcoming.map((sub) => (
                <SwipeableSubscriptionRow
                  key={sub.id}
                  subscription={sub}
                  variant="history"
                  onPress={() =>
                    router.push({
                      pathname: "/(home)/add-subscription",
                      params: { id: sub.id },
                    })
                  }
                  onToggleActive={() => toggleActive(sub)}
                  onDelete={(cancel) => handleDelete(sub, cancel)}
                />
              ))
            )}
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/(home)/NewSubscription")}
          style={[
            styles.addButton,
            {
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
        >
          <Feather name="plus" size={18} color={colors.secondaryText} />
          <Text style={[styles.addButtonText, { color: colors.secondaryText }]}>
            Add a subscription
          </Text>
        </Pressable>
      </Animated.ScrollView>

      <ScrollRevealTopChrome scrollY={scrollY} topInset={insets.top} />
    </View>
  );
}
