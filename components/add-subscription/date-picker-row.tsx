import { useThemeColors } from "@/hooks/use-theme-colors";
import { Typography } from "@/theme/typography";
import { Feather } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { DetailRow } from "./form-fields";

type Props = {
  icon: React.ComponentProps<typeof Feather>["name"];
  title: string;
  value: Date;
  onChange: (date: Date) => void;
  formatValue: (date: Date) => string;
  minimumDate?: Date;
  maximumDate?: Date;
};

export function DatePickerRow({
  icon,
  title,
  value,
  onChange,
  formatValue,
  minimumDate,
  maximumDate,
}: Props) {
  const { colors, scheme } = useThemeColors();
  const [iosOpen, setIosOpen] = useState(false);
  const [draft, setDraft] = useState<Date>(value);

  const openPicker = () => {
    if (Platform.OS === "android") {
      DateTimePickerAndroid.open({
        value,
        mode: "date",
        minimumDate,
        maximumDate,
        onChange: (event, selected) => {
          if (event.type === "set" && selected) {
            onChange(selected);
          }
        },
      });
      return;
    }

    setDraft(value);
    setIosOpen(true);
  };

  const confirm = () => {
    onChange(draft);
    setIosOpen(false);
  };

  return (
    <>
      <DetailRow
        icon={icon}
        title={title}
        value={formatValue(value)}
        onPress={openPicker}
      />

      <Modal
        visible={iosOpen}
        transparent
        animationType="fade"
        presentationStyle="overFullScreen"
        statusBarTranslucent
        onRequestClose={() => setIosOpen(false)}
      >
        <View style={styles.modalContainer}>
          <Pressable
            style={[styles.backdrop, { backgroundColor: colors.overlay }]}
            onPress={() => setIosOpen(false)}
          />
          <View
            style={[
              styles.pickerWrapper,
              {
                borderTopColor: colors.separator,
                backgroundColor: colors.secondaryBackground,
              },
            ]}
          >
            <View style={styles.header}>
              <Pressable hitSlop={8} onPress={() => setIosOpen(false)}>
                <Text
                  style={[styles.cancelText, { color: colors.secondaryText }]}
                >
                  Cancel
                </Text>
              </Pressable>
              <Text style={[styles.titleText, { color: colors.text }]}>
                {title}
              </Text>
              <Pressable hitSlop={8} onPress={confirm}>
                <Text style={[styles.confirmText, { color: colors.link }]}>
                  Done
                </Text>
              </Pressable>
            </View>
            <DateTimePicker
              value={draft}
              mode="date"
              display="spinner"
              themeVariant={scheme}
              minimumDate={minimumDate}
              maximumDate={maximumDate}
              onChange={(_, selected) => {
                if (selected) setDraft(selected);
              }}
              style={[
                styles.datePicker,
                { backgroundColor: colors.secondaryBackground },
              ]}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  pickerWrapper: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingBottom: 32,
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  cancelText: { ...Typography.smallMedium },
  titleText: { ...Typography.smallMedium },
  confirmText: { ...Typography.smallMedium },
  datePicker: {},
});
