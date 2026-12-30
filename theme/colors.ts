import { Appearance, type ColorValue } from "react-native";
import { palettes, resolveScheme, type ThemeColors } from "./palette";

export type SystemColorKey = keyof ThemeColors;

export function getThemeColors(
  scheme?: string | null,
): ThemeColors {
  return palettes[resolveScheme(scheme ?? Appearance.getColorScheme())];
}

export function getNativeDefault(key: SystemColorKey): ColorValue {
  return getThemeColors()[key];
}

export const Colors = palettes.dark;
