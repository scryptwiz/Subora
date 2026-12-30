import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  username: string;
  firstName: string;
  lastName: string;
  onUsername: (v: string) => void;
  onFirstName: (v: string) => void;
  onLastName: (v: string) => void;
};

export function EditProfileFields({
  username,
  firstName,
  lastName,
  onUsername,
  onFirstName,
  onLastName,
}: Props) {
  const { colors } = useThemeColors();
  const inputStyle = [
    styles.input,
    {
      borderColor: colors.separator,
      backgroundColor: colors.secondaryBackground,
      color: colors.text,
    },
  ];

  return (
    <>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.secondaryText }]}>
          Username
        </Text>
        <TextInput
          value={username}
          onChangeText={onUsername}
          placeholder="Username"
          placeholderTextColor={colors.mutedText}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          style={inputStyle}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.secondaryText }]}>
          First name
        </Text>
        <TextInput
          value={firstName}
          onChangeText={onFirstName}
          placeholder="First name"
          placeholderTextColor={colors.mutedText}
          autoCapitalize="words"
          autoCorrect={false}
          style={inputStyle}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={[styles.label, { color: colors.secondaryText }]}>
          Last name
        </Text>
        <TextInput
          value={lastName}
          onChangeText={onLastName}
          placeholder="Last name"
          placeholderTextColor={colors.mutedText}
          autoCapitalize="words"
          autoCorrect={false}
          style={inputStyle}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  inputGroup: { gap: 8 },
  label: {
    paddingHorizontal: 4,
    ...Typography.caption,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    ...Typography.body,
  },
});
