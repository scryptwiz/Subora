export type ThemeScheme = "light" | "dark";

export type ThemeColors = {
  background: string;
  secondaryBackground: string;
  tertiaryBackground: string;
  raised: string;
  text: string;
  secondaryText: string;
  mutedText: string;
  separator: string;
  hairline: string;
  link: string;
  accent: string;
  onAccent: string;
  danger: string;
  dangerMuted: string;
  positive: string;
  overlay: string;
  tabBar: string;
};

export const palettes: Record<ThemeScheme, ThemeColors> = {
  light: {
    background: "#fafafa",
    secondaryBackground: "#ffffff",
    tertiaryBackground: "#f4f4f5",
    raised: "#f4f4f5",
    text: "#171717",
    secondaryText: "#525252",
    mutedText: "#737373",
    separator: "rgba(23, 23, 23, 0.10)",
    hairline: "rgba(23, 23, 23, 0.08)",
    link: "#171717",
    accent: "#1f4d38",
    onAccent: "#ffffff",
    danger: "#dc2626",
    dangerMuted: "rgba(220, 38, 38, 0.10)",
    positive: "#16a34a",
    overlay: "rgba(23, 23, 23, 0.40)",
    tabBar: "#fafafa",
  },
  dark: {
    background: "#141415",
    secondaryBackground: "#19191b",
    tertiaryBackground: "#232325",
    raised: "#232325",
    text: "#ededed",
    secondaryText: "#a1a1a6",
    mutedText: "#85858b",
    separator: "rgba(237, 237, 237, 0.10)",
    hairline: "rgba(237, 237, 237, 0.08)",
    link: "#ededed",
    accent: "#4cc38a",
    onAccent: "#141415",
    danger: "#e5484d",
    dangerMuted: "rgba(229, 72, 77, 0.14)",
    positive: "#4cc38a",
    overlay: "rgba(0, 0, 0, 0.50)",
    tabBar: "#141415",
  },
};

export function resolveScheme(
  scheme: string | null | undefined,
): ThemeScheme {
  return scheme === "dark" ? "dark" : "light";
}
