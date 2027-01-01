export const IGREJA_STORAGE_KEY = "igreja-nosso-ano-2027-attribution";
export const IGREJA_CHECKOUTS = {
  basico: "https://app.zuptos.com.br/checkout/8381ce8eeeb48217",
  completo: "https://app.zuptos.com.br/checkout/648ca2259cee59a0",
} as const;

// Reserved for a future owner-provided integration. No script or event is sent.
export const IGREJA_TRACKING_CONFIG = { enabled: false } as const;

function accepted(key: string, value: string) {
  return (key.startsWith("utm_") || key === "fbclid" || key === "click_id") && value.length > 0 && value.length <= 500;
}

export function captureIgrejaAttribution(): URLSearchParams {
  const result = new URLSearchParams();
  if (typeof window === "undefined") return result;
  try {
    const stored = new URLSearchParams(window.localStorage.getItem(IGREJA_STORAGE_KEY) ?? "");
    for (const [key, value] of stored) if (accepted(key, value)) result.set(key, value);
  } catch { /* Storage can be blocked; the current URL still works. */ }
  for (const [key, value] of new URLSearchParams(window.location.search)) {
    if (accepted(key, value)) result.set(key, value);
  }
  try {
    if (result.size) window.localStorage.setItem(IGREJA_STORAGE_KEY, result.toString());
  } catch { /* Attribution must not prevent buying. */ }
  return result;
}

export function buildIgrejaCheckoutUrl(base: string): string {
  const url = new URL(base);
  for (const [key, value] of captureIgrejaAttribution()) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}
