import { useThemeColors } from "@/hooks/use-theme-colors";
import { useEffect, useRef } from "react";
import { Animated, type ViewStyle } from "react-native";

type Props = {
  className?: string;
  style?: ViewStyle | ViewStyle[];
};

export function SkeletonBlock({ className, style }: Props) {
  const { colors } = useThemeColors();
  const opacity = useRef(new Animated.Value(0.55)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.55,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      className={className}
      style={[
        { opacity, backgroundColor: colors.tertiaryBackground },
        style as ViewStyle,
      ]}
    />
  );
}
