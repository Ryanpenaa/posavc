// Meta Pixel + preservação dos dados de campanha até o checkout.
//
// O que este módulo faz:
// 1. Instala o Pixel da Meta e dispara PageView uma única vez por carregamento.
// 2. Ao entrar na página, captura e guarda no navegador os parâmetros de
//    campanha (utm_*, fbclid, click_id), para o clique valer mesmo se a
//    pessoa navegar/rolar a página antes de ir ao checkout.
// 3. Monta a URL do checkout anexando esses parâmetros + os cookies do
//    Pixel (_fbp e _fbc), para o checkout/webhook conseguir atribuir a venda.
// 4. Dispara InitiateCheckout no clique do botão de compra, com valor,
//    moeda e um event_id único (deduplicação com evento de servidor).

export const META_PIXEL_ID = "1148065764797606";

const TRACKING_STORAGE_KEY = "viva-melhor-tracking-params";
const TRACKED_PARAM_PREFIXES = ["utm_"];
const TRACKED_PARAMS = new Set(["fbclid", "click_id", "gclid"]);

type FbqFunction = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqFunction;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

let pixelInitialized = false;

function loadPixelScript() {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  } as FbqFunction;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const firstScript = document.getElementsByTagName("script")[0];
  firstScript?.parentNode?.insertBefore(script, firstScript);
}

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

// Captura os parâmetros de campanha da URL atual e mescla com os já
// guardados (os da URL atual vencem). Retorna os parâmetros vigentes.
export function captureTrackingParams(): URLSearchParams {
  const params = new URLSearchParams();
  try {
    const stored = window.localStorage.getItem(TRACKING_STORAGE_KEY);
    if (stored) {
      for (const [key, value] of new URLSearchParams(stored)) params.set(key, value);
    }
    for (const [key, value] of new URLSearchParams(window.location.search)) {
      if (TRACKED_PARAMS.has(key) || TRACKED_PARAM_PREFIXES.some((p) => key.startsWith(p))) {
        params.set(key, value);
      }
    }
    if ([...params.keys()].length > 0) {
      window.localStorage.setItem(TRACKING_STORAGE_KEY, params.toString());
    }
  } catch {
    // Sem acesso ao storage/URL: segue só com o que veio na URL.
  }
  return params;
}

// URL do checkout com UTMs/fbclid guardados + _fbp/_fbc atuais do Pixel.
export function buildCheckoutUrl(baseUrl: string): string {
  try {
    const params = captureTrackingParams();
    const fbp = readCookie("_fbp");
    const fbc = readCookie("_fbc");
    if (fbp) params.set("fbp", fbp);
    if (fbc) params.set("fbc", fbc);
    const query = params.toString();
    return query ? `${baseUrl}?${query}` : baseUrl;
  } catch {
    return baseUrl;
  }
}

// Instala o Pixel, guarda os dados de campanha da entrada e dispara
// PageView + ViewContent uma vez por carregamento da página.
export function initMetaPixel() {
  if (typeof window === "undefined" || pixelInitialized) return;
  pixelInitialized = true;
  captureTrackingParams();
  loadPixelScript();
  window.fbq?.("init", META_PIXEL_ID);
  window.fbq?.("track", "PageView");
  window.fbq?.("track", "ViewContent", {
    content_name: "Sistema Viva Melhor",
    content_ids: ["sistema-viva-melhor"],
    content_type: "product",
    value: 21.9,
    currency: "BRL",
  });
}

// InitiateCheckout no clique para o checkout. O event_id permite
// deduplicar se o mesmo evento também for enviado pelo servidor/checkout.
export function trackInitiateCheckout() {
  if (typeof window === "undefined") return;
  captureTrackingParams();
  if (!window.fbq) initMetaPixel();
  const eventId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `ic-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  window.fbq?.(
    "track",
    "InitiateCheckout",
    {
      content_name: "Sistema Viva Melhor",
      content_ids: ["sistema-viva-melhor"],
      content_type: "product",
      num_items: 1,
      value: 21.9,
      currency: "BRL",
    },
    { eventID: eventId },
  );
}
