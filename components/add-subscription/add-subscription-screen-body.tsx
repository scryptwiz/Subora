import { AddSubscriptionHeader } from "@/components/add-subscription/add-subscription-header";
import { BillingAndRemindersCard } from "@/components/add-subscription/billing-and-reminders-card";
import {
  BrandPreviewCard,
  useBrandPreview,
} from "@/components/add-subscription/brand-preview-card";
import { FieldLabel } from "@/components/add-subscription/form-fields";
import { PresetChips } from "@/components/add-subscription/preset-chips";
import { PriceAndCycleFields } from "@/components/add-subscription/price-and-cycle-fields";
import { SaveSubscriptionButton } from "@/components/add-subscription/save-subscription-button";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { formatBillingDate } from "@/lib/billing-date";
import { searchPresets } from "@/lib/subscriptions";
import { Typography } from "@/theme/typography";
import { useRouter } from "expo-router";
import { useMemo, useRef } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type AddSubscriptionScreenBodyProps = {
  setEmojiPickerOpen: (v: boolean) => void;
};

export function AddSubscriptionScreenBody({
  setEmojiPickerOpen,
}: AddSubscriptionScreenBodyProps) {
  const router = useRouter();
  const { colors } = useThemeColors();
  const priceRef = useRef<TextInput>(null);

  const {
    name,
    domainInput,
    effectiveDomain,
    iconSlug,
    setDomainInput,
    clearLogoIfNameEdited,
    applyPreset,
    price,
    setPrice,
    cycle,
    setCycle,
    currency,
    setCurrency,
    renewalDate,
    setRenewalDate,
    reminderOffsets,
    setReminderOffsets,
    saving,
    isEditing,
    priceNumber,
    isValid,
    handleSave,
  } = useBrandPreview();

  const minRenewalDate = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const suggestions = useMemo(() => searchPresets(name, 5), [name]);
  const inputStyle = [
    styles.input,
    {
      borderColor: colors.separator,
      backgroundColor: colors.secondaryBackground,
      color: colors.text,
    },
  ];

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={{
        paddingTop: 24,
        paddingHorizontal: 20,
        paddingBottom: 40,
        gap: 24,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <AddSubscriptionHeader
        isEditing={isEditing}
        isValid={isValid}
        saving={saving}
        onClose={() => router.back()}
        onSave={handleSave}
      />
      {!isEditing ? (
        <Pressable
          onPress={() => router.push("/(home)/import-subscriptions-from-pdf")}
          style={[
            styles.pdfButton,
            {
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
        >
          <Text style={[styles.pdfButtonText, { color: colors.text }]}>
            Import from PDF
          </Text>
          <Text
            style={[styles.pdfButtonSubtitle, { color: colors.secondaryText }]}
          >
            Receipt or statement. Subora does not store the file
          </Text>
        </Pressable>
      ) : null}

      <BrandPreviewCard onPressLogo={() => setEmojiPickerOpen(true)} />

      <View style={styles.inputGroup}>
        <FieldLabel icon="tag" label="Service" />
        <TextInput
          value={name}
          onChangeText={clearLogoIfNameEdited}
          placeholder="e.g. Netflix"
          placeholderTextColor={colors.mutedText}
          autoCapitalize="words"
          autoCorrect={false}
          style={inputStyle}
          returnKeyType="next"
          onSubmitEditing={() => priceRef.current?.focus()}
        />
        <PresetChips
          suggestions={suggestions}
          onSelect={applyPreset}
          show={!iconSlug}
        />
      </View>

      <View style={styles.inputGroup}>
        <FieldLabel
          icon="globe"
          label="Website (optional, used for the logo)"
        />
        <TextInput
          value={domainInput}
          onChangeText={setDomainInput}
          placeholder={effectiveDomain ?? "netflix.com"}
          placeholderTextColor={colors.mutedText}
          keyboardType={Platform.OS === "ios" ? "url" : "default"}
          autoCapitalize="none"
          autoCorrect={false}
          style={inputStyle}
        />
      </View>

      <PriceAndCycleFields
        ref={priceRef}
        price={price}
        onPriceChange={setPrice}
        cycle={cycle}
        onCycleChange={setCycle}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      <BillingAndRemindersCard
        renewalDate={renewalDate}
        minRenewalDate={minRenewalDate}
        onRenewalDateChange={setRenewalDate}
        formatRenewalDate={formatBillingDate}
        reminderOffsets={reminderOffsets}
        onReminderOffsetsChange={setReminderOffsets}
      />

      <SaveSubscriptionButton
        isValid={isValid}
        saving={saving}
        isEditing={isEditing}
        priceNumber={priceNumber}
        currency={currency}
        cycle={cycle}
        onPress={handleSave}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: { flex: 1 },
  pdfButton: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  pdfButtonText: { ...Typography.smallMedium },
  pdfButtonSubtitle: { marginTop: 4, ...Typography.caption },
  inputGroup: { gap: 12 },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    ...Typography.body,
  },
});
