import { Platform } from "react-native";
import { palettes } from "@/theme/palette";

export const Colors = {
  light: {
    text: palettes.light.text,
    background: palettes.light.background,
    tint: palettes.light.accent,
    icon: palettes.light.mutedText,
    tabIconDefault: palettes.light.mutedText,
    tabIconSelected: palettes.light.text,
  },
  dark: {
    text: palettes.dark.text,
    background: palettes.dark.background,
    tint: palettes.dark.accent,
    icon: palettes.dark.mutedText,
    tabIconDefault: palettes.dark.mutedText,
    tabIconSelected: palettes.dark.text,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
