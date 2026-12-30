import { FilterOption } from "@/app/(home)/(tabs)/subscriptions";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Pressable, StyleSheet, Text } from "react-native";

export type Filter = "all" | "active" | "paused";

export interface FilterPillProps {
  active: Filter;
  options: FilterOption[];
  onFilter: (filter: Filter) => void;
}

export default function FilterPill({
  active,
  options,
  onFilter,
}: FilterPillProps) {
  const { colors } = useThemeColors();

  return (
    <>
      {options.map((f) => {
        const activeOption = active === f.id;
        return (
          <Pressable
            key={f.id}
            onPress={() => onFilter(f.id)}
            style={[
              styles.pill,
              {
                borderColor: activeOption ? colors.text : colors.separator,
                backgroundColor: activeOption
                  ? colors.text
                  : colors.secondaryBackground,
              },
            ]}
          >
            <Text
              style={[
                styles.text,
                { color: activeOption ? colors.background : colors.secondaryText },
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 8,
    paddingHorizontal: 12,
    minHeight: 36,
    justifyContent: "center",
  },
  text: {
    ...Typography.captionMedium,
  },
});
