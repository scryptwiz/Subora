import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  Text,
  TextInput,
  View,
} from "react-native";

type EmailStepProps = {
  onSubmit: (email: string) => void;
  loading: boolean;
  error: string | null;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EmailStep({ onSubmit, loading, error }: EmailStepProps) {
  const { colors } = useThemeColors();
  const [email, setEmail] = useState("");
  const inputRef = useRef<TextInput>(null);
  const isValid = EMAIL_REGEX.test(email.trim());

  const handleContinue = () => {
    if (!isValid || loading) return;
    Keyboard.dismiss();
    onSubmit(email.trim().toLowerCase());
  };

  return (
    <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 32 }}>
      <Text
        style={{
          fontFamily: "Inter_500Medium",
          fontSize: 30,
          lineHeight: 36,
          color: colors.text,
        }}
      >
        Enter your email
      </Text>
      <Text
        style={{
          marginTop: 8,
          fontFamily: "Inter_400Regular",
          fontSize: 16,
          color: colors.secondaryText,
        }}
      >
        We’ll email you a sign-in code
      </Text>

      <View style={{ marginTop: 32 }}>
        <TextInput
          ref={inputRef}
          style={{
            height: 56,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
            paddingHorizontal: 16,
            fontSize: 16,
            color: colors.text,
            fontFamily: "Inter_400Regular",
          }}
          placeholder="name@example.com"
          placeholderTextColor={colors.mutedText}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          autoFocus
          returnKeyType="next"
          onSubmitEditing={handleContinue}
          editable={!loading}
        />
      </View>

      {error && (
        <View
          style={{
            marginTop: 12,
            borderRadius: 12,
            backgroundColor: colors.dangerMuted,
            paddingHorizontal: 16,
            paddingVertical: 12,
          }}
        >
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: colors.danger,
            }}
          >
            {error}
          </Text>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [
          {
            marginTop: 24,
            height: 48,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: isValid && !loading ? colors.text : colors.raised,
          },
          pressed && isValid ? { opacity: 0.85 } : undefined,
        ]}
        onPress={handleContinue}
        disabled={!isValid || loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.background} />
        ) : (
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 16,
              color: isValid ? colors.background : colors.mutedText,
            }}
          >
            Continue
          </Text>
        )}
      </Pressable>
    </View>
  );
}
