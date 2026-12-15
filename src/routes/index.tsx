import "../posavc.css";
import { checkoutUrl, trackCheckout } from "../lib/trackup";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, FileText, HeartHandshake, LockKeyhole, MessageCircle, } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({ meta: [
    { title: "Kit Comunicação Pós-AVC | Pranchas e Atividades em PDF" },
    { name: "description", content: "Recursos visuais e atividades para apoiar a comunicação cotidiana após o AVC. Material complementar em PDF." },
    { property: "og:title", content: "Kit Comunicação Pós-AVC" },
    { property: "og:description", content: "Pranchas visuais e atividades de comunicação para famílias, cuidadores e profissionais." },
    { property: "og:type", content: "website" },
  ] }),
});

// Checkout único do Kit Completo (oferta XDEWEJQ na Wiven).
const CHECKOUT_URL = "https://checkout.wiven.com.br/checkout/cmxfg9g58008301pmjg3o0eg7?offer=XDEWEJQ";
const previews = [
  { title: "Expressar necessidades", description: "Água, comida ou descanso? Imagens simples ajudam a mostrar o que a pessoa precisa no dia a dia.", labels: ["Água","Comida","Banheiro","Descanso"], icons:["💧","🍽️","🚻","🛏️"] },
  { title: "Fazer escolhas", description: "Café ou suco? Pequenas escolhas ajudam a manter a participação e a autonomia na rotina.", labels: ["Café","Suco"], icons:["☕","🧃"] },
  { title: "Compartilhar sentimentos", description: "Feliz, triste ou cansado? As imagens oferecem outra maneira de expressar sentimentos.", labels: ["Casa","Feliz","Ler","Comer"], icons:["🏠","🙂","📖","🍎"] },
];
const pages = [
  { title:"Apostila de Linguagem e Nomeação", description:"Atividades ilustradas para trabalhar identificação de objetos, palavras e ações.", labels:["Sim","Não","Quero","Ajuda"], icons:["✅","❌","👋","🤝"] },
  { title:"Apostila de Memória e Associação", description:"Exercícios visuais de reconhecimento, associação e sequências cotidianas.", labels:["Água","Comida","Banheiro","Descanso"], icons:["💧","🍽️","🚻","🛏️"] },
  { title:"Cards de Identificação Rápida", description:"Cartões individuais com imagens grandes de alimentos, objetos e necessidades.", labels:["Feliz","Triste","Com dor","Calmo"], icons:["🙂","😢","😣","😌"] },
  { title:"Pranchas de Comunicação Funcional", description:"Recursos visuais para apoiar escolhas, respostas e necessidades do dia a dia.", labels:["Livro","Chave","Copo","Telefone"], icons:["📖","🔑","🥛","📱"] },
  { title:"Cards de Emoções e Rotina", description:"Imagens para comunicar sentimentos, preferências e atividades cotidianas.", labels:["Acordar","Comer","Passear","Dormir"], icons:["🌞","🍽️","🚶","🌙"] },
  { title:"Guia Prático para Familiares e Cuidadores", description:"Orientações simples para utilizar os materiais de forma respeitosa e adaptada.", labels:["Dar tempo","Escolher","Observar","Acolher"], icons:["⏳","🗣️","👀","💚"] },
];
const kitMaterials = [
  "Apostila Prática para Familiares e Cuidadores — 50 páginas",
  "Apostila de Linguagem e Nomeação — 30 páginas",
  "Apostila de Memória e Associação — 30 páginas",
  "40 Cards Ilustrados de Comunicação",
  "10 Pranchas de Comunicação Funcional",
  "10 Pranchas de Necessidades Básicas",
  "6 PDFs • 170 páginas de material",
  "Impressão ilimitada",
];
const bonuses = [
  { title:"Plano de 30 Dias de Atividades", description:"Sugestões diárias para organizar o uso do kit, respeitando o ritmo da pessoa." },
  { title:"Álbum Personalizável de Comunicação", description:"Espaços para incluir fotos de familiares, lugares e objetos importantes." },
  { title:"Pranchas Personalizáveis", description:"Modelos para montar quadros de comunicação adaptados à rotina da família." },
];
const faq = [
  ["O produto é físico ou digital?","O material é 100% digital, disponibilizado em PDF."],
  ["Posso imprimir quantas vezes precisar?","Sim, você pode imprimir o material para uso pessoal ou profissional."],
  ["Familiares conseguem utilizar o material?","Sim. O kit inclui recursos visuais e orientações acessíveis."],
  ["Serve para pessoas que não conseguem falar?","Algumas pranchas podem apoiar formas alternativas de comunicação, conforme as capacidades e necessidades individuais."],
  ["Como recebo meu acesso?","Após a confirmação do pagamento, as instruções de acesso são enviadas ao e-mail cadastrado."],
  ["Preciso informar meu CPF?","O CPF pode ser solicitado pela plataforma de pagamento para identificação da compra e cumprimento de obrigações fiscais e de segurança."],
  ["O kit substitui a fonoaudiologia?","Não. É um recurso complementar de apoio à comunicação e não substitui avaliação ou tratamento individualizado."],
  ["O que exatamente recebo no kit?","O Kit Completo reúne 6 PDFs com 170 páginas: três apostilas, 40 cards e 20 pranchas, mais os três bônus apresentados nesta página (plano de 30 dias, álbum personalizável e pranchas personalizáveis). Impressão ilimitada."],
  ["Não tenho impressora. Consigo usar?","Sim. Você pode usar os PDFs direto na tela do celular ou tablet, ou imprimir uma única vez numa papelaria e plastificar as pranchas e cards que mais usa."],
  ["Ele/ela não consegue ler. Serve mesmo assim?","Sim. Os cards e pranchas usam imagens grandes e simples, pensadas para apontar e escolher sem depender de leitura. As palavras acompanham as imagens para quem quiser avançar aos poucos."],
  ["Serve para quem tem afasia?","O material foi pensado como apoio visual à comunicação no dia a dia, o que pode ajudar pessoas com dificuldades de linguagem após o AVC. É um recurso complementar e não substitui avaliação ou tratamento individualizado."],
  ["Posso usar com mais de um paciente?","Sim. Profissionais podem imprimir e utilizar o material nos atendimentos e orientar as famílias entre as sessões."],
];
const audiences = [
  { title:"Família em casa", description:"Para os momentos em que você não sabe o que ele ou ela está tentando dizer — e a conversa trava dos dois lados." },
  { title:"Cuidador(a) profissional", description:"Material pronto para usar na rotina de cuidados, sem montar prancha do zero a cada novo paciente." },
  { title:"Fono e profissionais de saúde", description:"Recurso complementar para as sessões e para orientar a família no uso entre um atendimento e outro." },
  { title:"Quem está se recuperando", description:"Outra forma de mostrar o que você quer, fazer escolhas e participar da rotina, no seu ritmo." },
];
const steps = [
  { title:"1. Receba o PDF", description:"Acesso imediato após a compra, direto no seu e-mail. Sem esperar entrega física." },
  { title:"2. Imprima ou use na tela", description:"Formato A4 para imprimir em casa ou na papelaria — ou abra no celular e tablet." },
  { title:"3. Use na rotina", description:"Comece pelas pranchas de necessidades e siga o plano de 30 dias, respeitando o ritmo da pessoa." },
];
function Board({ labels, icons }: { labels:string[], icons:string[] }) {
  return <div className="board"><div className="board-top">COMUNICAÇÃO VISUAL <span>DEMONSTRAÇÃO</span></div><div className="board-grid">{labels.map((x,i)=><div className="board-cell" key={x}><span>{icons[i]}</span><b>{x}</b></div>)}</div><small>Prévia ilustrativa • não é um arquivo final</small></div>;
}
function Mockup() {
  return <div className="mockup" aria-label="Mockup demonstrativo do kit, aguardando as páginas reais"><div className="mockup-back"><Board labels={pages[1]!.labels} icons={pages[1]!.icons}/></div><div className="mockup-front"><div className="cover-kicker">MATERIAL DE APOIO À COMUNICAÇÃO</div><MessageCircle size={36}/><strong>KIT<br/>COMUNICAÇÃO<br/><span>PÓS-AVC</span></strong><p>Pranchas visuais e atividades para o cotidiano</p><div className="cover-bottom">MATERIAL DIGITAL • FORMATO A4</div></div><span className="mockup-tag">MOCKUP DEMONSTRATIVO</span></div>;
}
function Heading({ tag,title,subtitle }: {tag:string,title:string,subtitle?:string}) {
  return <div className="heading"><span className="eyebrow">{tag}</span><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}

function LoopGallery({ start, title, items }: { start:number; title:string; items:typeof pages }) {
  const ref=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  const [physicalIndex,setPhysicalIndex]=useState(items.length);
  const paused=useRef(false);
  const visible=useRef(false);
  const count=items.length;
  const copies=[...items,...items,...items];
  function stepSize(){
    const el=ref.current;
    if(!el || !el.children.length)return 0;
    const first=el.children[0] as HTMLElement;
    return first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).gap || "0");
  }
  function jump(index:number, smooth=true){
    const el=ref.current;const width=stepSize();
    if(!el || !width)return;
    el.scrollTo({left:width*(count+index),behavior:smooth?"smooth":"instant"});
    setActive(((index%count)+count)%count);
    setPhysicalIndex(count+index);
  }
  useEffect(()=>{
    const el=ref.current;if(!el)return;
    const reset=()=>{const w=stepSize();if(w)el.scrollLeft=w*count;};
    const observer=typeof IntersectionObserver==="function" ? new IntersectionObserver(entries=>{visible.current=entries[0]?.isIntersecting??false;},{threshold:0.15}) : null;
    observer?.observe(el);
    const frame=requestAnimationFrame(reset);
    // Recenter only after movement completes, so the end-to-start transition stays seamless.
    const normalize=()=>{
      const width=stepSize();if(!width)return;
      const pos=Math.round(el.scrollLeft/width);
      if(pos<count || pos>=count*2){
        const target=count+((pos%count)+count)%count;
        el.style.scrollSnapType="none";
        el.scrollTo({left:target*width,behavior:"instant"});
        setPhysicalIndex(target);
        requestAnimationFrame(()=>{el.style.scrollSnapType="";});
      }
    };
    el.addEventListener("scrollend",normalize);
    const timer=setInterval(()=>{
      if(!paused.current && visible.current && !document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
        const width=stepSize();if(!width)return;
        const index=Math.round(el.scrollLeft/width)-count;
        jump(index+1);
      }
    },2400);
    window.addEventListener("resize",reset);
    return ()=>{observer?.disconnect();cancelAnimationFrame(frame);clearInterval(timer);el.removeEventListener("scrollend",normalize);window.removeEventListener("resize",reset);};
  },[]);
  function update(){
    const el=ref.current,w=stepSize();if(!el||!w)return;
    const pos=Math.round(el.scrollLeft/w);
    setActive(((pos%count)+count)%count);
    setPhysicalIndex(pos);
  }
  return <div className="viewer infinite-viewer" aria-label={title} onMouseEnter={()=>paused.current=true} onMouseLeave={()=>paused.current=false} onFocus={()=>paused.current=true} onBlur={()=>paused.current=false} onTouchStart={()=>paused.current=true} onTouchEnd={()=>{paused.current=false}}>
    <div className="viewer-top"><span></span><span>{active+1} / {count}</span></div>
    <div className="page-track infinite-track" ref={ref} onScroll={update}>
      {copies.map((item,index)=><div className={"page-slide " + (index%count===active ? "is-centered" : "")} key={index} aria-hidden={Math.floor(index/count)!==1 && index!==count+active ? "true":undefined}>
        {Math.abs(index-physicalIndex)<=2 ? <img src={`/optimized/e${start+(index%count)}.webp`} alt={`Prévia ${start+(index%count)}: ${item.title}`} loading="lazy" decoding="async" width="900" height="1200" /> : <div className="carousel-image-placeholder" aria-hidden="true" />}
        <h3>{item.title}</h3><p>{item.description}</p>
      </div>)}
    </div>
    <div className="viewer-bottom">
      <button type="button" aria-label="Imagem anterior" onClick={()=>jump(active-1)}><ChevronLeft/></button>
      <div className="progress"><span style={{width:((active+1)/count*100)+"%"}}/></div>
      <button type="button" aria-label="Próxima imagem" onClick={()=>jump(active+1)}><ChevronRight/></button>
    </div>
  </div>;
}

function Landing(){
  const [today,setToday]=useState("");
  const [secondsLeft,setSecondsLeft]=useState(15*60);
  useEffect(()=>{
    // Use the visitor's calendar date and an actual elapsed 15-minute interval.
    setToday(new Intl.DateTimeFormat("pt-BR",{day:"2-digit",month:"2-digit"}).format(new Date()));
    const key="posavc-15min-start";
    let started=Date.now();
    try {
      const stored=window.sessionStorage.getItem(key);
      if(stored && Number.isFinite(Number(stored)) && Number(stored)<=started && Number(stored)>started-24*60*60*1000) started=Number(stored);
      else window.sessionStorage.setItem(key,String(started));
    } catch { /* Privacy settings can block session storage. */ }
    const tick=()=>setSecondsLeft(Math.max(0,Math.ceil((started+15*60*1000-Date.now())/1000)));
    tick();
    const id=window.setInterval(tick,1000);
    return ()=>window.clearInterval(id);
  },[]);
  const [example,setExample]=useState(0);
  const exampleRef=useRef<HTMLDivElement>(null);
  const offerRef=useRef<HTMLElement>(null);
  function checkout(event: React.MouseEvent<HTMLAnchorElement>){
    const link=event.currentTarget;
    try {
      link.href=checkoutUrl(CHECKOUT_URL,window.location.search);
    } catch { /* Keep the native checkout link available. */ }
    trackCheckout(link.href);
  }
  function go(ref:React.RefObject<HTMLDivElement|null>,index:number,set:(x:number)=>void){
    set(index); (ref.current?.children[index] as HTMLElement | undefined)?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
  }
  function scrolled(ref:React.RefObject<HTMLDivElement|null>,set:(x:number)=>void){
    const el=ref.current;if(!el || !el.children.length)return;
    const child=el.children[0] as HTMLElement;
    set(Math.min(el.children.length-1,Math.max(0,Math.round(el.scrollLeft/(child.offsetWidth+16)))));
  }
  function scrollToOfferSlowly(event: React.MouseEvent<HTMLAnchorElement>){
    if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    const target=offerRef.current;
    if(!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    event.preventDefault();
    const start=window.scrollY;
    const destination=Math.max(0,Math.min(start+target.getBoundingClientRect().top-12,document.documentElement.scrollHeight-window.innerHeight));
    const duration=2200;
    let frame=0;
    const started=performance.now();
    const events=["wheel","touchstart","keydown"] as const;
    function stop(){
      cancelAnimationFrame(frame);
      events.forEach(name=>window.removeEventListener(name,stop));
    }
    function tick(now:number){
      const p=Math.min(1,(now-started)/duration);
      const ease=p<0.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      window.scrollTo({top:start+(destination-start)*ease,behavior:"instant"});
      if(p<1)frame=requestAnimationFrame(tick);
      else stop();
    }
    events.forEach(name=>window.addEventListener(name,stop,{passive:true,once:true}));
    frame=requestAnimationFrame(tick);
  }
  const buyButton=(text:string,toCheckout=false)=><a className="buy-button" href={toCheckout?CHECKOUT_URL:"#oferta"} onClick={toCheckout?checkout:scrollToOfferSlowly}>{text}<ArrowRight size={20}/></a>;
  return <main className="posavc">
    <div className="topbar"><strong>APENAS HOJE</strong><span>•</span><span>{today || "--/--"}</span><span>•</span><span className="topbar-timer" role="timer" aria-label="Contador de 15 minutos">{String(Math.floor(secondsLeft/60)).padStart(2,"0")}:{String(secondsLeft%60).padStart(2,"0")}</span></div>
    <section className="hero container">
      <div className="hero-text"><span className="hero-label">COMUNICAÇÃO PÓS-AVC • KIT COMPLETO EM PDF</span><h1>Quando as palavras não vêm, uma imagem pode abrir a conversa.</h1><div className="hero-mk"><img src="/optimized/hero.webp" alt="Mockup do Kit Comunicação Pós-AVC com apostilas, cards e pranchas" fetchPriority="high" decoding="async" width="1408" height="1056" /></div><p>Pranchas, cards e apostilas ilustradas para apoiar a comunicação em casa após o AVC — para a pessoa mostrar o que precisa, fazer escolhas e participar da rotina.</p><div className="checks"><span><Check/> Pronto para imprimir (A4)</span><span><Check/> Guia para familiares e cuidadores</span><span><Check/> Pagamento único</span></div>
      <a className="buy-button" href="#oferta" onClick={scrollToOfferSlowly}>QUERO O KIT COMPLETO<ArrowRight size={20}/></a><small className="hero-micro">PDF digital • Acesso imediato • Garantia de 7 dias</small></div>
    </section>
    <section className="section container"><Heading tag="PARA O DIA A DIA" title="Isso acontece aí na sua casa?" subtitle="A pessoa tenta dizer algo, a palavra não vem, e os dois lados ficam frustrados. Recursos visuais simples podem apoiar esses momentos."/>
      <div className="example-track" ref={exampleRef} onScroll={()=>scrolled(exampleRef,setExample)}>{previews.map((p,i)=><article className="example-card" key={p.title}><div className="example-image"><img src={"/optimized/img%20"+(i+1)+".webp"} alt={"Exemplo visual do kit: "+p.title} loading="lazy" decoding="async" width="900" height="900" /></div><div className="card-text"><span className="eyebrow">0{i+1}</span><h3>{p.title}</h3><p>{p.description}</p></div></article>)}</div>
      <div className="dots">{previews.map((p,i)=><button aria-label={"Ver exemplo "+(i+1)} aria-current={example===i?"true":undefined} key={p.title} className={example===i?"on":""} onClick={()=>go(exampleRef,i,setExample)}/>)}</div>
    </section>
    <section className="section container"><Heading tag="PARA QUEM É" title="Feito para quem convive com essa dificuldade todos os dias." subtitle="O mesmo kit, usado de jeitos diferentes conforme a sua rotina."/>
      <div className="audience-grid">{audiences.map(a=><article className="audience-card" key={a.title}><h3>{a.title}</h3><p>{a.description}</p></article>)}</div>
    </section>
    <section className="section kit"><div className="container"><Heading tag="O QUE VEM NO KIT" title="170 páginas, 40 cards e 20 pranchas — tudo num kit só." subtitle="Apostilas com exercícios, cards de identificação rápida e pranchas ilustradas para usar em casa ou no acompanhamento profissional."/>
      <LoopGallery start={1} title="Primeira galeria de materiais" items={pages.slice(0,5)} />
      <div className="gallery-second"><LoopGallery start={6} title="Segunda galeria de materiais" items={[
        { title:"Outros exemplos do kit • 06", description:"Prévia ilustrativa do material.", labels:[], icons:[] },
        { title:"Outros exemplos do kit • 07", description:"Prévia ilustrativa do material.", labels:[], icons:[] },
        { title:"Outros exemplos do kit • 08", description:"Prévia ilustrativa do material.", labels:[], icons:[] },
        { title:"Outros exemplos do kit • 09", description:"Prévia ilustrativa do material.", labels:[], icons:[] },
        { title:"Outros exemplos do kit • 10", description:"Prévia ilustrativa do material.", labels:[], icons:[] },
      ]} /></div>
      <div className="checks centered"><span><Check/> Arquivos digitais</span><span><Check/> Formato A4</span><span><Check/> Uso em casa ou consultório</span></div>
    </div></section>
    <section className="section bonuses" id="bonus" aria-label="Bônus incluídos no Kit Completo" style={{background:"#fff",paddingBlock:"46px"}}>
      <div className="container" style={{maxWidth:760}}>
        <Heading tag="JÁ INCLUÍDO NO KIT" title="E você ainda recebe 3 bônus especiais!" subtitle="Materiais complementares para facilitar a comunicação e organizar as atividades em casa — incluídos no Kit Completo, sem custo adicional."/>
        <img src="/optimized/bn.webp" alt="Prévia dos três bônus: plano de 30 dias, álbum de comunicação e pranchas personalizáveis" loading="lazy" decoding="async" width="1408" height="1056" style={{display:"block",width:"100%",height:"auto",borderRadius:14,margin:"0 auto 20px"}}/>
        <div style={{display:"grid",gap:12,maxWidth:580,margin:"0 auto"}}>
          {bonuses.map(({title,description})=><div key={title} style={{display:"flex",gap:10,alignItems:"flex-start"}}><Check size={19} strokeWidth={2.5} aria-hidden="true" style={{color:"var(--green)",flexShrink:0,marginTop:2}}/><div><h3 style={{fontSize:15,lineHeight:1.35,margin:"0 0 3px"}}>{title}</h3><p style={{fontSize:13,lineHeight:1.5,margin:0,color:"#66766e"}}>{description}</p></div></div>)}
        </div>
        <div style={{maxWidth:360,margin:"24px auto 0"}}>{buyButton("QUERO O KIT COMPLETO")}</div>
      </div>
    </section>
    <section className="section container"><Heading tag="COMO FUNCIONA" title="Do PDF para a rotina em 3 passos."/>
      <div className="steps-grid">{steps.map(st=><article className="step-card" key={st.title}><h3>{st.title}</h3><p>{st.description}</p></article>)}</div>
    </section>
    <section className="section offer" id="oferta" ref={offerRef}>
      <div className="container">
        <Heading tag="ACESSO DIGITAL" title="Kit Completo, sem escolher plano." subtitle="Todos os materiais e os 3 bônus num kit só. Pagamento único, sem mensalidades."/>
        <div className="offer-box single-offer">
          <div className="offer-banner"><FileText size={18}/> KIT COMPLETO • COMUNICAÇÃO PÓS-AVC</div>
          <div className="plan-body offer-info">
            <p className="plan-subtitle">170 páginas de materiais ilustrados + 3 bônus incluídos</p>
            <div className="pricing"><span>Pagamento único</span><strong><small>R$</small> 21,90</strong><span className="fees-included">TAXAS JÁ INCLUÍDAS</span></div>
            <ul>{kitMaterials.map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul>
            <div className="plan-bonus"><strong>🎁 + 3 bônus incluídos</strong><ul>{bonuses.map(({title})=><li key={title}><Check size={18}/>{title}</li>)}</ul></div>
            {buyButton("QUERO O KIT COMPLETO POR R$ 21,90",true)}
            <div className="security"><LockKeyhole size={14}/> Compra segura • Acesso imediato • Garantia de 7 dias</div>
          </div>
        </div>
      </div>
    </section>
    <section className="section container"><div className="faq-layout"><div className="guarantee"><img className="guarantee-badge" src="/garantia-7-dias.svg" alt="Selo de garantia de 7 dias" width="150" height="141" loading="lazy" decoding="async" /><h2>Sua compra com tranquilidade.</h2><p>Você conta com os direitos previstos para compras realizadas pela internet, incluindo o direito de arrependimento no prazo de 7 dias, conforme a legislação aplicável, e pode solicitar suporte pelos canais informados na compra.</p></div><div className="faq"><h2>Dúvidas frequentes</h2>{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
    <section className="final-cta"><div className="container"><MessageCircle size={35}/><h2>Quando as palavras não vêm, tenha uma imagem à mão.</h2><p>Pranchas, cards e apostilas reunidos num único kit digital, para a rotina em casa e para o acompanhamento profissional.</p>{buyButton("QUERO O KIT COMPLETO POR R$ 21,90",true)}<small>PDF digital • Material para impressão • Pagamento único</small></div></section>
    <footer><div className="container"><strong>Kit Comunicação Pós-AVC</strong><p>Material complementar de apoio à comunicação.</p><small>© {new Date().getFullYear()} • Todos os direitos reservados.</small></div></footer>
  </main>;
}
