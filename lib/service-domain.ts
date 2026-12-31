import { findPreset } from "./subscriptions";

// Free and keyless, but with no uptime guarantee.
const COMPANY_SEARCH = "https://autocomplete.clearbit.com/v1/companies/suggest";
const MIN_LOOKUP_LENGTH = 3;

const PLAN_WORDS =
  /\s+(premium|pro|plus|family|student|individual|duo|basic|standard|business|team|teams|personal|unlimited|subscription|membership|plan|monthly|yearly|annual)$/i;

// Everyday bills that would otherwise match an unrelated company.
const GENERIC_NAMES = new Set(
  "rent landlord gym insurance phone mobile internet wifi broadband electricity power water gas heating mortgage loan parking school tuition car house home health music news storage cloud hosting domain email vpn tv cable childcare cleaning donation charity savings tax taxes bills food groceries".split(
    " ",
  ),
);

const GLOBAL_SHORT_TLDS = new Set(["ai", "co", "fm", "gg", "io", "ly", "me", "so", "to", "tv"]);

type Company = { name: string; domain: string };

function normalize(value: string): string {
  return value
    .normalize("NFD")
    .toLowerCase()
    .replace(/\+/g, "plus")
    .replace(/&/g, "and")
    .replace(/[^\p{L}\p{N}]/gu, "");
}

function nameVariants(name: string): string[] {
  const full = name.trim();
  let base = full;
  while (PLAN_WORDS.test(base)) base = base.replace(PLAN_WORDS, "");
  return base === full ? [full] : [full, base];
}

export function knownServiceDomain(name: string): string | undefined {
  for (const variant of nameVariants(name)) {
    const preset = findPreset(variant);
    if (preset) return preset.domain;
  }
  return undefined;
}

// A country-only site is often an unrelated business with the same name.
function isCountrySite(domain: string): boolean {
  const tld = domain.split(".").pop() ?? "";
  return tld.length === 2 && !GLOBAL_SHORT_TLDS.has(tld);
}

export function pickCompany(
  query: string,
  companies: Company[],
): Company | undefined {
  const key = normalize(query);
  if (!key) return undefined;
  const sameName = (c: Company) => normalize(c.name) === key;
  const sameDomain = (c: Company) =>
    normalize(c.domain.split(".")[0] ?? "") === key;
  const candidates = companies.filter((c) => !isCountrySite(c.domain));
  return (
    candidates.find((c) => sameName(c) && sameDomain(c)) ??
    candidates.find((c) => sameName(c) || sameDomain(c))
  );
}

async function fetchCompanies(
  query: string,
  signal?: AbortSignal,
): Promise<Company[]> {
  const res = await fetch(
    `${COMPANY_SEARCH}?query=${encodeURIComponent(query)}`,
    { signal },
  );
  if (!res.ok) throw new Error(`Company search failed (${res.status})`);
  const body: unknown = await res.json();
  if (!Array.isArray(body)) return [];
  return body.filter(
    (c): c is Company =>
      typeof c?.name === "string" && typeof c?.domain === "string",
  );
}

const cache = new Map<string, string | undefined>();

export async function lookupServiceDomain(
  name: string,
  signal?: AbortSignal,
): Promise<string | undefined> {
  const cacheKey = name.trim().toLowerCase();
  if (cache.has(cacheKey)) return cache.get(cacheKey);

  let domain: string | undefined;
  for (const variant of nameVariants(name)) {
    if (variant.length < MIN_LOOKUP_LENGTH) continue;
    if (GENERIC_NAMES.has(variant.toLowerCase())) continue;
    domain = pickCompany(variant, await fetchCompanies(variant, signal))?.domain;
    if (domain) break;
  }
  cache.set(cacheKey, domain);
  return domain;
}
