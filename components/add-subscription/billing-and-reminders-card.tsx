import { DatePickerRow } from "@/components/add-subscription/date-picker-row";
import {
  FieldLabel,
  RowDivider,
} from "@/components/add-subscription/form-fields";
import { ReminderNotificationsNudge } from "@/components/add-subscription/reminder-notifications-nudge";
import { ReminderOffsetChips } from "@/components/add-subscription/reminder-offset-chips";
import { useThemeColors } from "@/hooks/use-theme-colors";
import React from "react";
import { StyleSheet, View } from "react-native";

type BillingAndRemindersCardProps = {
  renewalDate: Date;
  minRenewalDate: Date;
  onRenewalDateChange: (value: Date) => void;
  formatRenewalDate: (value: Date) => string;
  reminderOffsets: number[];
  onReminderOffsetsChange: React.Dispatch<React.SetStateAction<number[]>>;
};

export function BillingAndRemindersCard({
  renewalDate,
  minRenewalDate,
  onRenewalDateChange,
  formatRenewalDate,
  reminderOffsets,
  onReminderOffsetsChange,
}: BillingAndRemindersCardProps) {
  const { colors } = useThemeColors();
  return (
    <View style={styles.container}>
      <FieldLabel icon="calendar" label="Billing" />
      <View
        style={[
          styles.card,
          {
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
          },
        ]}
      >
        <DatePickerRow
          icon="calendar"
          title="Renewal date"
          value={renewalDate}
          onChange={onRenewalDateChange}
          formatValue={formatRenewalDate}
          minimumDate={minRenewalDate}
        />
        <RowDivider />
        <ReminderNotificationsNudge />
        <ReminderOffsetChips
          reminderOffsets={reminderOffsets}
          onChange={onReminderOffsetsChange}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  card: {
    overflow: "hidden",
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
