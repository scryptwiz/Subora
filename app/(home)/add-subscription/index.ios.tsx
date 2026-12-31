import { BrandPreviewCardIOS } from "@/components/add-subscription/brand-preview-card/ios-wrapper";
import {
  BrandPreviewProvider,
  useBrandPreview,
} from "@/components/add-subscription/brand-preview-card";
import { NextRenewalRow } from "@/components/add-subscription/next-renewal-row.ios";
import {
  getCurrencyOption,
  SUPPORTED_CURRENCIES,
} from "@/constants/currencies";
import {
  MAX_REMINDER_OFFSETS,
  REMINDER_OFFSET_OPTIONS,
  toggleReminderOffset,
} from "@/constants/reminder-offsets";
import { useThemeColors } from "@/hooks/use-theme-colors";
import {
  Button,
  DatePicker,
  Form,
  Host,
  HStack,
  Image,
  Menu,
  Picker,
  Section,
  Spacer,
  Text,
  TextField,
  useNativeState,
} from "@expo/ui/swift-ui";
import {
  autocorrectionDisabled,
  background,
  buttonStyle,
  contentShape,
  datePickerStyle,
  disabled,
  foregroundStyle,
  hidden,
  keyboardType,
  onTapGesture,
  opacity,
  pickerStyle,
  scrollContentBackground,
  scrollIndicators,
  shapes,
  tag,
  textInputAutocapitalization,
} from "@expo/ui/swift-ui/modifiers";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Stack } from "expo-router";
import { useEffect } from "react";

const CYCLES = [
  { tag: "month", label: "Monthly" },
  { tag: "year", label: "Yearly" },
];

function AddSubscriptionFormInner() {
  const { colors, scheme } = useThemeColors();
  const {
    name,
    setName,
    domainInput,
    setDomainInput,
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
    isValid,
    saving,
    handleSave,
    isEditing,
  } = useBrandPreview();

  const nameState = useNativeState(name);
  const priceState = useNativeState(price);
  const domainState = useNativeState(domainInput);

  useEffect(() => {
    nameState.value = name;
  }, [name]);

  useEffect(() => {
    priceState.value = price;
  }, [price]);

  useEffect(() => {
    domainState.value = domainInput;
  }, [domainInput]);

  const toggle = (offset: number) => {
    setReminderOffsets(toggleReminderOffset(reminderOffsets, offset));
  };

  const currencyOption = getCurrencyOption(currency);

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerLargeTitle: true,
          headerTransparent: isLiquidGlassAvailable(),
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text },
          headerLargeTitleStyle: { color: colors.text },
          title: isEditing ? "Edit subscription" : "Add subscription",
        }}
      />
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          disabled={!isValid || saving}
          onPress={() => void handleSave()}
        >
          {saving ? "Saving..." : "Save"}
        </Stack.Toolbar.Button>
      </Stack.Toolbar>

      <Host colorScheme={scheme} style={{ flex: 1 }}>
        <Form
          modifiers={[
            scrollIndicators("hidden"),
            scrollContentBackground("hidden"),
            background(colors.background),
          ]}
        >
          <Section>
            <BrandPreviewCardIOS />
          </Section>

          <Section title="Service">
            <TextField
              placeholder="e.g. Netflix"
              text={nameState}
              onTextChange={(val) => {
                nameState.value = val;
                setName(val);
              }}
            />
            <TextField
              placeholder="netflix.com (Optional)"
              text={domainState}
              onTextChange={(val) => {
                domainState.value = val;
                setDomainInput(val);
              }}
              modifiers={[
                textInputAutocapitalization("never"),
                autocorrectionDisabled(true),
              ]}
            />
          </Section>

          <Section title="Price">
            <HStack spacing={12}>
              <Menu
                label={currencyOption.symbol}
                modifiers={[buttonStyle("bordered")]}
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <Button
                    key={c.code}
                    label={`${c.symbol}  ${c.code}`}
                    onPress={() => setCurrency(c.code)}
                  />
                ))}
              </Menu>
              <TextField
                placeholder="0.00"
                text={priceState}
                modifiers={[keyboardType("decimal-pad")]}
                onTextChange={(val) => {
                  priceState.value = val;
                  setPrice(val);
                }}
              />
            </HStack>

            <Picker
              modifiers={[pickerStyle("segmented")]}
              label="Billing cycle"
              selection={cycle}
              onSelectionChange={setCycle}
            >
              {CYCLES.map((c) => (
                <Text key={c.tag} modifiers={[tag(c.tag)]}>
                  {c.label}
                </Text>
              ))}
            </Picker>
          </Section>

          <Section title="Billing">
            <DatePicker
              title="Renewal date"
              selection={renewalDate}
              displayedComponents={["date"]}
              onDateChange={setRenewalDate}
              modifiers={[datePickerStyle("compact")]}
            />
            <NextRenewalRow />
          </Section>

          <Section title="Reminders (up to 3)">
            {REMINDER_OFFSET_OPTIONS.map((option) => {
              const isSelected = reminderOffsets.includes(option.value);
              const atCap =
                reminderOffsets.length >= MAX_REMINDER_OFFSETS && !isSelected;

              return (
                <HStack
                  key={option.value}
                  modifiers={[
                    contentShape(shapes.rectangle()),
                    onTapGesture(() => toggle(option.value)),
                    disabled(atCap),
                    opacity(atCap ? 0.4 : 1),
                  ]}
                >
                  <Text>{option.label}</Text>
                  <Spacer />
                  <Image
                    systemName="checkmark"
                    modifiers={[
                      foregroundStyle(colors.accent),
                      hidden(!isSelected),
                    ]}
                  />
                </HStack>
              );
            })}
          </Section>
        </Form>
      </Host>
    </>
  );
}

export default function AddSubscriptionScreen() {
  return (
    <BrandPreviewProvider>
      <AddSubscriptionFormInner />
    </BrandPreviewProvider>
  );
}
