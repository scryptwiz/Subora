import { useColorScheme as useSystemColorScheme } from "@/hooks/use-color-scheme";
import {
  palettes,
  resolveScheme,
  type ThemeColors,
  type ThemeScheme,
} from "@/theme/palette";

export function useThemeColors(): {
  scheme: ThemeScheme;
  colors: ThemeColors;
  isDark: boolean;
} {
  const scheme = resolveScheme(useSystemColorScheme());
  return {
    scheme,
    colors: palettes[scheme],
    isDark: scheme === "dark",
  };
}
