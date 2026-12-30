import { useThemeColors } from "@/hooks/use-theme-colors";
import { BlurView } from "expo-blur";
import { Animated, Platform, StyleSheet, View } from "react-native";

export const SCROLL_REVEAL_START = 40;
export const SCROLL_REVEAL_END = 96;

type Props = {
  scrollY: Animated.Value;
  topInset: number;
  horizontalPadding?: number;
};

/** Frosted / solid strip that fades in while scrolling; never captures touches. */
export function ScrollRevealTopChrome({
  scrollY,
  topInset,
  horizontalPadding = 20,
}: Props) {
  const { colors, isDark } = useThemeColors();
  const opacity = scrollY.interpolate({
    inputRange: [SCROLL_REVEAL_START, SCROLL_REVEAL_END],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.chrome,
        {
          paddingTop: topInset + 10,
          paddingBottom: 10,
          paddingHorizontal: horizontalPadding,
          opacity,
          borderBottomColor: colors.hairline,
        },
      ]}
    >
      {Platform.OS === "ios" ? (
        <>
          <BlurView
            intensity={55}
            tint={isDark ? "dark" : "light"}
            style={StyleSheet.absoluteFill}
          />
          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: isDark ? "rgba(20,20,21,0.35)" : "rgba(250,250,250,0.45)" },
            ]}
          />
        </>
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: colors.background },
          ]}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  chrome: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    overflow: "hidden",
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
