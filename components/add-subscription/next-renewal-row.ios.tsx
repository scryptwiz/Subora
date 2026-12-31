import { useBrandPreview } from "@/components/add-subscription/brand-preview-card";
import { useThemeColors } from "@/hooks/use-theme-colors";
import {
  formatBillingDate,
  isPastDate,
  nextRenewalDate,
} from "@/lib/billing-date";
import { HStack, Spacer, Text } from "@expo/ui/swift-ui";
import { foregroundStyle } from "@expo/ui/swift-ui/modifiers";

/** Shown only when the picked date has passed. */
export function NextRenewalRow() {
  const { colors } = useThemeColors();
  const { renewalDate, cycle } = useBrandPreview();
  if (!isPastDate(renewalDate)) return null;

  return (
    <HStack>
      <Text>Next renewal</Text>
      <Spacer />
      <Text modifiers={[foregroundStyle(colors.secondaryText)]}>
        {formatBillingDate(nextRenewalDate(renewalDate, cycle))}
      </Text>
    </HStack>
  );
}
