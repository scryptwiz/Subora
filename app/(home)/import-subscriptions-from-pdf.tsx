import { ImportPdfRow } from "@/components/pdf-import/import-pdf-row";
import {
  ImportPdfHeader,
  ImportPdfParsingPhase,
  ImportPdfPickPhase,
  ImportPdfReviewFooter,
  ImportPdfReviewToolbar,
} from "@/components/pdf-import/import-pdf-screen-ui";
import { useSubscriptions } from "@/contexts/subscriptions-context";
import { useSupabase } from "@/hooks/use-supabase";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { saveSubscriptionReminders } from "@/lib/add-subscription/save-reminders";
import { transactionDateToNextRenewalIso } from "@/lib/billing-date";
import {
  countSelected,
  filterImportRows,
  toImportRows,
} from "@/lib/pdf-import/import-rows";
import { parseSubscriptionPdf } from "@/lib/pdf-import/parse-subscription-pdf";
import type { ImportFilter, ImportRowState } from "@/types/pdf-import";
import { useAuth } from "@clerk/expo";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Alert, FlatList, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ScreenPhase = "pick" | "parsing" | "review";

export default function ImportSubscriptionsFromPdfScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useThemeColors();
  const { userId } = useAuth();
  const supabase = useSupabase();
  const { insertSubscription, configured } = useSubscriptions();

  const [phase, setPhase] = useState<ScreenPhase>("pick");
  const [rows, setRows] = useState<ImportRowState[]>([]);
  const [filter, setFilter] = useState<ImportFilter>("suggested");
  const [truncated, setTruncated] = useState(false);
  const [omittedLineCount, setOmittedLineCount] = useState<
    number | undefined
  >();
  const [saving, setSaving] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parseBusy, setParseBusy] = useState(false);
  const parseBusyRef = useRef(false);

  const visibleRows = useMemo(
    () => filterImportRows(rows, filter),
    [rows, filter],
  );
  const selectedCount = useMemo(() => countSelected(rows), [rows]);

  const pickAndParse = useCallback(async () => {
    if (parseBusyRef.current) return;
    parseBusyRef.current = true;
    setParseBusy(true);
    setParseError(null);

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets?.[0]) return;

      const asset = result.assets[0];
      if (!supabase) {
        Alert.alert("Sign in required", "Please sign in to import from PDF.");
        return;
      }

      setPhase("parsing");
      const parsed = await parseSubscriptionPdf(supabase, asset.uri);
      setRows(toImportRows(parsed.lines));
      setTruncated(parsed.truncated);
      setOmittedLineCount(parsed.omittedLineCount);
      setPhase("review");
      setFilter("suggested");
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not parse PDF.";
      setParseError(message);
      setPhase("pick");
      Alert.alert("Couldn't import PDF", message);
    } finally {
      parseBusyRef.current = false;
      setParseBusy(false);
    }
  }, [supabase]);

  const updateRow = useCallback(
    (id: string, patch: Partial<ImportRowState>) => {
      setRows((prev) =>
        prev.map((r) => (r.line.id === id ? { ...r, ...patch } : r)),
      );
    },
    [],
  );

  const openEdit = useCallback(
    (row: ImportRowState) => {
      const line = row.line;
      const renewal = transactionDateToNextRenewalIso(
        line.transactionDate,
        line.inferredBillingCycle,
      );
      router.push({
        pathname: "/(home)/add-subscription",
        params: {
          prefillName:
            line.suggestedName ?? line.merchantGuess ?? line.rawDescription,
          prefillPrice: String(line.amount),
          prefillCurrency: line.currency,
          prefillDomain: line.suggestedDomain ?? "",
          prefillCycle: line.inferredBillingCycle ?? "month",
          prefillRenewal: renewal,
          prefillIconSlug: line.iconSlug ?? "",
          prefillBrandColor: line.brandColor ?? "",
        },
      });
    },
    [router],
  );

  const handleImportSelected = async () => {
    if (!configured || saving || selectedCount === 0) return;
    if (!supabase || !userId) {
      Alert.alert(
        "Sign in required",
        "Please sign in to import subscriptions.",
      );
      return;
    }

    const toImport = rows.filter((r) => !r.removed && r.selected);
    setSaving(true);
    try {
      for (const row of toImport) {
        const line = row.line;
        const renewal = transactionDateToNextRenewalIso(
          line.transactionDate,
          line.inferredBillingCycle,
        );
        const newId = await insertSubscription({
          name: (
            line.suggestedName ??
            line.merchantGuess ??
            line.rawDescription
          ).slice(0, 120),
          domain: line.suggestedDomain,
          iconSlug: line.iconSlug,
          brandColor: line.brandColor,
          price: line.amount,
          currency: line.currency,
          billingCycle: line.inferredBillingCycle ?? "month",
          nextRenewal: renewal,
          active: true,
        });
        await saveSubscriptionReminders(supabase, userId, newId, [0]);
      }
      router.back();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Import failed.";
      Alert.alert("Import failed", message);
    } finally {
      setSaving(false);
    }
  };

  const paddingTop = (Platform.OS === "ios" ? 0 : insets.top) + 16;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop,
        paddingBottom: insets.bottom,
      }}
    >
      <ImportPdfHeader onClose={() => router.back()} />

      {phase === "pick" ? (
        <ImportPdfPickPhase
          parseError={parseError}
          parseBusy={parseBusy}
          onPick={() => void pickAndParse()}
        />
      ) : null}

      {phase === "parsing" ? <ImportPdfParsingPhase /> : null}

      {phase === "review" ? (
        <View style={{ minHeight: 0, flex: 1 }}>
          <ImportPdfReviewToolbar
            truncated={truncated}
            omittedLineCount={omittedLineCount}
            filter={filter}
            onFilter={setFilter}
            selectedCount={selectedCount}
            visibleCount={visibleRows.length}
          />

          <FlatList
            data={visibleRows}
            keyExtractor={(item) => item.line.id}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 100,
              gap: 12,
            }}
            renderItem={({ item }) => (
              <ImportPdfRow
                row={item}
                onToggleSelected={() =>
                  updateRow(item.line.id, { selected: !item.selected })
                }
                onEdit={() => openEdit(item)}
                onRemove={() => updateRow(item.line.id, { removed: true })}
              />
            )}
            ListEmptyComponent={
              <Text
                style={{
                  paddingVertical: 32,
                  textAlign: "center",
                  fontFamily: "Inter_400Regular",
                  fontSize: 14,
                  color: colors.mutedText,
                }}
              >
                No transactions in this filter.
              </Text>
            }
          />

          <ImportPdfReviewFooter
            selectedCount={selectedCount}
            saving={saving}
            onImport={() => void handleImportSelected()}
            paddingBottom={Math.max(insets.bottom, 16)}
          />
        </View>
      ) : null}
    </View>
  );
}
