import { DatePickerRow } from "@/components/add-subscription/date-picker-row";
import {
  FieldLabel,
  RowDivider,
} from "@/components/add-subscription/form-fields";
import { ReminderNotificationsNudge } from "@/components/add-subscription/reminder-notifications-nudge";
import { ReminderOffsetChips } from "@/components/add-subscription/reminder-offset-chips";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { isPastDate, nextRenewalDate } from "@/lib/billing-date";
import type { BillingCycle } from "@/lib/subscriptions";
import { Typography } from "@/theme/typography";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type BillingAndRemindersCardProps = {
  renewalDate: Date;
  cycle: BillingCycle;
  onRenewalDateChange: (value: Date) => void;
  formatRenewalDate: (value: Date) => string;
  reminderOffsets: number[];
  onReminderOffsetsChange: React.Dispatch<React.SetStateAction<number[]>>;
};

export function BillingAndRemindersCard({
  renewalDate,
  cycle,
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
        />
        {isPastDate(renewalDate) ? (
          <Text style={[styles.nextRenewal, { color: colors.secondaryText }]}>
            Next renewal:{" "}
            {formatRenewalDate(nextRenewalDate(renewalDate, cycle))}
          </Text>
        ) : null}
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
  nextRenewal: {
    ...Typography.small,
    paddingLeft: 60,
    paddingRight: 16,
    paddingBottom: 16,
  },
});
