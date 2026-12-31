import { deleteAccountStyles as styles } from "@/components/profile/DeleteAcountModal.tsx/delete-account-styles";
import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Feather } from "@expo/vector-icons";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CONFIRM_PHRASE = "DELETE";

const ERASURE_BULLETS = [
  "All subscriptions and renewal history",
  "Your currency preference and settings",
  "Your name, photo and sign-in identity",
];

type Props = {
  visible: boolean;
  email?: string;
  deleting: boolean;
  error?: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteAccountModal({
  visible,
  email,
  deleting,
  error,
  onClose,
  onConfirm,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useThemeColors();
  const [phrase, setPhrase] = useState("");

  useEffect(() => {
    if (!visible) setPhrase("");
  }, [visible]);

  const matches = useMemo(
    () => phrase.trim().toUpperCase() === CONFIRM_PHRASE,
    [phrase],
  );
  const canConfirm = matches && !deleting;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={deleting ? undefined : onClose}
    >
      <KeyboardAvoidingView
        style={[styles.screen, { backgroundColor: colors.background }]}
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
          <Pressable
            hitSlop={12}
            onPress={onClose}
            disabled={deleting}
            accessibilityLabel="Close"
          >
            <Text
              style={[
                styles.cancel,
                { color: deleting ? colors.mutedText : colors.secondaryText },
              ]}
            >
              Cancel
            </Text>
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>
            Delete account
          </Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView
          style={styles.scroll}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingTop: 24,
            paddingBottom: insets.bottom + 24,
            gap: 24,
          }}
        >
          <View style={styles.hero}>
            <View
              style={[styles.alertIcon, { backgroundColor: colors.dangerMuted }]}
            >
              <Feather name="alert-triangle" size={26} color={colors.danger} />
            </View>
            <Text style={[styles.heroTitle, { color: colors.text }]}>
              This is permanent
            </Text>
            <Text style={[styles.heroBody, { color: colors.secondaryText }]}>
              Deleting your account is irreversible. We cannot recover your data
              after this. {email ? `\nSigned in as ${email}.` : ""}
            </Text>
          </View>

          <View
            style={[
              styles.erasureCard,
              {
                borderColor: colors.separator,
                backgroundColor: colors.secondaryBackground,
              },
            ]}
          >
            <Text style={[styles.erasureTitle, { color: colors.text }]}>
              What gets erased
            </Text>
            <View style={{ gap: 8 }}>
              {ERASURE_BULLETS.map((b) => (
                <View key={b} style={styles.bulletRow}>
                  <View
                    style={[styles.bullet, { backgroundColor: colors.danger }]}
                  />
                  <Text
                    style={[styles.bulletText, { color: colors.secondaryText }]}
                  >
                    {b}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <Text style={[styles.confirmHint, { color: colors.mutedText }]}>
              Type{" "}
              <Text style={{ fontFamily: "Inter_500Medium", color: colors.text }}>
                {CONFIRM_PHRASE}
              </Text>{" "}
              to confirm
            </Text>
            <TextInput
              value={phrase}
              onChangeText={setPhrase}
              placeholder={CONFIRM_PHRASE}
              placeholderTextColor={colors.mutedText}
              autoCapitalize="characters"
              autoCorrect={false}
              editable={!deleting}
              style={[
                styles.input,
                {
                  color: colors.text,
                  borderColor: matches ? colors.danger : colors.separator,
                  backgroundColor: matches
                    ? colors.dangerMuted
                    : colors.secondaryBackground,
                },
              ]}
            />
          </View>

          {error ? (
            <View
              style={[
                styles.errorBox,
                {
                  borderColor: colors.danger,
                  backgroundColor: colors.dangerMuted,
                },
              ]}
            >
              <Text style={[styles.errorText, { color: colors.danger }]}>
                {error}
              </Text>
            </View>
          ) : null}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Delete my account"
            onPress={onConfirm}
            disabled={!canConfirm}
            style={({ pressed }) => [
              styles.deleteBtn,
              {
                backgroundColor: canConfirm ? colors.danger : colors.dangerMuted,
              },
              pressed && canConfirm ? { opacity: 0.85 } : undefined,
            ]}
          >
            {deleting ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text
                style={[
                  styles.deleteLabel,
                  { color: canConfirm ? "#ffffff" : colors.danger },
                ]}
              >
                Delete my account
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
