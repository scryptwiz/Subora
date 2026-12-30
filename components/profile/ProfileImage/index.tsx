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
        key={imageUrl}
        source={{ uri: imageUrl }}
        style={{ width: 88, height: 88, borderRadius: 44 }}
        contentFit="cover"
        recyclingKey={imageUrl}
      />
    );
  }

  return (
    <View
      style={{
        width: 88,
        height: 88,
        borderRadius: 44,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.tertiaryBackground,
      }}
    >
      <Text
        style={{
          fontFamily: FontFamilies.medium,
          fontSize: 28,
          color: colors.text,
        }}
      >
        {initials(displayName)}
      </Text>
    </View>
  );
}
