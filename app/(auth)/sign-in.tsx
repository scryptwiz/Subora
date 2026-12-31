import { AuthOptionButton } from "@/components/auth-option-button";
import { palettes } from "@/theme/palette";
import { useSSO } from "@clerk/expo";
import * as Linking from "expo-linking";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as WebBrowser from "expo-web-browser";
import React from "react";
import {
  Alert,
  ImageBackground,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const signInColors = palettes.dark;

WebBrowser.maybeCompleteAuthSession();

export default function SignInPage() {
  const { startSSOFlow } = useSSO();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [loadingProvider, setLoadingProvider] = React.useState<
    "oauth_google" | "oauth_apple" | null
  >(null);

  React.useEffect(() => {
    if (Platform.OS !== "ios" && Platform.OS !== "android") return;
    void WebBrowser.warmUpAsync();
    return () => {
      if (Platform.OS !== "ios" && Platform.OS !== "android") return;
      void WebBrowser.coolDownAsync();
    };
  }, []);

  const handleSSOSignIn = async (strategy: "oauth_google" | "oauth_apple") => {
    setLoadingProvider(strategy);
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy,
        redirectUrl: Linking.createURL("/(tabs)", { scheme: "subora" }),
      });

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace("/");
        return;
      }

      Alert.alert("Sign-in incomplete", "Please try again.");
    } catch (error) {
      console.error("SSO sign-in error", error);
      Alert.alert("Unable to sign in", "Please try again in a moment.");
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/abstract2.jpg")}
      resizeMode="cover"
      style={{ flex: 1, backgroundColor: signInColors.background }}
    >
      <StatusBar style="light" />
      <View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(0,0,0,0.7)" }]}
      />
      <View
        style={{
          flex: 1,
          paddingTop: insets.top + 48,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 24,
          justifyContent: "space-between",
        }}
      >
        <View>
          <Text
            style={{
              fontFamily: "Inter_500Medium",
              fontSize: 32,
              lineHeight: 36,
              color: signInColors.text,
            }}
          >
            Subora
          </Text>
          <Text
            style={{
              marginTop: 8,
              fontFamily: "Inter_400Regular",
              fontSize: 16,
              lineHeight: 24,
              color: signInColors.secondaryText,
            }}
          >
            All your subscriptions, one view
          </Text>
        </View>

        <View style={{ gap: 12 }}>
          <AuthOptionButton
            label="Continue with Google"
            iconName="google"
            onPress={() => void handleSSOSignIn("oauth_google")}
            disabled={loadingProvider !== null}
            loading={loadingProvider === "oauth_google"}
          />

          {Platform.OS === "ios" && (
            <AuthOptionButton
              label="Sign in with Apple"
              iconName="apple"
              iconSize={22}
              onPress={() => void handleSSOSignIn("oauth_apple")}
              disabled={loadingProvider !== null}
              loading={loadingProvider === "oauth_apple"}
            />
          )}

          <AuthOptionButton
            label="Continue with email"
            iconName="envelope"
            iconSize={18}
            onPress={() => router.push("/email-sign-in")}
            disabled={loadingProvider !== null}
          />

          <Text
            style={{
              marginTop: 12,
              textAlign: "center",
              fontFamily: "Inter_400Regular",
              fontSize: 12,
              lineHeight: 16,
              color: signInColors.mutedText,
            }}
          >
            By continuing you agree to the Terms of Service and Privacy Policy
          </Text>
        </View>
      </View>
    </ImageBackground>
  );
}
