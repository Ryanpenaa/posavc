import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildIgrejaCheckoutUrl, captureIgrejaAttribution, IGREJA_CHECKOUTS, IGREJA_STORAGE_KEY, IGREJA_TRACKING_CONFIG } from "../lib/igreja-attribution";

describe("Igreja offer attribution", () => {
  beforeEach(() => { localStorage.clear(); window.history.replaceState({}, "", "/"); vi.restoreAllMocks(); });
  it("keeps both approved checkouts without changing their offers", () => {
    expect(buildIgrejaCheckoutUrl(IGREJA_CHECKOUTS.basico)).toBe("https://app.zuptos.com.br/checkout/8381ce8eeeb48217");
    expect(buildIgrejaCheckoutUrl(IGREJA_CHECKOUTS.completo)).toBe("https://app.zuptos.com.br/checkout/648ca2259cee59a0");
  });
  it("preserves incoming UTMs, fbclid and click_id after leaving the entry URL", () => {
    window.history.replaceState({}, "", "/?utm_source=facebook&utm_custom=igreja&fbclid=fb123&click_id=c123");
    captureIgrejaAttribution();
    window.history.replaceState({}, "", "/");
    const url = new URL(buildIgrejaCheckoutUrl(IGREJA_CHECKOUTS.completo));
    expect(url.searchParams.get("utm_source")).toBe("facebook");
    expect(url.searchParams.get("utm_custom")).toBe("igreja");
    expect(url.searchParams.get("fbclid")).toBe("fb123");
    expect(url.searchParams.get("click_id")).toBe("c123");
  });
  it("never reads old-product attribution or private URL fields", () => {
    localStorage.setItem("viva-melhor-tracking-params", "utm_source=old");
    window.history.replaceState({}, "", "/?email=private&token=secret");
    expect(captureIgrejaAttribution().toString()).toBe("");
    expect(localStorage.getItem(IGREJA_STORAGE_KEY)).toBeNull();
  });
  it("uses the new entry campaign over stored campaign values", () => {
    localStorage.setItem(IGREJA_STORAGE_KEY, "utm_source=previous");
    window.history.replaceState({}, "", "/?utm_source=current");
    expect(captureIgrejaAttribution().get("utm_source")).toBe("current");
  });
  it("keeps current attribution when storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
    window.history.replaceState({}, "", "/?click_id=entry");
    expect(new URL(buildIgrejaCheckoutUrl(IGREJA_CHECKOUTS.basico)).searchParams.get("click_id")).toBe("entry");
  });
  it("leaves tracking disabled with no product IDs", () => {
    expect(IGREJA_TRACKING_CONFIG).toEqual({ enabled: false });
  });
});
