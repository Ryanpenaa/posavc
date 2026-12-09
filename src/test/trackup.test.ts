import { beforeEach, describe, expect, it, vi } from "vitest";
import { TRACKUP_PRODUCT_ID, trackPlanChoice } from "@/lib/trackup";

describe("TrackUp plan choices", () => {
  beforeEach(() => {
    delete window.trackupPlanChoice;
    document.getElementById("posavc-trackup")?.remove();
  });

  it("sends each deliberate plan choice once through TrackUp", () => {
    const send = vi.fn();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: send };
    trackPlanChoice();
    expect(send).toHaveBeenCalledTimes(1);
    trackPlanChoice();
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("keeps an early choice until the async script loads", () => {
    const script = document.createElement("script");
    script.id = "posavc-trackup";
    document.head.appendChild(script);
    const send = vi.fn();
    trackPlanChoice();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: send };
    script.dispatchEvent(new Event("load"));
    script.dispatchEvent(new Event("load"));
    expect(send).toHaveBeenCalledTimes(1);
  });

  it("does not block checkout when tracking fails or is blocked", () => {
    expect(() => trackPlanChoice()).not.toThrow();
    window.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: () => { throw new Error("offline"); } };
    expect(() => trackPlanChoice()).not.toThrow();
  });
});