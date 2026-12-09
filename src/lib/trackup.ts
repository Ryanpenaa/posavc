export const TRACKUP_PRODUCT_ID = "550e2d90-ab0d-4212-90a1-cd50cc50100e";
export const TRACKUP_SCRIPT_URL = `https://painelpessoallow.lovable.app/trackup-site.js?product=${TRACKUP_PRODUCT_ID}`;

declare global {
  interface Window {
    trackupPlanChoice?: Record<string, () => void>;
  }
}

const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "campaign_id", "adset_id", "ad_id", "fbclid", "gclid", "ttclid", "src", "sck"];

// Forward only supplied attribution; never overwrite the selected offer or
// manufacture a visit code in an undocumented Wiven parameter.
export function checkoutUrl(base: string, search: string) {
  const url = new URL(base);
  const params = new URLSearchParams(search);
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value && value.length <= 500 && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}

// The hosted script does not detect Wiven. Use its public API only when
// proceeding to that checkout, never for plan scrolling or offer modals.
export function trackCheckout(href: string) {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(href);
    if (url.protocol !== "https:" || url.hostname !== "checkout.wiven.com.br" || !url.pathname.startsWith("/checkout/")) return;
  } catch { return; }
  const send = () => {
    try { window.trackupPlanChoice?.[TRACKUP_PRODUCT_ID]?.(); }
    catch { /* Tracking must never prevent a purchase or opening the offer. */ }
  };
  if (window.trackupPlanChoice?.[TRACKUP_PRODUCT_ID]) send();
  else document.getElementById("posavc-trackup")?.addEventListener("load", send, { once: true });
}