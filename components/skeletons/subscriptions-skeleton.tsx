import { useThemeColors } from "@/hooks/use-theme-colors";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SkeletonBlock } from "./skeleton-block";

export function SubscriptionsSkeleton() {
  const insets = useSafeAreaInsets();
  const { colors } = useThemeColors();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingBottom: 8,
          paddingTop: insets.top + 16,
        }}
      >
        <View className="flex-row items-center justify-between">
          <View className="gap-2">
            <SkeletonBlock className="h-3 w-20 rounded-full" />
            <SkeletonBlock className="h-7 w-44 rounded-md" />
          </View>
          <SkeletonBlock className="h-11 w-11 rounded-xl" />
        </View>

        <SkeletonBlock className="mt-5 h-12 w-full rounded-xl" />

        <View className="mt-4 flex-row gap-2">
          <SkeletonBlock className="h-9 w-16 rounded-lg" />
          <SkeletonBlock className="h-9 w-20 rounded-lg" />
          <SkeletonBlock className="h-9 w-20 rounded-lg" />
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: insets.bottom + 32 + 12,
          gap: 10,
        }}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <SubscriptionRowSkeleton key={i} />
        ))}
      </ScrollView>
    </View>
  );
}

function SubscriptionRowSkeleton() {
  const { colors } = useThemeColors();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.separator,
        backgroundColor: colors.secondaryBackground,
        paddingHorizontal: 16,
        paddingVertical: 16,
      }}
    >
      <SkeletonBlock className="h-12 w-12 rounded-xl" />
      <View className="flex-1 gap-2">
        <SkeletonBlock className="h-4 w-36 rounded-md" />
        <SkeletonBlock className="h-3 w-24 rounded-full" />
      </View>
      <View className="items-end gap-2">
        <SkeletonBlock className="h-4 w-16 rounded-md" />
        <SkeletonBlock className="h-3 w-12 rounded-full" />
      </View>
    </View>
  );
}
