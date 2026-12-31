import { SubscriptionsSkeleton } from "@/components/skeletons/subscriptions-skeleton";
import AddSubscriptionBtn from "@/components/subscriptions/AddSubscriptionBtn";
import EmptySubsState from "@/components/subscriptions/empty-subs-state";
import FilterPill, { Filter } from "@/components/subscriptions/FilterPill";
import { PeriodPill } from "@/components/subscriptions/PeriodPill";
import { SwipeableSubscriptionRow } from "@/components/subscriptions/swipeable-subscription-row";
import { usePreferences } from "@/contexts/preferences-context";
import { useSubscriptions } from "@/contexts/subscriptions-context";
import { useConvertedSpendTotals } from "@/hooks/use-converted-totals";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useToggleSubscriptionActive } from "@/hooks/use-toggle-subscription-active";
import {
  servicesSpendHeadline,
  type ServicesSpendPeriod,
} from "@/lib/services-spend-headline";
import { compareActiveThenRenewal, Subscription } from "@/lib/subscriptions";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface FilterOption {
  id: Filter;
  label: string;
}

export const FILTERS: FilterOption[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "paused", label: "Paused" },
];

export default function SubscriptionsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useThemeColors();
  const {
    subscriptions: subs,
    loading,
    error,
    deleteSubscription,
  } = useSubscriptions();
  const toggleActive = useToggleSubscriptionActive();
  const { loading: prefsLoading, displayCurrency } = usePreferences();
  const converted = useConvertedSpendTotals();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [spendPeriod, setSpendPeriod] = useState<ServicesSpendPeriod>("all");
  const initializing = loading || prefsLoading || !converted.fxAttempted;

  const spendHeadline = useMemo(
    () =>
      servicesSpendHeadline(
        subs,
        spendPeriod,
        displayCurrency,
        converted.snapshot,
        new Date(),
      ),
    [subs, spendPeriod, displayCurrency, converted.snapshot],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = subs.filter((s) => {
      if (spendPeriod !== "all" && s.billingCycle !== spendPeriod) return false;
      if (filter === "active" && !s.active) return false;
      if (filter === "paused" && s.active) return false;
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !(s.plan ?? "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
    return matches.sort(compareActiveThenRenewal);
  }, [subs, spendPeriod, filter, query]);

  const emptyReason = useMemo(() => {
    if (filtered.length > 0) return null;
    if (query.trim().length > 0) return "search" as const;
    if (subs.length === 0) return "none" as const;
    if (
      spendPeriod !== "all" &&
      !subs.some((s) => s.billingCycle === spendPeriod)
    )
      return "billing" as const;
    return "status" as const;
  }, [filtered.length, query, subs, spendPeriod]);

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
              Alert.alert(
                "Delete failed",
                e instanceof Error ? e.message : "Could not delete.",
              );
              cancel();
            }
          },
        },
      ],
      { onDismiss: cancel },
    );
  };

  if (initializing) return <SubscriptionsSkeleton />;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerLabel, { color: colors.secondaryText }]}>
              Services
            </Text>
            <Text style={[styles.headerAmount, { color: colors.text }]}>
              {spendHeadline.amount}
              <Text style={[styles.headerAmountSuffix, { color: colors.secondaryText }]}>
                {" "}
                {spendHeadline.suffix}
              </Text>
            </Text>
          </View>
          <AddSubscriptionBtn />
        </View>

        <View
          style={[
            styles.searchBar,
            {
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
        >
          <Feather name="search" size={18} color={colors.secondaryText} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search"
            placeholderTextColor={colors.mutedText}
            style={[styles.searchInput, { color: colors.text }]}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <Pressable hitSlop={8} onPress={() => setQuery("")}>
              <Feather name="x" size={18} color={colors.secondaryText} />
            </Pressable>
          )}
        </View>

        <View style={styles.filterContainer}>
          <View style={styles.filterRow}>
            <FilterPill active={filter} options={FILTERS} onFilter={setFilter} />
          </View>
          <PeriodPill
            value={spendPeriod}
            onChange={setSpendPeriod}
            options={["month", "year", "all"]}
          />
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: insets.bottom + 32,
          gap: 8,
        }}
        showsVerticalScrollIndicator={false}
      >
        {error ? (
          <Text
            style={[
              styles.error,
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

        {filtered.length === 0 ? (
          <EmptySubsState
            onAdd={() => router.push("/(home)/NewSubscription")}
            reason={emptyReason!}
            billingPeriod={spendPeriod}
          />
        ) : (
          filtered.map((sub) => (
            <SwipeableSubscriptionRow
              key={sub.id}
              subscription={sub}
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 8 },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  headerLabel: { ...Typography.caption },
  headerAmount: { ...Typography.titleBold, fontVariant: ["tabular-nums"] },
  headerAmountSuffix: { ...Typography.small },
  searchBar: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchInput: { flex: 1, ...Typography.input },
  error: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
    ...Typography.small,
  },
  filterContainer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  filterRow: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    minWidth: 0,
  },
});
