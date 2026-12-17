import "../radiestesia.css";
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { buildCheckoutUrl, captureTrackingParams, trackInitiateCheckout } from "../lib/meta-pixel";
import {
  ArrowRight,
  Check,
  Compass,
  Download,
  Flower2,
  HeartHandshake,
  ListChecks,
  LockKeyhole,
  Printer,
  Sparkles,
  TabletSmartphone,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Sistema Viva Melhor de Radiestesia | Ler, Emitir e Registrar" },
      {
        name: "description",
        content:
          "Sistema completo de radiestesia em PDF: 60 gráficos para ler a sessão, 24 placas emissoras, ficha de atendimento e guias da Ana. Para atender ou usar em casa.",
      },
      { property: "og:title", content: "Sistema Viva Melhor de Radiestesia — Ler, Emitir e Registrar" },
      {
        property: "og:description",
        content:
          "Não é só gráfico solto: leia a sessão, emita com placas e registre a evolução, num sistema só.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://radiestia.lovable.app/mockup-sistema-viva-melhor.svg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://radiestia.lovable.app/mockup-sistema-viva-melhor.svg" },
    ],
  }),
});

const OFFER_ANCHOR = "#oferta";
// Microsoft Clarity (mapa de calor + gravacao de sessao, gratis).
// Preencher com o ID do projeto criado em clarity.microsoft.com para ativar.
const CLARITY_PROJECT_ID = "";
function loadClarity() {
  if (!CLARITY_PROJECT_ID || typeof window === "undefined") return;
  const w = window as unknown as { clarity?: (...args: unknown[]) => void };
  if (w.clarity) return;
  const queue: unknown[][] = [];
  w.clarity = (...args: unknown[]) => queue.push(args);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
  document.head.appendChild(script);
}
const CHECKOUT_URL = "https://checkout.kitmakers.online/VCCL1O8SDCX5";
// Ao entrar, guarda UTMs/fbclid/click_id no navegador (captureTrackingParams)
// e monta o link do checkout com esses dados + _fbp/_fbc do Meta Pixel,
// para a venda ser atribuída ao anúncio certo mesmo após navegar na página.
function useCheckoutUrl() {
  const [href, setHref] = useState(CHECKOUT_URL);

  useEffect(() => {
    loadClarity();
    captureTrackingParams();
    setHref(buildCheckoutUrl(CHECKOUT_URL));
  }, []);

  return href;
}

const pains = [
  {
    title: "Trava na primeira pergunta",
    text: "O pêndulo está na mão, o tema apareceu — e some a pergunta seguinte.",
  },
  {
    title: "Sempre os mesmos gráficos",
    text: "Você gira entre dois ou três gráficos conhecidos e sente que a sessão não aprofunda.",
  },
  {
    title: "Gráfico solto da internet",
    text: "Cada um num padrão, sem explicação do que perguntar nem de como interpretar a resposta.",
  },
  {
    title: "Não sabe a ordem",
    text: "Tema, causa, intensidade, próximo passo… sem sequência, a condução vira improviso.",
  },
];

const audiences = [
  {
    icon: Compass,
    title: "Quem já atende com radiestesia",
    text: "Para sair do improviso: roteiro de sessão e protocolos com a sequência de gráficos por tema, do começo ao fechamento.",
  },
  {
    icon: Sparkles,
    title: "Terapeuta de outra técnica",
    text: "Atende com Reiki, tarô, constelação ou outra abordagem? Some a radiestesia como mapa da sessão, sem montar material do zero.",
  },
  {
    icon: Flower2,
    title: "Uso pessoal, em casa",
    text: "Você não precisa atender ninguém. Use os gráficos para olhar para os seus próprios temas — emoções, casa, escolhas, propósito.",
  },
  {
    icon: HeartHandshake,
    title: "Quem está começando",
    text: "Cada gráfico vem com mini manual e perguntas-modelo, para você não depender de decorar nada nem travar no meio.",
  },
];

const system = [
  {
    icon: Compass,
    title: "1. Ler a sessão",
    text: "60 gráficos em 8 grupos, cada um com pergunta pronta e mini manual no verso, mais roteiro de sessão e 30 protocolos por tema para conduzir sem travar.",
  },
  {
    icon: Sparkles,
    title: "2. Emitir com placas",
    text: "24 placas emissoras originais em 4 famílias para trabalhar o tema depois da leitura, com pedido, testemunho e tempo de exposição orientados no mini manual de cada placa.",
  },
  {
    icon: ListChecks,
    title: "3. Registrar a evolução",
    text: "Ficha de atendimento antes/depois para anotar tema, gráficos usados, placa indicada e relato da sessão — atendimento organizado, sessão após sessão.",
  },
];

const kitSamples = [
  { src: "/amostra-capa.svg", alt: "Capa do Sistema Viva Melhor de Radiestesia" },
  { src: "/amostra-bas-02.svg", alt: "Gráfico BAS-02 Intensidade do tema, grupo Base" },
  { src: "/amostra-cha-04.svg", alt: "Gráfico CHA-04 Chakra do coração, grupo Chakras" },
  { src: "/amostra-emo-01.svg", alt: "Gráfico EMO-01 Emoção predominante, grupo Emoções" },
  { src: "/amostra-vin-02.svg", alt: "Gráfico VIN-02 O que é meu, o que é do outro, grupo Vínculos" },
  { src: "/amostra-cas-01.svg", alt: "Gráfico CAS-01 Ambiente que pede atenção, grupo Casa" },
  { src: "/amostra-esc-01.svg", alt: "Gráfico ESC-01 Entre dois caminhos, grupo Escolhas" },
  { src: "/amostra-pro-01.svg", alt: "Gráfico PRO-01 Direção atual, grupo Propósito" },
  { src: "/amostra-ter-01.svg", alt: "Gráfico TER-01 Abertura da sessão, grupo Apoio ao terapeuta" },
  { src: "/amostra-bas-02-verso.svg", alt: "Verso do gráfico BAS-02 com o mini manual e as perguntas-modelo" },
  { src: "/amostra-placa-har-01.svg", alt: "Placa emissora HAR-01 Vitalidade Serena, família Harmonia e vitalidade" },
  { src: "/amostra-placa-des-01.svg", alt: "Placa emissora DES-01 Destravar uma Situação, família Desembaraço e movimento" },
  { src: "/amostra-placa-lim-01.svg", alt: "Placa emissora LIM-01 Limpeza do Ambiente, família Limpeza e proteção do espaço" },
  { src: "/amostra-placa-int-01.svg", alt: "Placa emissora INT-01 Intenção Clara, família Intenção" },
];

const steps = [
  {
    icon: Download,
    img: "/passo-1-recebe-pdf.svg",
    alt: "Celular recebendo o PDF do Sistema Viva Melhor de Radiestesia",
    title: "Recebe o sistema completo",
    text: "Acesso imediato aos PDFs: gráficos, placas, guias e ficha, para baixar e guardar nos seus arquivos.",
  },
  {
    icon: Printer,
    img: "/passo-2-imprime-ou-tela.svg",
    alt: "Impressora caseira imprimindo um gráfico do sistema, com outro gráfico aberto na tela ao lado",
    title: "Imprime ou abre na tela",
    text: "Monte sua pasta impressa em casa ou use direto no tablet e no celular. Sem impressora? O sistema foi feito para os dois jeitos.",
  },
  {
    icon: ListChecks,
    img: "/passo-3-segue-protocolo.svg",
    alt: "Pêndulo sobre gráfico impresso do sistema, ao lado da sequência do protocolo do tema",
    title: "Lê, emite e registra",
    text: "Conduza a leitura pelo protocolo, escolha a placa para o tema e anote tudo na ficha de atendimento.",
  },
];

const faq: Array<[string, string]> = [
  [
    "Não sei o que perguntar. O sistema ajuda?",
    "Sim. Cada gráfico traz um mini manual com a finalidade dele e perguntas-modelo, e os protocolos indicam a sequência por tema. Você não precisa decorar perguntas nem inventar na hora.",
  ],
  [
    "Não tenho impressora. Consigo usar?",
    "Consegue. O sistema é em PDF e pode ser usado direto na tela do tablet ou do celular. Se um dia quiser a pasta física, é só imprimir em casa ou numa gráfica.",
  ],
  [
    "Preciso já ter experiência com radiestesia?",
    "Não. O Guia de Fundamentos da Ana ensina a base do pêndulo, e cada gráfico traz mini manual e perguntas-modelo. Quem já atende usa o sistema para ganhar estrutura e profundidade na condução.",
  ],
  [
    "Preciso ter um pêndulo?",
    "O sistema é o material gráfico da prática — os gráficos, o roteiro e os protocolos. O pêndulo é a ferramenta que você usa sobre os gráficos; se ainda não tem um, qualquer pêndulo simples serve para começar.",
  ],
  [
    "Serve para uso pessoal, sem atender ninguém?",
    "Serve. Muita gente usa os gráficos de emoções, casa, escolhas e propósito para olhar para os próprios temas em casa, no seu ritmo.",
  ],
  [
    "Como recebo o sistema?",
    "São materiais digitais em PDF, com acesso imediato após a confirmação da compra, para baixar e guardar nos seus arquivos: gráficos, placas, guias e ficha.",
  ],
  [
    "Por quanto tempo tenho acesso?",
    "Você baixa os arquivos em PDF e guarda com você, para imprimir ou abrir na tela sempre que precisar.",
  ],
  [
    "O que são as placas emissoras?",
    "São 24 placas para a etapa seguinte à leitura: você monta o pedido com testemunho sobre a placa escolhida e segue o tempo de exposição orientado no mini manual dela. O Guia de Emissão a Distância mostra o passo a passo.",
  ],
  [
    "Serve para atender a distância?",
    "Serve. O sistema foi pensado também para atendimento online: a leitura pelos gráficos, a emissão com pedido e testemunho e o registro na ficha funcionam sem a cliente estar presente.",
  ],
  [
    "E se eu não gostar?",
    "Você tem 7 dias de garantia para conhecer o material com tranquilidade e decidir se ele faz sentido para a sua prática.",
  ],
];

function ChartWheel({ className = "" }: { className?: string }) {
  const colors = ["#1d5c43", "#c9a227", "#7fae8e", "#e4d5ae", "#2e7d5b", "#b98a2f", "#a8c3a0", "#efe3c2"];
  const segments = colors.map((color, i) => {
    const start = (i * 360) / colors.length;
    const end = ((i + 1) * 360) / colors.length;
    const r = 96;
    const x1 = 100 + r * Math.cos((start * Math.PI) / 180);
    const y1 = 100 + r * Math.sin((start * Math.PI) / 180);
    const x2 = 100 + r * Math.cos((end * Math.PI) / 180);
    const y2 = 100 + r * Math.sin((end * Math.PI) / 180);
    return (
      <path
        key={color + i}
        d={`M100 100 L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`}
        fill={color}
        opacity={0.92}
      />
    );
  });
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-label="Gráfico circular de radiestesia ilustrativo">
      {segments}
      <circle cx="100" cy="100" r="96" fill="none" stroke="#123528" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#f7f1e3" strokeWidth="1.6" opacity="0.85" />
      <circle cx="100" cy="100" r="30" fill="#f7f1e3" stroke="#123528" strokeWidth="2" />
      <circle cx="100" cy="100" r="5" fill="#123528" />
    </svg>
  );
}

function Pendulum({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 190" role="img" aria-label="Pêndulo ilustrativo">
      <line x1="60" y1="4" x2="60" y2="118" stroke="#c9a227" strokeWidth="2.4" />
      <circle cx="60" cy="10" r="6" fill="none" stroke="#c9a227" strokeWidth="2.4" />
      <path d="M60 112 L84 150 Q60 186 36 150 Z" fill="#123528" stroke="#c9a227" strokeWidth="2.4" />
      <circle cx="60" cy="146" r="7" fill="#c9a227" />
    </svg>
  );
}

function Heading({ tag, title, subtitle }: { tag: string; title: string; subtitle?: string }) {
  return (
    <div className="ev-heading">
      <span className="ev-eyebrow">{tag}</span>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}

function Cta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const checkoutUrl = useCheckoutUrl();
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    // Envia o InitiateCheckout para a Meta e garante que o link leve os
    // dados de campanha + _fbp/_fbc mais atuais para o checkout.
    trackInitiateCheckout();
    event.currentTarget.href = buildCheckoutUrl(CHECKOUT_URL);
  };
  return (
    <a className={`ev-cta ${className}`} href={checkoutUrl} onClick={handleClick}>
      {children}
      <ArrowRight size={20} aria-hidden="true" />
    </a>
  );
}

// Botão da primeira dobra: desce devagar até a oferta/preço, sem ir ao checkout.
function ScrollCta({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("oferta");
    if (!target) return;
    event.preventDefault();
    const destination = target.getBoundingClientRect().top + window.scrollY - 8;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, destination);
      return;
    }
    const start = window.scrollY;
    const distance = destination - start;
    const duration = 1100;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      window.scrollTo(0, start + distance * eased);
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
  return (
    <a className={`ev-cta ${className}`} href={OFFER_ANCHOR} onClick={handleClick}>
      {children}
      <ArrowRight size={20} aria-hidden="true" />
    </a>
  );
}

function Landing() {
  return (
    <main className="ev">
      <div
        role="banner"
        style={{
          margin: 0,
          background: "linear-gradient(90deg, #991b1b, #dc2626, #991b1b)",
          color: "#fff",
          textAlign: "center",
          fontWeight: 800,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          fontSize: "clamp(0.85rem, 3.6vw, 1.05rem)",
          lineHeight: 1.25,
          padding: "10px 14px",
        }}
      >
        Lançamento do Sistema Viva Melhor — só hoje
      </div>
      <section className="ev-hero">
        <div className="ev-container ev-hero-grid">
          <div className="ev-hero-text">
            <h1>Sua sessão completa de radiestesia, sem travar na primeira pergunta</h1>
            <figure className="ev-hero-mockup">
              <img
                src="/mockup-sistema-viva-melhor-v3.svg"
                alt="Sistema Viva Melhor de Radiestesia: gráfico de emoções ao centro, mini manual com pergunta-modelo à esquerda e placa emissora à direita"
                width={1200}
                height={900}
                fetchPriority="high"
              />
            </figure>
            <p className="ev-hero-sub">
              Tudo que a sua sessão precisa, num lugar só: <strong>60 gráficos</strong> com pergunta
              pronta, <strong>24 placas emissoras</strong> e <strong>ficha de atendimento</strong> —
              pra conduzir do começo ao fim, sem material solto e sem travar.
            </p>
            <ScrollCta>QUERO O SISTEMA COMPLETO</ScrollCta>
          </div>
        </div>
      </section>

      <section className="ev-section">
        <div className="ev-container">
          <Heading
            tag="ISSO ACONTECE NA SUA SESSÃO?"
            title="Quando a condução trava, a sessão perde força."
            subtitle="Se você se reconhece em alguma destas cenas, o que falta não é talento — é material organizado."
          />
          <div className="ev-grid ev-grid-2">
            {pains.map((pain) => (
              <article className="ev-card" key={pain.title}>
                <h3>{pain.title}</h3>
                <p>{pain.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

<section className="ev-section ev-section-alt">
        <div className="ev-container">
          <Heading
            tag="O PROBLEMA NÃO É FALTA DE GRÁFICO"
            title="Você trava porque a sua sessão para na metade."
            subtitle="Gráfico solto até lê. Mas sem saber o que perguntar, sem próximo passo depois da leitura e sem registro, a sessão não fecha — e é aí que a segurança some."
          />
          <div className="ev-grid ev-grid-2">
            <article className="ev-card">
              <h3>Kit comum / gráfico solto</h3>
              <ul className="ev-compare-list">
                <li>✕ Para na leitura: você lê, mas não sabe o que fazer depois</li>
                <li>✕ Pergunta inventada na hora, sem mini manual</li>
                <li>✕ Material espalhado, sem sequência de sessão</li>
                <li>✕ Nada registrado: a próxima sessão começa do zero</li>
              </ul>
            </article>
            <article className="ev-card">
              <h3>Sistema Viva Melhor • Método L.E.R.</h3>
              <ul className="ev-compare-list">
                <li><Check size={17} aria-hidden="true" /> <strong>L — Ler:</strong> 60 gráficos com pergunta pronta e mini manual</li>
                <li><Check size={17} aria-hidden="true" /> <strong>E — Emitir:</strong> 24 placas para trabalhar o tema, também a distância</li>
                <li><Check size={17} aria-hidden="true" /> <strong>R — Registrar:</strong> ficha antes/depois de cada atendimento</li>
                <li><Check size={17} aria-hidden="true" /> Roteiro e 30 protocolos com a sequência da sessão</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="ev-section">
        <div className="ev-container">
          <Heading
            tag="PARA QUEM É"
            title="Um sistema, quatro formas de usar."
            subtitle="Do atendimento profissional ao autocuidado em casa, o mesmo material se adapta ao seu momento."
          />
          <div className="ev-grid ev-grid-2">
            {audiences.map(({ icon: Icon, title, text }) => (
              <article className="ev-card ev-card-icon" key={title}>
                <span className="ev-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="ev-section ev-kit-section">
        <div className="ev-container">
          <Heading tag="O QUE VEM NO SISTEMA" title="Gráficos, placas e ficha num lugar só." subtitle="Amostras reais dos gráficos e das placas emissoras que você recebe:" />
        </div>
        <div className="ev-carousel" aria-label="Amostras dos gráficos e placas do sistema">
          <div className="ev-carousel-track">
            {[...kitSamples, ...kitSamples].map((sample, i) => (
              <figure className="ev-carousel-item" key={`${sample.src}-${i}`} aria-hidden={i >= kitSamples.length}>
                <img
                  src={sample.src}
                  alt={i >= kitSamples.length ? "" : sample.alt}
                  width={520}
                  height={736}
                  loading={i < kitSamples.length ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-alt">
        <div className="ev-container">
          <Heading tag="COMO FUNCIONA" title="Em três passos, você já está usando." />
          <div className="ev-grid ev-grid-3">
            {steps.map(({ icon: Icon, img, alt, title, text }, i) => (
              <article className="ev-card ev-step" key={title}>
                <figure className="ev-step-img">
                  <img src={img} alt={alt} width={960} height={720} loading="lazy" />
                  <span className="ev-step-badge">{i + 1}</span>
                </figure>
                <span className="ev-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-section ev-about">
        <div className="ev-container ev-about-wrap">
          <img
            className="ev-about-photo"
            src="/persona-ana.svg"
            alt="Ana, terapeuta holística e radiestesista, segurando um gráfico do Sistema Viva Melhor"
            width={440}
            height={440}
            loading="lazy"
          />
          <div className="ev-about-text">
            <span className="ev-eyebrow">QUEM SOU EU</span>
            <h2>Olá, eu sou a Ana</h2>
            <p>
              Sou terapeuta holística e radiestesista há mais de 12 anos. Nessa jornada, já
              acompanhei muitas pessoas nos seus processos de autoconhecimento e equilíbrio
              emocional através da radiestesia.
            </p>
            <p>
              Mas nem sempre foi organizado assim. Quando comecei, eu também perdia tempo
              procurando gráficos soltos pela internet, sem saber qual usar, o que perguntar ou
              qual era o próximo passo da sessão. Faltava material de qualidade — e uma sequência
              que me desse segurança para conduzir.
            </p>
            <p>
              Com o tempo, desenvolvi minha própria forma de organizar os atendimentos: gráficos,
              pêndulo e protocolos pensados para cada situação. É esse material, do jeito que eu
              uso na minha prática — ler, emitir e registrar — que organizei neste sistema.
            </p>
            <p>
              Hoje, meu propósito é compartilhar esse caminho com outras terapeutas, para que cada
              atendimento seja mais organizado, acolhedor e profissional. Porque ninguém precisa
              começar do zero — nem perder horas procurando material espalhado — para oferecer um
              atendimento bem estruturado.
            </p>
            <p className="ev-about-sign">Com carinho, Ana</p>
          </div>
        </div>
      </section>

<section className="ev-section">
        <div className="ev-container">
          <Heading
            tag="DEPOIMENTOS"
            title="Quem já usa na prática, conta."
            subtitle="Mensagens recebidas de clientes — nomes e fotos preservados."
          />
          <div className="ev-grid ev-grid-2 ev-depos">
            <figure><img src="/depoimento-1.svg" alt="Depoimento de cliente que usou o material em atendimento online pelo Meet e relatou que deu um norte para a sessão" width={760} height={658} loading="lazy" /></figure>
            <figure><img src="/depoimento-2.svg" alt="Depoimento de terapeuta que usa o material no consultório e relatou que a paciente conseguiu nomear tudo sem travar" width={760} height={604} loading="lazy" /></figure>
            <figure><img src="/depoimento-3.svg" alt="Depoimento de cliente que comprou por curiosidade, seguiu o passo a passo e enxergou padrões que nunca tinha percebido" width={547} height={512} loading="lazy" /></figure>
            <figure><img src="/depoimento-4.svg" alt="Depoimento de cliente que comprou por curiosidade para se conhecer melhor e achou a experiência mais profunda do que esperava" width={594} height={528} loading="lazy" /></figure>
          </div>
        </div>
      </section>

      <section className="ev-section ev-section-alt" id="oferta">
        <div className="ev-container ev-offer-wrap">
          <Heading
            tag="OFERTA ÚNICA"
            title="Sistema Viva Melhor de Radiestesia"
            subtitle="O Método L.E.R. completo: 60 gráficos + 24 placas emissoras, 84 ferramentas para ler, emitir e registrar num sistema só — com bônus. Pagamento único, sem mensalidades."
          />
          <div className="ev-offer">
            <figure className="ev-offer-art">
              <img
                src="/mockup-sistema-viva-melhor-v3.svg"
                alt="Sistema Viva Melhor de Radiestesia: gráfico de emoções ao centro, mini manual com pergunta-modelo à esquerda e placa emissora à direita"
                width={1200}
                height={900}
                loading="lazy"
              />
            </figure>
            <div className="ev-offer-body">
              <ul className="ev-offer-list">
                <li>
                  <Check size={18} aria-hidden="true" /> 60 gráficos de radiestesia em 8 grupos
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> Mini manual com perguntas-modelo em cada gráfico
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> Roteiro de sessão completo
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> 30 protocolos com sequência por tema
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> <strong>24 placas emissoras</strong> em 4 famílias, com mini manual, pedido modelo e tempo de exposição
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> <strong>Ficha de atendimento</strong> antes/depois para registrar cada sessão
                </li>
                <li>
                  <Check size={18} aria-hidden="true" /> PDF para imprimir ou usar no tablet/celular
                </li>
                <li>
                  <Sparkles size={18} aria-hidden="true" /> <strong>Bônus:</strong> Guia de Fundamentos da Ana
                </li>
                <li>
                  <Sparkles size={18} aria-hidden="true" /> <strong>Bônus:</strong> Guia de Emissão a Distância (pedido + testemunho)
                </li>
                <li>
                  <Sparkles size={18} aria-hidden="true" /> <strong>Bônus:</strong> Protocolos de Ambiente para casa e consultório
                </li>
              </ul>
              <div className="ev-price">
                <span>Pagamento único</span>
                <strong>
                  <small>R$</small> 21,90
                </strong>
                <span className="ev-price-note">Acesso imediato em PDF</span>
              </div>
              <Cta className="ev-cta-wide">QUERO O SISTEMA COMPLETO POR R$ 21,90</Cta>
              <p className="ev-security">
                <LockKeyhole size={15} aria-hidden="true" /> Compra segura • Garantia de 7 dias
              </p>
            </div>
          </div>
          <div className="ev-guarantee">
            <img
              className="ev-guarantee-seal"
              src="/garantia-7-dias.svg"
              alt="Selo de garantia incondicional de 7 dias"
              width={150}
              height={141}
              loading="lazy"
            />
            <div>
              <h3>Garantia incondicional de 7 dias</h3>
              <p>
                Baixe o sistema, abra os gráficos, teste um protocolo e uma placa. Se não fizer sentido para a sua
                prática, você tem 7 dias de garantia para decidir com tranquilidade — se não for para
                você, é só pedir o reembolso, sem burocracia.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section className="ev-section ev-section-alt">
        <div className="ev-container ev-faq-wrap">
          <Heading tag="DÚVIDAS FREQUENTES" title="Antes de garantir o seu sistema" />
          <div className="ev-faq">
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-final">
        <div className="ev-container">
          <ChartWheel className="ev-wheel ev-wheel-final" />
          <h2>Na próxima sessão, saiba exatamente por onde começar — e como continuar.</h2>
          <p>
            Gráficos para ler, placas para emitir e ficha para registrar — para atender com
            estrutura ou cuidar dos seus temas em casa.
          </p>
          <Cta>QUERO O SISTEMA COMPLETO POR R$ 21,90</Cta>
          <p className="ev-micro ev-micro-light">
            PDF digital • Acesso imediato • Garantia de 7 dias
          </p>
        </div>
      </section>

      <footer className="ev-footer">
        <div className="ev-container">
          <img className="ev-footer-logo" src="/logo-viva-melhor.svg" alt="Viva Melhor — Radiestesia e bem-estar" width={720} height={208} loading="lazy" />
          <p>Material digital em PDF. A radiestesia é uma prática integrativa de autoconhecimento e bem-estar; não substitui diagnóstico, tratamento ou acompanhamento profissional de saúde.</p>
          <small>© {new Date().getFullYear()} Viva Melhor • Todos os direitos reservados.</small>
        </div>
      </footer>

    </main>
  );
}
