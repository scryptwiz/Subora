import { useThemeColors } from "@/hooks/use-theme-colors";
import { StyleSheet, View } from "react-native";
import { SkeletonBlock } from "./skeleton-block";

export function NotificationsPrefsSkeleton() {
  const { colors } = useThemeColors();

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
      ]}
    >
      <View style={styles.row}>
        <SkeletonBlock style={styles.titleSkeleton} />
        <SkeletonBlock style={styles.switchSkeleton} />
      </View>
      <View style={[styles.divider, { backgroundColor: colors.separator }]} />
      <View style={styles.detailsContainer}>
        <View style={styles.headerRow}>
          <SkeletonBlock style={styles.sectionTitleSkeleton} />
          <SkeletonBlock style={styles.helperSkeleton} />
        </View>
        <View style={styles.chipsContainer}>
          <SkeletonBlock style={styles.chipSkeleton} />
          <SkeletonBlock style={[styles.chipSkeleton, { width: 64 }]} />
          <SkeletonBlock style={[styles.chipSkeleton, { width: 72 }]} />
          <SkeletonBlock style={[styles.chipSkeleton, { width: 68 }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  titleSkeleton: { height: 16, width: 148, borderRadius: 4 },
  switchSkeleton: { height: 32, width: 52, borderRadius: 16 },
  divider: { height: StyleSheet.hairlineWidth },
  detailsContainer: {
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerRow: { gap: 4 },
  sectionTitleSkeleton: { height: 14, width: 132, borderRadius: 4 },
  helperSkeleton: { height: 14, width: 72, borderRadius: 4 },
  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chipSkeleton: { height: 36, width: 76, borderRadius: 8 },
});
