import { useThemeColors } from "@/hooks/use-theme-colors";
import { initials } from "@/lib/logo";
import { profileDisplayName } from "@/lib/profile-display-name";
import { FontFamilies } from "@/theme/typography";
import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Text, View } from "react-native";

export default function ProfileImage() {
  const { user } = useUser();
  const { colors } = useThemeColors();
  const displayName = profileDisplayName(user);
  const imageUrl = user?.imageUrl;

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={{ width: 60, height: 60, borderRadius: 30 }}
        contentFit="cover"
      />
    );
  }

  return (
    <View
      style={{
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.tertiaryBackground,
      }}
    >
      <Text
        style={{
          fontFamily: FontFamilies.medium,
          fontSize: 18,
          color: colors.text,
        }}
      >
        {initials(displayName)}
      </Text>
    </View>
  );
}
