import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type AddSubscriptionHeaderProps = {
  isEditing: boolean;
  isValid: boolean;
  saving: boolean;
  onClose: () => void;
  onSave: () => void;
};

export function AddSubscriptionHeader({
  isEditing,
  isValid,
  saving,
  onClose,
  onSave,
}: AddSubscriptionHeaderProps) {
  const { colors } = useThemeColors();

  return (
    <View style={styles.headerContainer}>
      <Pressable
        onPress={onClose}
        accessibilityLabel="Close"
        style={[
          styles.backButton,
          {
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
          },
        ]}
      >
        <Feather name="x" size={18} color={colors.secondaryText} />
      </Pressable>
      <Text style={[styles.headerTitle, { color: colors.text }]}>
        {isEditing ? "Edit subscription" : "New subscription"}
      </Text>
      <Pressable onPress={onSave} disabled={!isValid || saving} hitSlop={8}>
        {saving ? (
          <ActivityIndicator color={colors.secondaryText} size="small" />
        ) : (
          <Text
            style={{
              color: isValid ? colors.text : colors.secondaryText,
              ...Typography.smallMedium,
            }}
          >
            Save
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    ...Typography.bodyMedium,
  },
});
