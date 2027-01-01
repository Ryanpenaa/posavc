import { afterEach, describe, expect, it, vi } from "vitest";
import approvedPage from "../lib/igreja-page.html?raw";
import { setupIgrejaPage } from "../lib/igreja-page";

let cleanup: (() => void) | undefined;
afterEach(() => { cleanup?.(); cleanup = undefined; document.body.innerHTML = ""; vi.restoreAllMocks(); });
function mount() {
  const root = document.createElement("div");
  root.innerHTML = approvedPage;
  document.body.appendChild(root);
  cleanup = setupIgrejaPage(root);
  return root;
}
describe("approved Igreja page", () => {
  it("keeps eight principal and ten alternating activity previews, with a single copy per loop", () => {
    const root = mount();
    expect(root.querySelectorAll("#track > .slide:not(.loop-copy)")).toHaveLength(8);
    const activities = [...root.querySelectorAll("#activityTrack > .slide:not(.loop-copy) small")];
    expect(activities).toHaveLength(10);
    activities.forEach((item, index) => expect(item.textContent).toBe(index % 2 === 0 ? "Colorida" : "Preto e branco"));
    cleanup?.();
    cleanup = setupIgrejaPage(root);
    expect(root.querySelectorAll("#track > .loop-copy")).toHaveLength(8);
    expect(root.querySelectorAll("#activityTrack > .loop-copy")).toHaveLength(10);
  });
  it("pauses a loop when its visible control is pressed", () => {
    const root = mount();
    root.querySelector<HTMLButtonElement>("#pause")?.click();
    expect(root.querySelector("#track")).toHaveClass("paused");
    expect(root.querySelector("#pause")?.textContent).toBe("Retomar carrossel");
  });
  it("never starts autoplay for reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn() } as unknown as MediaQueryList);
    const root = mount();
    expect(root.querySelector("#track")).toHaveClass("paused");
    expect(root.querySelector("#activityTrack")).toHaveClass("paused");
  });
  it("keeps reviews as a local demonstration without sending or saving them", () => {
    const root = mount();
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const storageSpy = vi.spyOn(Storage.prototype, "setItem");
    root.querySelector<HTMLButtonElement>("#reviewOpen")?.click();
    const form = root.querySelector<HTMLFormElement>("#reviewForm")!;
    expect(form.hidden).toBe(false);
    root.querySelector<HTMLInputElement>("#reviewName")!.value = "Teste";
    root.querySelector<HTMLInputElement>('input[name="rating"][value="4"]')!.checked = true;
    root.querySelector<HTMLTextAreaElement>("#reviewComment")!.value = "Demonstração";
    const event = new Event("submit", { bubbles: true, cancelable: true });
    form.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(root.querySelector("#reviewFeedback")).toHaveTextContent("não foi enviada, armazenada ou publicada");
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(storageSpy).not.toHaveBeenCalled();
    expect(root.querySelectorAll(".review-card")).toHaveLength(5);
  });
});
