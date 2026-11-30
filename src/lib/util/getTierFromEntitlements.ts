import capitalizeFirstLetter from "./capitalizeFirstLetter";

import type { EntitlementsResponse } from "@/lib/providers/billing";

/**
 * Derive a display tier name from aether entitlements.
 * The tier lives in the entitlement whose `featureKey` is `tier` and its value
 * (e.g. free/hobby/pro/team) may arrive JSON-quoted, so strip wrapping quotes.
 * Returns null when no tier entitlement is present.
 */
const getTierFromEntitlements = (
  entitlements: EntitlementsResponse | null | undefined,
): string | null => {
  const raw = entitlements?.entitlements?.find(
    (e) => e.featureKey === "tier",
  )?.value;

  // Aether sends the tier as a JSON string; any other type is not a tier name
  if (typeof raw !== "string") return null;

  const stripped = raw.replace(/^"|"$/g, "");

  if (!stripped) return null;

  return capitalizeFirstLetter(stripped);
};

export default getTierFromEntitlements;
