import { useThemeColors } from "@/hooks/use-theme-colors";
import { Button, Host, Image } from "@expo/ui/swift-ui";
import {
  background,
  buttonStyle,
  clipShape,
  foregroundStyle,
  padding,
} from "@expo/ui/swift-ui/modifiers";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { router } from "expo-router";

export default function NotificationBellBtn() {
  const { scheme, colors } = useThemeColors();
  return (
    <Host colorScheme={scheme} matchContents>
      <Button
        onPress={() => router.push("/(home)/Notifications")}
        modifiers={[
          clipShape("circle"),
          buttonStyle(isLiquidGlassAvailable() ? "glass" : "bordered"),
          background("transparent"),
        ]}
      >
        <Image
          systemName="bell"
          size={20}
          modifiers={[
            clipShape("circle"),
            foregroundStyle(colors.text),
            padding({ vertical: 6, horizontal: 0 }),
          ]}
        />
      </Button>
    </Host>
  );
}
