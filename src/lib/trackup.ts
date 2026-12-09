export const TRACKUP_PRODUCT_ID = "550e2d90-ab0d-4212-90a1-cd50cc50100e";
export const TRACKUP_SCRIPT_URL = `https://painelpessoallow.lovable.app/trackup-site.js?product=${TRACKUP_PRODUCT_ID}`;

declare global {
  interface Window {
    trackupPlanChoice?: Record<string, () => void>;
  }
}

// TrackUp does not automatically recognise Wiven links. Use its public plan
// choice API for these links and for the basic-plan modal, without calling fbq.
export function trackPlanChoice() {
  if (typeof window === "undefined") return;
  const send = () => {
    try { window.trackupPlanChoice?.[TRACKUP_PRODUCT_ID]?.(); }
    catch { /* Tracking must never prevent a purchase or opening the offer. */ }
  };
  if (window.trackupPlanChoice?.[TRACKUP_PRODUCT_ID]) send();
  else document.getElementById("posavc-trackup")?.addEventListener("load", send, { once: true });
}