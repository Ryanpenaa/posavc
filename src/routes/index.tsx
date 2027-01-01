import { useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import approvedPage from "../lib/igreja-page.html?raw";
import { setupIgrejaPage } from "../lib/igreja-page";

const title = "Nosso Ano com Jesus • Ano Litúrgico 2027";
const description = "Ensine a fé católica às crianças com 68 páginas ilustradas do Ano Litúrgico 2027. Plano Básico por R$ 10,00 e Completo com quatro bônus por R$ 18,95.";
const image = "https://igrejadobem.lovable.app/nosso-ano-2027/02-capa-e-amostras-ilustradas-reais-do-material-nosso-ano-com-jesus-2027.webp";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://igrejadobem.lovable.app/" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: "https://igrejadobem.lovable.app/" }],
  }),
});

function Landing() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    return setupIgrejaPage(root.current);
  }, []);
  // Static owner-approved HTML, never visitor input; scripts removed at extraction.
  return <div ref={root} data-testid="igreja-page" dangerouslySetInnerHTML={{ __html: approvedPage }} />;
}
