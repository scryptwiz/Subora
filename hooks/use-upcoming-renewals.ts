import { nextRenewalIso } from "@/lib/billing-date";
import type { Subscription } from "@/lib/subscriptions";
import { useEffect, useMemo, useState } from "react";
import { AppState } from "react-native";

const startOfToday = () => new Date().setHours(0, 0, 0, 0);

/**
 * Moves renewals that have passed on to their next date. Recalculates when the
 * app is reopened on a new day, since the list may still be in memory.
 */
export function useUpcomingRenewals(
  subscriptions: Subscription[],
): Subscription[] {
  const [today, setToday] = useState(startOfToday);

  useEffect(() => {
    const listener = AppState.addEventListener("change", (state) => {
      if (state === "active") setToday(startOfToday());
    });
    return () => listener.remove();
  }, []);

  return useMemo(
    () =>
      subscriptions.map((sub) => {
        const nextRenewal = nextRenewalIso(
          sub.nextRenewal,
          sub.billingCycle,
          new Date(today),
        );
        return nextRenewal === sub.nextRenewal ? sub : { ...sub, nextRenewal };
      }),
    [subscriptions, today],
  );
}
