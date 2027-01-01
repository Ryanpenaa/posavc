import { buildIgrejaCheckoutUrl, captureIgrejaAttribution } from "./igreja-attribution";

// All DOM access starts after React's hydration and is cleaned up on unmount.
export function setupIgrejaPage(root: HTMLElement): () => void {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const copies: Element[] = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const find = <T extends HTMLElement>(id: string) => root.querySelector<T>(`#${id}`);
  // Horizontal off-screen slides need preloading when their strip approaches,
  // otherwise a paused carousel can keep its later images lazy indefinitely.
  const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.querySelectorAll<HTMLImageElement>("img").forEach((image) => { image.loading = "eager"; });
      observer?.unobserve(entry.target);
    }
  }, { rootMargin: "300px 0px" });
  captureIgrejaAttribution();
  for (const anchor of root.querySelectorAll<HTMLAnchorElement>("a.buy")) {
    const base = anchor.getAttribute("href") ?? "";
    anchor.href = buildIgrejaCheckoutUrl(base);
    anchor.addEventListener("click", () => { anchor.href = buildIgrejaCheckoutUrl(base); }, options);
  }
  for (const [trackId, buttonId] of [["track", "pause"], ["activityTrack", "activityPause"]]) {
    if (!trackId || !buttonId) continue;
    const track = find(trackId), button = find<HTMLButtonElement>(buttonId);
    if (!track || !button) continue;
    for (const original of Array.from(track.children)) {
      const copy = original.cloneNode(true) as HTMLElement;
      copy.classList.add("loop-copy");
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
      copies.push(copy);
    }
    const update = (paused: boolean) => {
      track.classList.toggle("paused", paused);
      button.textContent = paused ? "Retomar carrossel" : "Pausar carrossel";
      button.setAttribute("aria-pressed", String(paused));
    };
    update(reducedMotion.matches);
    button.addEventListener("click", () => update(!track.classList.contains("paused")), options);
    reducedMotion.addEventListener("change", () => update(reducedMotion.matches), options);
  }

  const reviews = find("reviewsWindow");
  root.querySelectorAll(".marquee, .reviews-window").forEach((strip) => observer?.observe(strip));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>("#reviewDots button"));
  const cards = reviews ? Array.from(reviews.children) as HTMLElement[] : [];
  let reviewIndex = 0;
  const mark = (index: number) => {
    reviewIndex = index;
    dots.forEach((dot, n) => {
      dot.classList.toggle("active", n === index);
      dot.setAttribute("aria-current", n === index ? "true" : "false");
    });
  };
  const go = (index: number) => {
    if (!reviews || !cards.length) return;
    const next = (index + cards.length) % cards.length;
    const card = cards[next], first = cards[0];
    if (!card || !first) return;
    reviews.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reducedMotion.matches ? "instant" : "smooth" });
    mark(next);
  };
  find("reviewPrev")?.addEventListener("click", () => go(reviewIndex - 1), options);
  find("reviewNext")?.addEventListener("click", () => go(reviewIndex + 1), options);
  dots.forEach((dot, index) => dot.addEventListener("click", () => go(index), options));
  reviews?.addEventListener("scroll", () => {
    const first = cards[0];
    if (!first) return;
    let best = 0, distance = Infinity;
    cards.forEach((card, index) => {
      const delta = Math.abs(card.offsetLeft - first.offsetLeft - reviews.scrollLeft);
      if (delta < distance) { best = index; distance = delta; }
    });
    mark(best);
  }, options);
  reviews?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      go(reviewIndex + (event.key === "ArrowRight" ? 1 : -1));
    }
  }, options);

  const opener = find<HTMLButtonElement>("reviewOpen"), form = find<HTMLFormElement>("reviewForm");
  opener?.addEventListener("click", () => {
    if (!form) return;
    const open = form.hidden;
    form.hidden = !open;
    opener.setAttribute("aria-expanded", String(open));
    opener.textContent = open ? "Fechar avaliação" : "Deixar minha avaliação";
    if (open) find<HTMLInputElement>("reviewName")?.focus();
  }, options);
  const radios = Array.from(form?.querySelectorAll<HTMLInputElement>("input[name=rating]") ?? []);
  radios.forEach((radio) => radio.addEventListener("change", () => {
    radios.forEach((item) => item.parentElement?.classList.toggle("selected", Number(item.value) <= Number(radio.value)));
  }, options));
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const feedback = find("reviewFeedback");
    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = "✓ Demonstração concluída. Sua avaliação não foi enviada, armazenada ou publicada.";
    }
    form.reset();
    radios.forEach((radio) => radio.parentElement?.classList.remove("selected"));
  }, options);
  root.dataset["ready"] = "true";
  return () => {
    controller.abort();
    observer?.disconnect();
    copies.forEach((copy) => copy.remove());
    delete root.dataset["ready"];
  };
}
