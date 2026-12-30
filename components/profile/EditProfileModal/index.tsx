import { EditProfileAvatar } from "@/components/profile/EditProfileModal/EditProfileAvatar";
import { EditProfileFields } from "@/components/profile/EditProfileModal/EditProfileFields";
import { useEditProfile } from "@/components/profile/EditProfileModal/use-edit-profile";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  visible: boolean;
  onClose: () => void;
};

export function EditProfileModal({ visible, onClose }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useThemeColors();
  const form = useEditProfile(visible, onClose);

  if (!form.isLoaded || !form.user) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: colors.background }]}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View
          style={[
            styles.header,
            {
              paddingTop: (Platform.OS === "ios" ? 0 : insets.top) + 24,
              borderBottomColor: colors.separator,
            },
          ]}
        >
          <Pressable hitSlop={12} onPress={onClose} accessibilityLabel="Close">
            <Text style={[styles.cancelText, { color: colors.secondaryText }]}>
              Cancel
            </Text>
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Edit profile
          </Text>
          <Pressable
            hitSlop={12}
            onPress={() => void form.handleSave()}
            disabled={form.saving}
            accessibilityLabel="Save profile"
          >
            {form.saving ? (
              <ActivityIndicator color={colors.text} size="small" />
            ) : (
              <Text style={[styles.saveText, { color: colors.text }]}>Save</Text>
            )}
          </Pressable>
        </View>

        <ScrollView
          style={styles.scrollView}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingBottom: insets.bottom + 24,
            gap: 24,
            paddingTop: 24,
          }}
        >
          <EditProfileAvatar
            previewUri={form.previewUri}
            displayName={form.displayName}
            onPress={() => void form.pickImage()}
          />
          <EditProfileFields
            username={form.username}
            firstName={form.firstName}
            lastName={form.lastName}
            onUsername={form.setUsername}
            onFirstName={form.setFirstName}
            onLastName={form.setLastName}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cancelText: { ...Typography.bodyMedium },
  headerTitle: { ...Typography.bodyMedium },
  saveText: { ...Typography.bodyMedium },
  scrollView: { flex: 1, paddingHorizontal: 20 },
});
