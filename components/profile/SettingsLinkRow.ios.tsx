import { useThemeColors } from "@/hooks/use-theme-colors";
import {
  Button,
  HStack,
  Spacer,
  Image as SwiftUIImage,
  Text,
} from "@expo/ui/swift-ui";
import {
  buttonStyle,
  foregroundStyle,
  imageScale,
} from "@expo/ui/swift-ui/modifiers";
import type { SFSymbol } from "sf-symbols-typescript";

type Props = {
  systemName: SFSymbol;
  title: string;
  onPress?: () => void;
  danger?: boolean;
  showChevron?: boolean;
};

export function SettingsLinkRow({
  systemName,
  title,
  onPress,
  danger,
  showChevron = true,
}: Props) {
  const { colors } = useThemeColors();
  const iconColor = danger ? colors.danger : colors.secondaryText;
  const titleColor = danger ? colors.danger : colors.text;

  return (
    <Button onPress={onPress ?? (() => {})} modifiers={[buttonStyle("plain")]}>
      <HStack spacing={12}>
        <SwiftUIImage
          systemName={systemName}
          size={22}
          modifiers={[foregroundStyle(iconColor), imageScale("small")]}
        />
        <Text modifiers={[foregroundStyle(titleColor)]}>{title}</Text>
        {showChevron ? (
          <>
            <Spacer />
            <SwiftUIImage
              systemName="chevron.right"
              size={16}
              modifiers={[
                foregroundStyle(colors.secondaryText),
                imageScale("small"),
              ]}
            />
          </>
        ) : null}
      </HStack>
    </Button>
  );
}
