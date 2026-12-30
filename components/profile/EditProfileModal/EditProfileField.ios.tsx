import { useThemeColors } from "@/hooks/use-theme-colors";
import {
  Text,
  TextField,
  useNativeState,
  VStack,
  ZStack,
} from "@expo/ui/swift-ui";
import {
  background,
  cornerRadius,
  font,
  foregroundStyle,
  padding,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  label: string;
  placeholder: string;
  text: ReturnType<typeof useNativeState<string>>;
  onTextChange: (value: string) => void;
};

export function EditProfileField({
  label,
  placeholder,
  text,
  onTextChange,
}: Props) {
  const { colors } = useThemeColors();

  return (
    <VStack spacing={8} alignment="leading">
      <Text
        modifiers={[
          font({ size: 12 }),
          foregroundStyle(colors.secondaryText),
        ]}
      >
        {label}
      </Text>
      <ZStack
        modifiers={[
          background(colors.secondaryBackground),
          cornerRadius(16),
        ]}
      >
        <TextField
          placeholder={placeholder}
          text={text}
          onTextChange={onTextChange}
          modifiers={[
            font({ size: 16 }),
            foregroundStyle(colors.text),
            padding({ horizontal: 14, vertical: 12 }),
          ]}
        />
      </ZStack>
    </VStack>
  );
}
