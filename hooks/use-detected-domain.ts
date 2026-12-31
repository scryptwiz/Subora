import { useSubscriptionFormStore } from "@/components/add-subscription/brand-preview-card/store";
import { lookupServiceDomain } from "@/lib/service-domain";
import { useEffect } from "react";

const TYPING_PAUSE_MS = 450;

/**
 * Looks up the website for the service being typed in the subscription form.
 * Skipped when a website or emoji is already set. Failures leave the letter tile.
 */
export function useDetectedDomain() {
  const name = useSubscriptionFormStore((s) => s.name);
  const needsDomain = useSubscriptionFormStore(
    (s) => !s.effectiveDomain && !s.iconSlug && !s.emoji,
  );
  const setDetectedDomain = useSubscriptionFormStore((s) => s.setDetectedDomain);

  useEffect(() => {
    if (!needsDomain || !name.trim()) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const domain = await lookupServiceDomain(name, controller.signal);
        if (domain && !controller.signal.aborted) {
          setDetectedDomain(name, domain);
        }
      } catch {
        // Offline or service unavailable: the user can still type a website.
      }
    }, TYPING_PAUSE_MS);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [name, needsDomain, setDetectedDomain]);
}
