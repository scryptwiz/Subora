import { SubscriptionLogo } from "@/components/subscriptions/subscription-logo";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { BrandPreset } from "@/lib/brand-presets";
import { Pressable } from "@/components/ui/pressable";
import { Text, View } from "react-native";

type Props = {
  suggestions: BrandPreset[];
  onSelect: (preset: BrandPreset) => void;
  show: boolean;
};

export function PresetChips({ suggestions, onSelect, show }: Props) {
  const { colors } = useThemeColors();
  if (!show || suggestions.length === 0) return null;

  return (
    <View style={{ gap: 8 }}>
      <Text
        style={{
          fontFamily: "Inter_400Regular",
          fontSize: 12,
          color: colors.mutedText,
        }}
      >
        Suggestions
      </Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
        {suggestions.map((preset) => (
          <Pressable
            key={`${preset.name}-${preset.domain}`}
            onPress={() => onSelect(preset)}
            style={({ pressed }) => [
              {
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: colors.separator,
                backgroundColor: colors.secondaryBackground,
                paddingVertical: 6,
                paddingLeft: 6,
                paddingRight: 12,
              },
              pressed ? { opacity: 0.85 } : undefined,
            ]}
          >
            <SubscriptionLogo
              name={preset.name}
              domain={preset.domain}
              iconSlug={preset.iconSlug}
              tint={preset.brandColor}
              size={26}
            />
            <Text
              style={{
                fontFamily: "Inter_500Medium",
                fontSize: 14,
                color: colors.text,
              }}
            >
              {preset.name}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
