import { ImportPdfDisclosure } from "@/components/pdf-import/import-pdf-disclosure";
import { ImportPdfFilterChips } from "@/components/pdf-import/import-pdf-filter-chips";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { MAX_PDF_MB } from "@/lib/constants/pdf-import";
import type { ImportFilter } from "@/types/pdf-import";
import { Feather } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export function ImportPdfHeader({ onClose }: { onClose: () => void }) {
  const { colors } = useThemeColors();
  return (
    <View style={styles.header}>
      <Pressable
        onPress={onClose}
        style={[
          styles.close,
          {
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
          },
        ]}
      >
        <Feather name="x" size={18} color={colors.text} />
      </Pressable>
      <Text style={[styles.headerTitle, { color: colors.text }]}>
        Import from PDF
      </Text>
      <View style={styles.headerSpacer} />
    </View>
  );
}

export function ImportPdfPickPhase({
  parseError,
  parseBusy,
  onPick,
}: {
  parseError: string | null;
  parseBusy: boolean;
  onPick: () => void;
}) {
  const { colors } = useThemeColors();
  return (
    <View style={styles.pick}>
      <ImportPdfDisclosure />
      {parseError ? (
        <Text style={[styles.error, { color: colors.danger }]}>{parseError}</Text>
      ) : null}
      <Pressable
        onPress={onPick}
        disabled={parseBusy}
        style={[
          styles.dropzone,
          {
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
            opacity: parseBusy ? 0.5 : 1,
          },
        ]}
      >
        <Feather name="file-text" size={32} color={colors.mutedText} />
        <Text style={[styles.dropTitle, { color: colors.text }]}>Choose PDF</Text>
        <Text style={[styles.dropHint, { color: colors.mutedText }]}>
          Receipt or bank/card statement (max {MAX_PDF_MB} MB)
        </Text>
      </Pressable>
    </View>
  );
}

export function ImportPdfParsingPhase() {
  const { colors } = useThemeColors();
  return (
    <View style={styles.parsing}>
      <ActivityIndicator color={colors.text} size="large" />
      <Text style={[styles.parsingText, { color: colors.secondaryText }]}>
        Processing PDF…
      </Text>
    </View>
  );
}

export function ImportPdfReviewToolbar({
  truncated,
  omittedLineCount,
  filter,
  onFilter,
  selectedCount,
  visibleCount,
}: {
  truncated: boolean;
  omittedLineCount?: number;
  filter: ImportFilter;
  onFilter: (f: ImportFilter) => void;
  selectedCount: number;
  visibleCount: number;
}) {
  const { colors } = useThemeColors();
  return (
    <View style={styles.toolbar}>
      {truncated ? (
        <View
          style={[
            styles.truncated,
            {
              borderColor: colors.separator,
              backgroundColor: colors.tertiaryBackground,
            },
          ]}
        >
          <Text style={[styles.truncatedText, { color: colors.secondaryText }]}>
            Statement partially parsed
            {omittedLineCount != null && omittedLineCount > 0
              ? ` (~${omittedLineCount} lines omitted). `
              : ". "}
            Try a shorter period if something is missing.
          </Text>
        </View>
      ) : null}
      <ImportPdfFilterChips value={filter} onChange={onFilter} />
      <Text style={[styles.counts, { color: colors.secondaryText }]}>
        {selectedCount} selected for import · {visibleCount} shown
      </Text>
    </View>
  );
}

export function ImportPdfReviewFooter({
  selectedCount,
  saving,
  onImport,
  paddingBottom,
}: {
  selectedCount: number;
  saving: boolean;
  onImport: () => void;
  paddingBottom: number;
}) {
  const { colors } = useThemeColors();
  const active = selectedCount > 0 && !saving;
  return (
    <View
      style={[
        styles.footer,
        {
          paddingBottom,
          borderTopColor: colors.separator,
          backgroundColor: colors.background,
        },
      ]}
    >
      <Pressable
        onPress={onImport}
        disabled={selectedCount === 0 || saving}
        style={[
          styles.importBtn,
          {
            backgroundColor: active ? colors.text : colors.tertiaryBackground,
          },
        ]}
      >
        {saving ? (
          <ActivityIndicator color={colors.background} />
        ) : (
          <Text
            style={[
              styles.importLabel,
              { color: selectedCount > 0 ? colors.background : colors.mutedText },
            ]}
          >
            Import {selectedCount} subscription
            {selectedCount === 1 ? "" : "s"}
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  close: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 24,
  },
  headerSpacer: { width: 44 },
  pick: { flex: 1, gap: 16, paddingHorizontal: 20 },
  error: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  dropzone: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    paddingVertical: 48,
  },
  dropTitle: {
    marginTop: 12,
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    lineHeight: 20,
  },
  dropHint: {
    marginTop: 4,
    paddingHorizontal: 24,
    textAlign: "center",
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  parsing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  parsingText: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  toolbar: { gap: 12, paddingHorizontal: 20, paddingBottom: 12 },
  truncated: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  truncatedText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  counts: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  importBtn: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  importLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 24,
  },
});
