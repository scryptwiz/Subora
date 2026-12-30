import { useThemeColors } from "@/hooks/use-theme-colors";
import { Text, View } from "react-native";

export default function DeleteAccount() {
  const { colors } = useThemeColors();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background, padding: 24 }}>
      <Text
        style={{
          fontFamily: "Inter_500Medium",
          fontSize: 20,
          color: colors.text,
        }}
      >
        Delete account
      </Text>
    </View>
  );
}
