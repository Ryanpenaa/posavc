import "../posavc.css";
import { trackInitiateCheckout } from "../lib/meta-pixel";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, FileText, HeartHandshake, LockKeyhole, MessageCircle, Gift, Smile, CalendarDays, ClipboardList, Eye, Images, Type } from "lucide-react";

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

// Insira o URL oficial do checkout somente após confirmação.
const CHECKOUT_URL = "https://pay.cakto.com.br/3eg2nvx_1309085";
const PREMIUM_CHECKOUT_URL = "https://pay.cakto.com.br/3cobjh9";
const TRACKING = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","utm_id","fbclid","gclid","ttclid","src","sck"];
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
const basicMaterials = [
  "Apostila de Linguagem e Nomeação",
  "Apostila de Memória e Associação",
  "Cards de Identificação Rápida",
  "Pranchas de Comunicação Funcional",
  "Material digital em PDF",
  "Impressão ilimitada",
];
const premiumBonuses = [
  { title:"Cards de Emoções e Sentimentos", description:"Imagens para apoiar a expressão de sentimentos como alegria, tristeza e cansaço.", icon:Smile },
  { title:"Cards de Atividades Cotidianas", description:"Cartões ilustrados para comunicar atividades da rotina, como tomar banho, comer e descansar.", icon:CalendarDays },
  { title:"Pranchas de Necessidades Básicas", description:"Recursos visuais para apontar necessidades como fome, sede, higiene e descanso.", icon:ClipboardList },
  { title:"Atividades de Reconhecimento Visual", description:"Exercícios de identificação e reconhecimento de imagens e objetos do cotidiano.", icon:Eye },
  { title:"Exercícios de Associação de Imagens", description:"Atividades para trabalhar a associação entre imagens, objetos e situações familiares.", icon:Images },
  { title:"Atividades de Linguagem e Identificação de Palavras", description:"Exercícios complementares de identificação de palavras e associação com imagens.", icon:Type },
  { title:"Guia Prático para Familiares e Cuidadores", description:"Orientações para utilizar os materiais respeitando o ritmo e as necessidades de cada pessoa.", icon:HeartHandshake },
];
const faq = [
  ["O produto é físico ou digital?","O material é 100% digital, disponibilizado em PDF."],
  ["Posso imprimir quantas vezes precisar?","Sim, você pode imprimir o material para uso pessoal ou profissional."],
  ["Familiares conseguem utilizar o material?","Sim. O kit inclui recursos visuais e orientações acessíveis."],
  ["Serve para pessoas que não conseguem falar?","Algumas pranchas podem apoiar formas alternativas de comunicação, conforme as capacidades e necessidades individuais."],
  ["Como recebo meu acesso?","Após a confirmação do pagamento, as instruções de acesso são enviadas ao e-mail cadastrado."],
  ["Preciso informar meu CPF?","O CPF pode ser solicitado pela plataforma de pagamento para identificação da compra e cumprimento de obrigações fiscais e de segurança."],
  ["O kit substitui a fonoaudiologia?","Não. É um recurso complementar de apoio à comunicação e não substitui avaliação ou tratamento individualizado."],
  ["O que exatamente recebo no kit?","O Kit Básico inclui apostilas de linguagem e memória, cards de identificação e pranchas funcionais em PDF. O Kit Premium inclui todos os materiais do Básico e os sete bônus apresentados nesta página. Ambos permitem impressão ilimitada."],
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

function SocialExamples(){
  const gallery=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(0);
  function move(index:number){
    const target=Math.max(0,Math.min(3,index));
    const el=gallery.current;
    const slide=el?.children[target] as HTMLElement | undefined;
    if(el&&slide)el.scrollTo({left:slide.offsetLeft,behavior:"smooth"});
  }
  function sync(){
    const el=gallery.current;if(!el)return;
    const first=el.children[0] as HTMLElement|undefined;
    const second=el.children[1] as HTMLElement|undefined;
    if(first&&second)setActive(Math.max(0,Math.min(3,Math.round(el.scrollLeft/(second.offsetLeft-first.offsetLeft)))));
  }
  return <section className="section social-examples" aria-label="Conversas ilustrativas">
    <div className="container social-content">
      <Heading tag="COMUNICAÇÃO PÓS-AVC" title="Pequenas conquistas podem fazer uma grande diferença." subtitle="Veja exemplos ilustrativos de como os materiais do kit podem apoiar a comunicação entre pacientes, familiares e profissionais."/><p className="social-disclosure"></p>
      <div className="social-track" ref={gallery} onScroll={sync}>
        {[1,2,3,4].map(n=><figure className="social-slide" key={n}><img src={`/${n}.webp`} alt={`Conversa ilustrativa ${n} sobre o kit de comunicação pós-AVC`} loading="lazy" decoding="async"/><figcaption>depoimentos • {n} de 4</figcaption></figure>)}
      </div>
      <div className="social-controls"><button type="button" aria-label="Conversa anterior" disabled={active===0} onClick={()=>move(active-1)}><ChevronLeft size={20}/></button><div className="social-dots">{[0,1,2,3].map(n=><button key={n} type="button" aria-label={`Ver conversa ${n+1}`} aria-current={active===n?"true":undefined} onClick={()=>move(n)} className={active===n?"on":""}/>)}</div><button type="button" aria-label="Próxima conversa" disabled={active===3} onClick={()=>move(active+1)}><ChevronRight size={20}/></button></div>
    </div>
  </section>;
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
  function checkout(event: React.MouseEvent<HTMLAnchorElement>, premium=false){
    const link=event.currentTarget;
    try {
      const url=new URL(premium ? PREMIUM_CHECKOUT_URL : CHECKOUT_URL);
      const params=new URLSearchParams(window.location.search);
      TRACKING.forEach(k=>{ const v=params.get(k); if(v && v.length<501 && !url.searchParams.has(k)) url.searchParams.set(k,v); });
      link.href=url.toString();
    } catch { /* Keep the native checkout link available. */ }
    try { trackInitiateCheckout(premium ? 19.99 : 12.90, premium ? "premium" : "basic"); } catch { /* Analytics must never block checkout. */ }
  }
  function go(ref:React.RefObject<HTMLDivElement|null>,index:number,set:(x:number)=>void){
    set(index); (ref.current?.children[index] as HTMLElement | undefined)?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
  }
  function scrolled(ref:React.RefObject<HTMLDivElement|null>,set:(x:number)=>void){
    const el=ref.current;if(!el || !el.children.length)return;
    const child=el.children[0] as HTMLElement;
    set(Math.min(el.children.length-1,Math.max(0,Math.round(el.scrollLeft/(child.offsetWidth+16)))));
  }
  const buyButton=(text:string,premium?:boolean)=><a className="buy-button" href={premium===undefined?"#oferta":premium?PREMIUM_CHECKOUT_URL:CHECKOUT_URL} onClick={premium===undefined?undefined:(event)=>checkout(event,premium)}>{text}<ArrowRight size={20}/></a>;
  return <main className="posavc">
    <div className="topbar"><strong>APENAS HOJE</strong><span>•</span><span>{today || "--/--"}</span><span>•</span><span className="topbar-timer" role="timer" aria-label="Contador de 15 minutos">{String(Math.floor(secondsLeft/60)).padStart(2,"0")}:{String(secondsLeft%60).padStart(2,"0")}</span></div>
    <section className="hero container">
      <div className="hero-text"><span className="hero-label">COMUNICAÇÃO PÓS-AVC • FAMÍLIA E PROFISSIONAIS</span><h1>Apostilas, cards e pranchas para apoiar a comunicação após o AVC.</h1><div className="hero-mk"><img src="/optimized/mk.webp" alt="Mockup do Kit Comunicação Pós-AVC" fetchPriority="high" decoding="async" width="900" height="900" /></div><p>Um kit digital com atividades ilustradas, cartões de identificação rápida e pranchas visuais para apoiar a comunicação em casa ou complementar atendimentos fonoaudiológicos.</p><div className="checks"><span><Check/> Apostilas com atividades</span><span><Check/> Cards de identificação</span><span><Check/> Pranchas para imprimir</span></div>
      {buyButton("VER PLANOS DO KIT")}</div>
    </section>
    <section className="section container"><Heading tag="PARA O DIA A DIA" title="Uma imagem pode facilitar uma conversa." subtitle="Veja como recursos simples podem apoiar a comunicação em diferentes momentos do cotidiano."/>
      <div className="example-track" ref={exampleRef} onScroll={()=>scrolled(exampleRef,setExample)}>{previews.map((p,i)=><article className="example-card" key={p.title}><div className="example-image"><img src={"/optimized/img%20"+(i+1)+".webp"} alt={"Exemplo visual do kit: "+p.title} loading="lazy" decoding="async" width="900" height="900" /></div><div className="card-text"><span className="eyebrow">0{i+1}</span><h3>{p.title}</h3><p>{p.description}</p></div></article>)}</div>
      <div className="dots">{previews.map((p,i)=><button aria-label={"Ver exemplo "+(i+1)} aria-current={example===i?"true":undefined} key={p.title} className={example===i?"on":""} onClick={()=>go(exampleRef,i,setExample)}/>)}</div>
    </section>
    <section className="section kit"><div className="container"><Heading tag="CONHEÇA O KIT" title="Conheça tudo o que vem no seu kit." subtitle="Apostilas com exercícios, cards de identificação rápida e pranchas ilustradas para utilizar em casa ou no acompanhamento profissional. Um Pouco do nosso Material"/>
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
    <section className="section container"><Heading tag="PENSADO PARA VOCÊ" title="Um recurso para quem cuida e para quem acompanha."/><div className="audiences">
      <article className="audience"><div className="audience-visual"><img src="/optimized/FAMILIA.webp" alt="Familiar e pessoa idosa utilizando recursos de comunicação" loading="lazy" decoding="async" /></div><div className="audience-copy"><span className="eyebrow">PARA FAMÍLIAS E CUIDADORES</span><h3>Mais possibilidades de comunicação em casa.</h3><p>Tenha apostilas, cards e pranchas ilustradas para apoiar escolhas, expressar necessidades e criar oportunidades de comunicação no cotidiano.</p><ul><li>Cards de identificação rápida</li><li>Atividades ilustradas para a rotina</li><li>Orientações para familiares</li></ul></div></article>
      <article className="audience"><div className="audience-visual professional"><img src="/optimized/FONO.webp" alt="Fonoaudióloga utilizando recursos visuais em atendimento" loading="lazy" decoding="async" /></div><div className="audience-copy"><span className="eyebrow">PARA FONOAUDIÓLOGOS</span><h3>Materiais prontos para apoiar suas sessões.</h3><p>Acesse recursos organizados para adaptar aos objetivos de seus atendimentos e orientar atividades complementares em casa.</p><ul><li>Apostilas de atividades</li><li>Pranchas de comunicação alternativa</li><li>Cards imprimíveis e orientações familiares</li></ul></div></article>
    </div></section>
    <SocialExamples/>
    <section className="section premium-bonuses" id="bonus" aria-label="Bônus exclusivos do Kit Premium" style={{background:"#fff"}}>
      <div className="container">
        <Heading tag="7 BÔNUS EXCLUSIVOS DO PREMIUM" title="Além do kit básico, receba mais 7 materiais para apoiar a comunicação." subtitle="Recursos complementares para diversificar as atividades e facilitar a utilização do kit na rotina familiar ou profissional."/>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,270px),1fr))",gap:14,maxWidth:880,margin:"0 auto"}}>
          {premiumBonuses.map(({title,description,icon:Icon},i)=><article key={title} style={{display:"flex",alignItems:"flex-start",gap:14,padding:18,border:"1px solid #dce7df",borderRadius:16,background:"#f7faf7",minWidth:0}}>
            <div aria-hidden="true" style={{display:"grid",placeItems:"center",width:64,height:76,flexShrink:0,background:"#e4f1e8",border:"1px solid #c8dfd1",borderRadius:12,color:"var(--green)"}}><Icon size={30} strokeWidth={1.7}/></div>
            <div style={{minWidth:0}}><span className="eyebrow">BÔNUS {String(i+1).padStart(2,"0")}</span><h3 style={{fontSize:17,lineHeight:1.3,margin:"5px 0 7px",letterSpacing:"-.02em"}}>{title}</h3><p style={{fontSize:13,lineHeight:1.55,color:"var(--muted)",margin:0}}>{description}</p><span style={{display:"inline-block",fontSize:11,fontWeight:700,color:"var(--green)",marginTop:9}}>Incluso no Kit Premium</span></div>
          </article>)}
        </div>
        <div style={{maxWidth:620,margin:"24px auto 0",padding:20,borderRadius:16,background:"#edf6ef",textAlign:"center",color:"var(--green)"}}>
          <Gift size={26} aria-hidden="true" style={{margin:"0 auto 8px"}}/><h3 style={{fontSize:20,margin:"0 0 6px",lineHeight:1.3}}>Todos os 7 bônus inclusos no Premium!</h3>
          <p style={{fontSize:14,margin:"0 0 14px"}}>Por apenas <strong>R$ 7,09 a mais</strong> que o Kit Básico.</p>
          {buyButton("VER PLANOS DO KIT")}
        </div>
      </div>
    </section>
    <section className="section offer" id="oferta" ref={offerRef}>
      <div className="container">
        <Heading tag="ACESSO DIGITAL" title="Escolha o kit ideal para você." subtitle="Recursos visuais em PDF, a partir de R$ 12,90. Pagamento único, sem mensalidades."/>
        <div className="plan-grid">
          <div className="offer-box plan-card plan-basic">
            <div className="offer-banner"><FileText size={18}/> KIT BÁSICO</div>
            <div className="plan-body offer-info">
              <p className="plan-subtitle">Recursos essenciais de comunicação</p>
              <div className="pricing"><span>Pagamento único</span><strong><small>R$</small> 12,90</strong><span className="fees-included">TAXAS JÁ INCLUÍDAS</span></div>
              <ul>{basicMaterials.map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul>
              {buyButton("QUERO O BÁSICO",false)}
              <div className="security"><LockKeyhole size={14}/> Compra segura • Garantia de 7 dias</div>
            </div>
          </div>
          <div className="offer-box plan-card plan-premium">
            <div className="offer-banner">★ MELHOR CUSTO-BENEFÍCIO</div>
            <div className="plan-body offer-info">
              <h3>KIT PREMIUM</h3><p className="plan-subtitle">Material completo para apoiar a rotina</p>
              <div className="pricing"><span>Pagamento único</span><strong><small>R$</small> 19,99</strong><span className="fees-included">TAXAS JÁ INCLUÍDAS</span></div>
              <ul>{basicMaterials.map(x=><li key={x}><Check size={18}/>{x}</li>)}</ul>
              <div className="plan-bonus"><strong>🎁 + 7 bônus exclusivos inclusos</strong><ul>{premiumBonuses.map(({title})=><li key={title}><Check size={18}/>{title}</li>)}</ul></div>
              {buyButton("QUERO O KIT COMPLETO",true)}
              <p className="plan-difference">Por apenas R$ 7,09 a mais!</p>
              <div className="security"><LockKeyhole size={14}/> Compra segura • Garantia de 7 dias</div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="section container"><div className="faq-layout"><div className="guarantee"><img className="guarantee-badge" src="/garantia-7-dias.svg" alt="Selo de garantia de 7 dias" width="150" height="141" loading="lazy" decoding="async" /><h2>Sua compra com tranquilidade.</h2><p>Você conta com os direitos previstos para compras realizadas pela internet, incluindo o direito de arrependimento no prazo de 7 dias, conforme a legislação aplicável, e pode solicitar suporte pelos canais informados na compra.</p></div><div className="faq"><h2>Dúvidas frequentes</h2>{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>
    <section className="final-cta"><div className="container"><MessageCircle size={35}/><h2>Mais recursos para apoiar a comunicação no dia a dia.</h2><p>Tenha apostilas, cards e pranchas reunidos em um único kit digital, com materiais para a rotina familiar e o acompanhamento profissional.</p>{buyButton("VER PLANOS DO KIT")}<small>PDF digital • Material para impressão • Pagamento único</small></div></section>
    <footer><div className="container"><strong>Kit Comunicação Pós-AVC</strong><p>Material complementar de apoio à comunicação. Não substitui acompanhamento profissional.</p><small>© {new Date().getFullYear()} • Todos os direitos reservados.</small></div></footer>
  </main>;
}
