import { beforeEach, describe, expect, it, vi } from "vitest";
import { TRACKUP_PRODUCT_ID, checkoutUrl, trackCheckout } from "@/lib/trackup";

const checkout = "https://checkout.wiven.com.br/checkout/cmxfg9g58008301pmjg3o0eg7?offer=VKDBLV6";

describe("TrackUp plan choices", () => {
  beforeEach(() => {
    delete window.trackupPlanChoice;
    document.getElementById("posavc-trackup")?.remove();
  });

  it("sends each deliberate plan choice once through TrackUp", () => {
    const send = vi.fn();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: send };
    trackCheckout(checkout);
    expect(send).toHaveBeenCalledTimes(1);
    trackCheckout(checkout);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("keeps an early choice until the async script loads", () => {
    const script = document.createElement("script");
    script.id = "posavc-trackup";
    document.head.appendChild(script);
    const send = vi.fn();
    trackCheckout(checkout);
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: send };
    script.dispatchEvent(new Event("load"));
    script.dispatchEvent(new Event("load"));
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("does not block checkout when tracking fails or is blocked", () => {
    expect(() => trackCheckout(checkout)).not.toThrow();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: () => { throw new Error("offline"); } };
    expect(() => trackCheckout(checkout)).not.toThrow();
  });

  it("does not report checkout for plan anchors or informational navigation", () => {
    const send = vi.fn();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: send };
    trackCheckout("#oferta");
    trackCheckout("https://posavc.lovable.app/#oferta");
    trackCheckout("https://checkout.wiven.com.br/");
    expect(send).not.toHaveBeenCalled();
  });

  it("preserves supplied ad IDs and UTMs without replacing the chosen offer", () => {
    const result = new URL(checkoutUrl(checkout, "?utm_source=facebook&utm_campaign=kit&campaign_id=123&adset_id=456&ad_id=789&fbclid=click-test&offer=wrong&email=private@example.com"));
    expect(result.searchParams.get("offer")).toBe("VKDBLV6");
    expect(result.searchParams.get("utm_source")).toBe("facebook");
    expect(result.searchParams.get("utm_campaign")).toBe("kit");
    expect(result.searchParams.get("campaign_id")).toBe("123");
    expect(result.searchParams.get("adset_id")).toBe("456");
    expect(result.searchParams.get("ad_id")).toBe("789");
    expect(result.searchParams.get("fbclid")).toBe("click-test");
    expect(result.searchParams.has("email")).toBe(false);
    expect(result.searchParams.has("sck")).toBe(false);
  });

  it("does not invent missing attribution and rejects oversized values", () => {
    expect(checkoutUrl(checkout, "")).toBe(checkout);
    expect(new URL(checkoutUrl(checkout, "?utm_source=" + "x".repeat(501))).searchParams.has("utm_source")).toBe(false);
  });
});