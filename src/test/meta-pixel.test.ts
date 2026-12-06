import { beforeEach, describe, expect, it } from "vitest";

import {
  initializeMetaPixel,
  META_PIXEL_BOOTSTRAP,
  META_PIXEL_ID,
  trackInitiateCheckout,
} from "@/lib/meta-pixel";

describe("Meta Pixel", () => {
  beforeEach(() => {
    delete window.fbq;
    delete window._fbq;
    delete window.__posAvcPixelInitialized;
    delete window.__posAvcLandingTracked;
    document.getElementById("posavc-meta-pixel")?.remove();
  });

  it("registers the landing visit from the initial HTML without duplicate events", () => {
    new Function(META_PIXEL_BOOTSTRAP)();
    initializeMetaPixel();

    expect(window.fbq?.queue).toEqual([
      ["init", META_PIXEL_ID],
      ["track", "PageView"],
      [
        "track",
        "ViewContent",
        {
          content_name: "Kit Comunicação Pós-AVC",
          content_type: "product",
          content_ids: ["kit-comunicacao-pos-avc"],
          currency: "BRL",
          value: 12.9,
        },
      ],
    ]);
    expect(document.querySelectorAll("#posavc-meta-pixel")).toHaveLength(1);
  });

  it("keeps checkout tracking available after the early bootstrap", () => {
    new Function(META_PIXEL_BOOTSTRAP)();
    trackInitiateCheckout(19.99, "premium");

    const checkoutEvents = window.fbq?.queue?.filter(
      (args) => args[0] === "track" && args[1] === "InitiateCheckout",
    );
    expect(checkoutEvents).toHaveLength(1);
    expect(checkoutEvents?.[0]?.[2]).toMatchObject({ value: 19.99, plan: "premium" });
  });

  it("initializes only once when the early bootstrap is unavailable", () => {
    initializeMetaPixel();
    initializeMetaPixel();

    const pageViews = window.fbq?.queue?.filter(
      (args) => args[0] === "track" && args[1] === "PageView",
    );
    expect(pageViews).toHaveLength(1);
    expect(document.querySelectorAll("#posavc-meta-pixel")).toHaveLength(1);
  });
});
