import { Pressable } from "@/components/ui/pressable";
import { EMOJI_CATEGORIES, type EmojiCategory } from "@/constants/emoji-categories";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Feather } from "@expo/vector-icons";
import React, { useMemo, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  visible: boolean;
  selected?: string;
  onClose: () => void;
  onSelect: (emoji: string) => void;
  onClear?: () => void;
};

const COLUMNS = 6;

export function EmojiPickerModal({
  visible,
  selected,
  onClose,
  onSelect,
  onClear,
}: Props) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors } = useThemeColors();
  const [activeId, setActiveId] = useState<string>(
    EMOJI_CATEGORIES[0]?.id ?? "media",
  );

  const active: EmojiCategory = useMemo(
    () => EMOJI_CATEGORIES.find((c) => c.id === activeId) ?? EMOJI_CATEGORIES[0]!,
    [activeId],
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Dismiss"
        style={[styles.overlay, { backgroundColor: colors.overlay }]}
        onPress={onClose}
      >
        <Pressable
          style={[
            styles.sheet,
            {
              paddingBottom: insets.bottom + 16,
              maxHeight: height * 0.78,
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View
            style={[styles.header, { borderBottomColor: colors.separator }]}
          >
            <Text style={[styles.title, { color: colors.text }]}>
              Choose an emoji
            </Text>
            <View style={styles.headerActions}>
              {selected && onClear ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Remove emoji"
                  onPress={() => {
                    onClear();
                    onClose();
                  }}
                  hitSlop={8}
                  style={[
                    styles.removeBtn,
                    { backgroundColor: colors.tertiaryBackground },
                  ]}
                >
                  <Text
                    style={[styles.removeText, { color: colors.secondaryText }]}
                  >
                    Remove
                  </Text>
                </Pressable>
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close"
                hitSlop={12}
                onPress={onClose}
                style={[
                  styles.closeBtn,
                  { backgroundColor: colors.tertiaryBackground },
                ]}
              >
                <Feather name="x" size={18} color={colors.text} />
              </Pressable>
            </View>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryRow}
          >
            {EMOJI_CATEGORIES.map((c) => {
              const isActive = c.id === activeId;
              return (
                <Pressable
                  key={c.id}
                  onPress={() => setActiveId(c.id)}
                  style={({ pressed }) => [
                    styles.categoryChip,
                    {
                      borderColor: isActive ? colors.text : colors.separator,
                      backgroundColor: isActive
                        ? colors.text
                        : colors.tertiaryBackground,
                    },
                    pressed && !isActive ? { opacity: 0.85 } : undefined,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryLabel,
                      {
                        color: isActive
                          ? colors.background
                          : colors.secondaryText,
                      },
                    ]}
                  >
                    {c.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.emojiGrid}
          >
            <View style={styles.emojiWrap}>
              {active.emojis.map((e, idx) => {
                const isSelected = selected === e;
                return (
                  <Pressable
                    key={`${active.id}-${idx}-${e}`}
                    accessibilityRole="button"
                    accessibilityLabel={`Pick emoji ${e}`}
                    onPress={() => {
                      onSelect(e);
                      onClose();
                    }}
                    style={styles.emojiCell}
                  >
                    <View
                      style={[
                        styles.emojiTile,
                        {
                          borderColor: isSelected
                            ? colors.text
                            : "transparent",
                          backgroundColor: isSelected
                            ? colors.tertiaryBackground
                            : colors.background,
                        },
                      ]}
                    >
                      <Text style={{ fontSize: 26, lineHeight: 32 }}>{e}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end" },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontFamily: "Inter_500Medium",
    fontSize: 18,
    lineHeight: 24,
  },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  removeBtn: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  removeText: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    lineHeight: 16,
  },
  closeBtn: {
    height: 40,
    width: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  categoryRow: { paddingHorizontal: 12, paddingTop: 12, gap: 8 },
  categoryChip: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    lineHeight: 16,
  },
  emojiGrid: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 16,
  },
  emojiWrap: { flexDirection: "row", flexWrap: "wrap" },
  emojiCell: {
    width: `${100 / COLUMNS}%`,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  emojiTile: {
    height: 48,
    width: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
  },
});
