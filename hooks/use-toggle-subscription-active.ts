import { useSubscriptions } from "@/contexts/subscriptions-context";
import type { Subscription } from "@/lib/subscriptions";
import { useCallback } from "react";
import { Alert } from "react-native";

/** Asks before deactivating; reactivating is harmless, so it applies directly. */
export function useToggleSubscriptionActive() {
  const { setSubscriptionActive } = useSubscriptions();

  return useCallback(
    (sub: Subscription) => {
      const apply = async (next: boolean) => {
        try {
          await setSubscriptionActive(sub.id, next);
        } catch (e) {
          Alert.alert(
            next ? "Reactivate failed" : "Deactivate failed",
            e instanceof Error ? e.message : "Try again in a moment.",
          );
        }
      };

      if (!sub.active) {
        void apply(true);
        return;
      }

      Alert.alert(
        `Deactivate ${sub.name}?`,
        "Subora will stop counting it in your spend and stop renewal reminders. This does not cancel it with the provider. To reactivate it, swipe it right in your subscriptions list.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Deactivate", onPress: () => void apply(false) },
        ],
        { cancelable: true },
      );
    },
    [setSubscriptionActive],
  );
}
