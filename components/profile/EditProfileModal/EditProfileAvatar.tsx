import { useThemeColors } from "@/hooks/use-theme-colors";
import { initials } from "@/lib/logo";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  previewUri: string | null;
  displayName: string;
  onPress: () => void;
};

export function EditProfileAvatar({ previewUri, displayName, onPress }: Props) {
  const { colors } = useThemeColors();

  return (
    <View style={styles.avatarSection}>
      <Pressable onPress={onPress} accessibilityLabel="Change profile photo">
        {previewUri ? (
          <Image
            key={previewUri}
            source={{ uri: previewUri }}
            style={styles.avatarImage}
            contentFit="cover"
          />
        ) : (
          <View
            style={[
              styles.avatarFallback,
              { backgroundColor: colors.tertiaryBackground },
            ]}
          >
            <Text style={[styles.avatarFallbackText, { color: colors.text }]}>
              {initials(displayName)}
            </Text>
          </View>
        )}
        <View style={styles.changePhotoRow}>
          <Feather name="camera" size={16} color={colors.secondaryText} />
          <Text style={[styles.changePhotoText, { color: colors.secondaryText }]}>
            Change photo
          </Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  avatarSection: {
    alignItems: "center",
    gap: 16,
  },
  avatarImage: {
    width: 112,
    height: 112,
    borderRadius: 56,
  },
  avatarFallback: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarFallbackText: {
    ...Typography.titleBold,
    fontSize: 32,
  },
  changePhotoRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  changePhotoText: {
    ...Typography.smallMedium,
  },
});
