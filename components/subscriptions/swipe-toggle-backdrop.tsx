import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { StyleSheet, Text } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";

type Props = {
  translateX: SharedValue<number>;
  active: boolean;
  threshold: number;
};

/** Revealed on the left edge while a row is swiped right. */
export function SwipeToggleBackdrop({ translateX, active, threshold }: Props) {
  const { colors } = useThemeColors();
  const foreground = active ? colors.background : colors.onAccent;

  const backdropStyle = useAnimatedStyle(() => {
    const drag = Math.max(0, translateX.value);
    return { width: drag, opacity: drag > 0.5 ? 1 : 0 };
  });

  const contentStyle = useAnimatedStyle(() => {
    const drag = Math.max(0, translateX.value);
    return {
      opacity: interpolate(
        drag,
        [threshold * 0.4, threshold * 0.8],
        [0, 1],
        Extrapolation.CLAMP,
      ),
      transform: [
        {
          scale: interpolate(
            drag,
            [0, threshold],
            [0.8, 1],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.backdrop,
        { backgroundColor: active ? colors.secondaryText : colors.accent },
        backdropStyle,
      ]}
    >
      <Animated.View style={[styles.content, contentStyle]}>
        <Feather
          name={active ? "pause-circle" : "play-circle"}
          size={22}
          color={foreground}
        />
        <Text numberOfLines={1} style={[styles.label, { color: foreground }]}>
          {active ? "Deactivate" : "Reactivate"}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    width: 88,
    alignItems: "center",
    gap: 4,
  },
  label: { ...Typography.captionMedium },
});
