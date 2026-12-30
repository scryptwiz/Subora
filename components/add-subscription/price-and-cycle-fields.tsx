import { FieldLabel } from "@/components/add-subscription/form-fields";
import { BILLING_CYCLES } from "@/constants/add-subscription-cycles";
import {
  formatCurrencySymbol,
  SUPPORTED_CURRENCIES,
} from "@/constants/currencies";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { BillingCycle } from "@/lib/subscriptions";
import { Typography } from "@/theme/typography";
import { forwardRef } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Props = {
  price: string;
  onPriceChange: (v: string) => void;
  cycle: BillingCycle;
  onCycleChange: (c: BillingCycle) => void;
  currency: string;
  onCurrencyChange: (code: string) => void;
};

export const PriceAndCycleFields = forwardRef<TextInput, Props>(
  (
    { price, onPriceChange, cycle, onCycleChange, currency, onCurrencyChange },
    ref,
  ) => {
    const { colors } = useThemeColors();
    const symbol = formatCurrencySymbol(currency);
    const field = {
      borderColor: colors.separator,
      backgroundColor: colors.secondaryBackground,
    };

    return (
      <View style={styles.container}>
        <FieldLabel icon="dollar-sign" label="Price" />
        <View style={styles.priceRow}>
          <View style={[styles.currencySymbolContainer, field]}>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.65}
              style={[styles.currencySymbolText, { color: colors.secondaryText }]}
            >
              {symbol}
            </Text>
          </View>
          <TextInput
            ref={ref}
            value={price}
            onChangeText={onPriceChange}
            placeholder="0.00"
            placeholderTextColor={colors.mutedText}
            keyboardType="decimal-pad"
            style={[styles.priceInput, field, { color: colors.text }]}
          />
        </View>

        <Text style={[styles.sectionLabel, { color: colors.secondaryText }]}>
          Billing currency
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContainer}
        >
          {SUPPORTED_CURRENCIES.map((opt) => {
            const active = opt.code === currency;
            return (
              <Pressable
                key={opt.code}
                onPress={() => onCurrencyChange(opt.code)}
                style={[
                  styles.pill,
                  {
                    borderColor: active ? colors.text : colors.separator,
                    backgroundColor: active
                      ? colors.text
                      : colors.secondaryBackground,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.pillText,
                    {
                      color: active ? colors.background : colors.secondaryText,
                    },
                  ]}
                >
                  {opt.code}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.cycleRow}>
          {BILLING_CYCLES.map((c) => {
            const active = c.id === cycle;
            return (
              <Pressable
                key={c.id}
                onPress={() => onCycleChange(c.id)}
                style={[
                  styles.cyclePill,
                  {
                    borderColor: active ? colors.text : colors.separator,
                    backgroundColor: active
                      ? colors.text
                      : colors.secondaryBackground,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.cycleText,
                    {
                      color: active ? colors.background : colors.secondaryText,
                    },
                  ]}
                >
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  },
);

PriceAndCycleFields.displayName = "PriceAndCycleFields";

const styles = StyleSheet.create({
  container: { gap: 12 },
  priceRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: 12,
  },
  currencySymbolContainer: {
    minWidth: 52,
    maxWidth: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 4,
  },
  currencySymbolText: { ...Typography.bodyMedium },
  priceInput: {
    flex: 1,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...Typography.body,
  },
  sectionLabel: { ...Typography.caption },
  scrollContainer: { gap: 8 },
  pill: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillText: { ...Typography.captionMedium },
  cycleRow: { flexDirection: "row", gap: 8 },
  cyclePill: {
    flex: 1,
    alignItems: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 12,
  },
  cycleText: { ...Typography.smallMedium },
});
