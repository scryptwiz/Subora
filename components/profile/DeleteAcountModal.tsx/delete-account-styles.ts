import { StyleSheet } from "react-native";

export const deleteAccountStyles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cancel: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 24,
  },
  headerTitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 24,
  },
  scroll: { flex: 1, paddingHorizontal: 20 },
  hero: { alignItems: "center", gap: 16 },
  alertIcon: {
    height: 64,
    width: 64,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  heroTitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 24,
    lineHeight: 32,
  },
  heroBody: {
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  erasureCard: {
    gap: 12,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  erasureTitle: {
    fontFamily: "Inter_500Medium",
    fontSize: 14,
    lineHeight: 20,
  },
  bulletRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  bullet: {
    marginTop: 6,
    height: 6,
    width: 6,
    borderRadius: 3,
  },
  bulletText: {
    flex: 1,
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  confirmHint: {
    paddingHorizontal: 4,
    fontFamily: "Inter_400Regular",
    fontSize: 14,
    lineHeight: 20,
  },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    fontFamily: "Inter_500Medium",
    fontSize: 16,
  },
  errorBox: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
  },
  errorText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 16,
  },
  deleteBtn: {
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  deleteLabel: {
    fontFamily: "Inter_500Medium",
    fontSize: 16,
    lineHeight: 24,
  },
});
