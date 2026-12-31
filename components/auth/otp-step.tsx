import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  Text,
  TextInput,
  View,
} from "react-native";

type OtpStepProps = {
  email: string;
  onVerify: (code: string) => void;
  onResend: () => void;
  loading: boolean;
  error: string | null;
};

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

export function OtpStep({
  email,
  onVerify,
  onResend,
  loading,
  error,
}: OtpStepProps) {
  const { colors } = useThemeColors();
  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const hiddenInputRef = useRef<TextInput>(null);

  const maskedEmail = (() => {
    const [local, domain] = email.split("@");
    if (!local || !domain) return email;
    const visible = local.slice(0, 2);
    return `${visible}${"•".repeat(Math.max(local.length - 2, 3))}@${domain}`;
  })();

  const code = digits.join("");
  const isFilled = code.length === CODE_LENGTH;

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  const handleHiddenChange = useCallback(
    (text: string) => {
      const cleaned = text.replace(/\D/g, "").slice(0, CODE_LENGTH);
      const next = Array(CODE_LENGTH).fill("");
      cleaned.split("").forEach((d, i) => (next[i] = d));
      setDigits(next);

      if (cleaned.length === CODE_LENGTH && !loading) {
        Keyboard.dismiss();
        onVerify(cleaned);
      }
    },
    [loading, onVerify],
  );

  const handleVerify = () => {
    if (!isFilled || loading) return;
    Keyboard.dismiss();
    onVerify(code);
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setCooldown(RESEND_COOLDOWN_SECONDS);
    setDigits(Array(CODE_LENGTH).fill(""));
    onResend();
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
        Check your inbox
      </Text>
      <Text
        style={{
          marginTop: 8,
          fontFamily: "Inter_400Regular",
          fontSize: 16,
          color: colors.secondaryText,
        }}
      >
        We sent a code to{" "}
        <Text style={{ fontFamily: "Inter_500Medium", color: colors.text }}>
          {maskedEmail}
        </Text>
      </Text>

      <Pressable
        style={{
          marginTop: 32,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        onPress={() => hiddenInputRef.current?.focus()}
      >
        {digits.map((digit, index) => {
          const isActive = code.length === index;
          return (
            <View
              key={index}
              style={{
                height: 56,
                width: 44,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: isActive ? colors.text : colors.separator,
                backgroundColor: colors.secondaryBackground,
              }}
            >
              <Text
                style={{
                  fontFamily: "Inter_500Medium",
                  fontSize: 22,
                  color: colors.text,
                  fontVariant: ["tabular-nums"],
                }}
              >
                {digit}
              </Text>
              {isActive && !digit ? (
                <View
                  style={{
                    position: "absolute",
                    height: 24,
                    width: 2,
                    borderRadius: 1,
                    backgroundColor: colors.text,
                  }}
                />
              ) : null}
            </View>
          );
        })}
      </Pressable>

      <TextInput
        ref={hiddenInputRef}
        style={{ position: "absolute", top: -9999 }}
        value={code}
        onChangeText={handleHiddenChange}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        autoFocus
        maxLength={CODE_LENGTH}
        caretHidden
      />

      {error ? (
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
      ) : null}

      <Pressable
        style={({ pressed }) => [
          {
            marginTop: 24,
            height: 48,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: isFilled && !loading ? colors.text : colors.raised,
          },
          pressed && isFilled ? { opacity: 0.85 } : undefined,
        ]}
        onPress={handleVerify}
        disabled={!isFilled || loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.background} />
        ) : (
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 16,
              color: isFilled ? colors.background : colors.mutedText,
            }}
          >
            Verify
          </Text>
        )}
      </Pressable>

      <View
        style={{
          marginTop: 24,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
        }}
      >
        <Text
          style={{
            fontFamily: "Inter_400Regular",
            fontSize: 14,
            color: colors.mutedText,
          }}
        >
          Didn’t get a code?
        </Text>
        <Pressable onPress={handleResend} disabled={cooldown > 0}>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 14,
              color: cooldown > 0 ? colors.mutedText : colors.text,
            }}
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
