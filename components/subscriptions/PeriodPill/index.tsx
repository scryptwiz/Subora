import { Pressable } from "@/components/ui/pressable";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { Feather } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
  Modal,
  Platform,
  Text,
  useWindowDimensions,
  View,
  type View as RNView,
} from "react-native";

export type Period = "month" | "year" | "all";

const LABELS: Record<Period, string> = {
  month: "Month",
  year: "Year",
  all: "All time",
};

type Props = {
  value: Period;
  options?: Period[];
  onChange: (next: Period) => void;
};

type Anchor = { x: number; y: number; width: number; height: number };

const MENU_WIDTH = 160;
const MENU_GAP = 6;

export function PeriodPill({
  value,
  options = ["month", "year", "all"],
  onChange,
}: Props) {
  const { colors, isDark } = useThemeColors();
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState<Anchor | null>(null);
  const triggerRef = useRef<RNView>(null);
  const { width: windowWidth } = useWindowDimensions();

  const openMenu = () => {
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      setAnchor({ x, y, width, height });
      setOpen(true);
    });
  };

  const handleSelect = (next: Period) => {
    setOpen(false);
    onChange(next);
  };

  return (
    <>
      <Pressable
        ref={triggerRef}
        onPress={openMenu}
        style={({ pressed }) => [
          {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: colors.separator,
            backgroundColor: colors.secondaryBackground,
            paddingVertical: 8,
            paddingLeft: 12,
            paddingRight: 10,
            minHeight: 36,
          },
          pressed ? { opacity: 0.85 } : undefined,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Period: ${LABELS[value]}`}
      >
        <Text
          style={{
            fontFamily: "Inter_500Medium",
            fontSize: 12,
            color: colors.text,
          }}
        >
          {LABELS[value]}
        </Text>
        <Feather name="chevron-down" size={14} color={colors.mutedText} />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={{ flex: 1 }} onPress={() => setOpen(false)}>
          {anchor ? (
            <View
              style={[
                {
                  position: "absolute",
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: colors.separator,
                  backgroundColor: colors.secondaryBackground,
                  paddingVertical: 4,
                  top: anchor.y + anchor.height + MENU_GAP,
                  right: Math.max(windowWidth - (anchor.x + anchor.width), 8),
                  width: MENU_WIDTH,
                },
                Platform.select({
                  ios: {
                    shadowColor: "#000",
                    shadowOpacity: isDark ? 0.28 : 0.08,
                    shadowRadius: 16,
                    shadowOffset: { width: 0, height: 8 },
                  },
                  android: { elevation: 8 },
                }),
              ]}
            >
              {options.map((opt) => {
                const active = opt === value;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => handleSelect(opt)}
                    style={({ pressed }) => [
                      {
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingHorizontal: 16,
                        paddingVertical: 10,
                      },
                      pressed ? { opacity: 0.8 } : undefined,
                    ]}
                  >
                    <Text
                      style={{
                        fontFamily: "Inter_500Medium",
                        fontSize: 12,
                        color: active ? colors.text : colors.secondaryText,
                      }}
                    >
                      {LABELS[opt]}
                    </Text>
                    {active ? (
                      <Feather name="check" size={14} color={colors.text} />
                    ) : null}
                  </Pressable>
                );
              })}
            </View>
          ) : null}
        </Pressable>
      </Modal>
    </>
  );
}
