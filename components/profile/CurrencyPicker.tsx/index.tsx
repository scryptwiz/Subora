import { SUPPORTED_CURRENCIES } from "@/constants/currencies";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  visible: boolean;
  selectedCode: string;
  onClose: () => void;
  onSelect: (code: string) => void;
};

export function CurrencyPickerModal({
  visible,
  selectedCode,
  onClose,
  onSelect,
}: Props) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { colors } = useThemeColors();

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
            styles.modalContainer,
            {
              paddingBottom: insets.bottom + 16,
              maxHeight: height * 0.72,
              borderColor: colors.separator,
              backgroundColor: colors.secondaryBackground,
            },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View
            style={[styles.header, { borderBottomColor: colors.separator }]}
          >
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Display currency
            </Text>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 8,
              paddingBottom: 8,
            }}
          >
            {SUPPORTED_CURRENCIES.map((c) => {
              const active = c.code === selectedCode;
              return (
                <Pressable
                  key={c.code}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    onSelect(c.code);
                    onClose();
                  }}
                  style={[
                    styles.rowItem,
                    {
                      borderColor: active ? colors.text : colors.separator,
                      backgroundColor: active
                        ? colors.tertiaryBackground
                        : colors.background,
                    },
                  ]}
                >
                  <View>
                    <Text style={[styles.rowTitle, { color: colors.text }]}>
                      {c.code}
                    </Text>
                    <Text
                      style={[
                        styles.rowSubtitle,
                        { color: colors.secondaryText },
                      ]}
                    >
                      {c.label}
                    </Text>
                  </View>
                  {active ? (
                    <Feather name="check" size={20} color={colors.text} />
                  ) : null}
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    padding: 20,
  },
  headerTitle: {
    ...Typography.subheadingMedium,
  },
  rowItem: {
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  rowTitle: {
    ...Typography.bodyMedium,
  },
  rowSubtitle: {
    marginTop: 2,
    ...Typography.xs,
  },
});
