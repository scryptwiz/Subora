import { useThemeColors } from "@/hooks/use-theme-colors";
import { likelihoodLabel } from "@/lib/pdf-import/likelihood-style";
import { formatCurrency } from "@/lib/subscriptions";
import type { ImportRowState, SubscriptionLikelihood } from "@/types/pdf-import";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type ImportPdfRowProps = {
  row: ImportRowState;
  onToggleSelected: () => void;
  onEdit: () => void;
  onRemove: () => void;
};

function badgeColors(
  likelihood: SubscriptionLikelihood,
  colors: ReturnType<typeof useThemeColors>["colors"],
) {
  switch (likelihood) {
    case "high":
      return {
        bg: colors.tertiaryBackground,
        fg: colors.positive,
        border: colors.separator,
      };
    case "medium":
      return {
        bg: colors.tertiaryBackground,
        fg: colors.secondaryText,
        border: colors.separator,
      };
    case "low":
    case "not":
      return {
        bg: colors.tertiaryBackground,
        fg: colors.mutedText,
        border: colors.separator,
      };
  }
}

export function ImportPdfRow({
  row,
  onToggleSelected,
  onEdit,
  onRemove,
}: ImportPdfRowProps) {
  const { colors } = useThemeColors();
  const { line, selected } = row;
  const title = line.suggestedName ?? line.merchantGuess ?? line.rawDescription;
  const dateLabel = line.transactionDate
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
      }).format(new Date(line.transactionDate))
    : null;
  const badge = badgeColors(line.subscriptionLikelihood, colors);

  return (
    <View
      style={[
        styles.card,
        {
          borderColor: colors.separator,
          backgroundColor: colors.secondaryBackground,
        },
      ]}
    >
      <Pressable
        onPress={onToggleSelected}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        style={[
          styles.checkbox,
          {
            borderColor: selected ? colors.text : colors.separator,
            backgroundColor: selected ? colors.text : "transparent",
          },
        ]}
      >
        {selected ? (
          <Feather name="check" size={14} color={colors.background} />
        ) : null}
      </Pressable>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {title}
          </Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: badge.bg, borderColor: badge.border },
            ]}
          >
            <Text style={[styles.badgeText, { color: badge.fg }]}>
              {likelihoodLabel(line.subscriptionLikelihood)}
            </Text>
          </View>
        </View>
        <Text
          style={[styles.meta, { color: colors.secondaryText }]}
          numberOfLines={1}
        >
          {line.rawDescription}
        </Text>
        <Text style={[styles.amount, { color: colors.text }]}>
          {formatCurrency(line.amount, line.currency)}
          {dateLabel ? ` · ${dateLabel}` : ""}
        </Text>
        {line.rationale ? (
          <Text
            style={[styles.rationale, { color: colors.mutedText }]}
            numberOfLines={2}
          >
            {line.rationale}
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onEdit}
          accessibilityLabel="Edit before import"
          style={[styles.iconBtn, { borderColor: colors.separator }]}
        >
          <Feather name="edit-2" size={14} color={colors.secondaryText} />
        </Pressable>
        <Pressable
          onPress={onRemove}
          accessibilityLabel="Remove from list"
          style={[styles.iconBtn, { borderColor: colors.separator }]}
        >
          <Feather name="trash-2" size={14} color={colors.secondaryText} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
  },
  checkbox: {
    marginTop: 2,
    height: 24,
    width: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderWidth: 1,
  },
  body: { minWidth: 0, flex: 1, gap: 4 },
  titleRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  title: {
    flexShrink: 1,
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    lineHeight: 20,
  },
  badge: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontFamily: "Inter_500Medium",
    fontSize: 10,
    lineHeight: 14,
  },
  meta: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  amount: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  rationale: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  actions: { gap: 8 },
  iconBtn: {
    height: 32,
    width: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
