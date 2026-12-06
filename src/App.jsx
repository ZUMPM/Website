import React, { useEffect, useMemo, useRef, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, ArrowDown, ArrowUp, Menu, X, ShieldCheck, Network, LockKeyhole,
  Fingerprint, FileCheck2, ChevronRight, Search, Plus, Minus,
  CheckCircle2, Database, Workflow, Eye, Layers3, ExternalLink,
  Building2, TerminalSquare
} from "lucide-react";
import logoIndex from "./data/logos.json";

const logoBySlug = Object.fromEntries(logoIndex.logos.map((logo) => [logo.slug, logo]));
const featuredSlugs = ["openai","anthropic","google-gemini","meta","deepseek","mistral","qwen","hugging-face","xai","nvidia"];
const featuredLogos = featuredSlugs.map((slug) => logoBySlug[slug]).filter(Boolean);

function LogoMark({ slug, name, size = 30, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className={"logo-mark " + className} style={{ width: size, height: size }} aria-hidden={name ? undefined : "true"}>
      {!failed ? <img src={"https://logoforge.terravidhal.me/logos/" + slug + "/icon.svg"} alt={name || ""} loading="lazy" decoding="async" onError={() => setFailed(true)} /> : <span>{(name || slug || "?").slice(0,1).toUpperCase()}</span>}
    </span>
  );
}

/* ReUI c-avatar-10 grouped-avatar pattern adapted to verified organisation marks. */
function LogoGroup({ slugs = [], size = 34 }) {
  return <div className="logo-group" aria-label={slugs.map((s) => logoBySlug[s]?.name || s).join(", ")}>
    {slugs.map((slug) => {
      const item = logoBySlug[slug];
      return item ? <span className="logo-group-item" key={slug} title={item.name}><LogoMark slug={slug} name={item.name} size={size} /></span> : <span className="logo-group-item org-text-mark" key={slug} title={slug.replaceAll("-", " ")}>{slug.split("-").map(part=>part[0]).join("").slice(0,2).toUpperCase()}</span>;
    })}
  </div>;
}

function ButtonLink({ to, children, variant = "primary", className = "" }) {
  return <Link className={"button button-" + variant + " " + className} to={to}>{children}<ArrowUpRight size={16} /></Link>;
}

const navItems = [
  ["/platform","Platform"],["/architecture","Architecture"],["/security","Security"],["/company","Company"]
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname]);
  return <header className="site-header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="CYBER home">
        <span className="brand-symbol"><i/><i/><i/><b/></span><span>CYBER</span>
      </Link>
      <button className="mobile-menu" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={"main-nav " + (menuOpen ? "is-open" : "")} aria-label="Main navigation">
        {navItems.map(([to,label]) => <NavLink key={to} to={to} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>)}
      </nav>
      <div className="header-actions"><ButtonLink to="/contact" variant="dark">Request a briefing</ButtonLink></div>
    </div>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand"><Link to="/" className="brand"><span className="brand-symbol"><i/><i/><i/><b/></span><span>CYBER</span></Link><p>Security architecture for<br/>enterprise AI systems.</p></div>
      <div className="footer-col"><b>Explore</b>{navItems.map(([to,label]) => <Link key={to} to={to}>{label}</Link>)}</div>
      <div className="footer-col"><b>Company</b><Link to="/company">About CYBER</Link><Link to="/contact">Contact</Link><a href="https://logoforge.terravidhal.me/" target="_blank" rel="noreferrer">Logo source <ExternalLink size={12}/></a></div>
      <div className="footer-cta"><span className="eyebrow">START A CONVERSATION</span><h3>Make your AI estate<br/>defensible.</h3><ButtonLink to="/contact">Talk to the team</ButtonLink></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CYBER</span><span>Security is a system, not a checkbox.</span><Link to="/">Back to top ↑</Link></div>
  </footer>;
}

function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title + " — CYBER";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);
  return null;
}

function Eyebrow({ children, right }) {
  return <div className="eyebrow"><span className="eyebrow-dot"/><span>{children}</span>{right && <span className="eyebrow-right">{right}</span>}</div>;
}

function SectionHeading({ eyebrow, title, children, align = "left" }) {
  return <div className={"section-heading align-" + align}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{children && <p>{children}</p>}</div>;
}


function Particles({children,className="",accentColor="#00a889",color="rgba(8,105,92,.72)",count=300,depth=.85,direction=40,drift=1,intensity=1,repel=1,size=2.2,softness=.45,twinkle=.48,variety=.5,wander=1}) {
 const rootRef=useRef(null),canvasRef=useRef(null),pointerRef=useRef({x:0,y:0,active:false});
 const pointerMove=event=>{if(event.pointerType==="touch")return;const rect=event.currentTarget.getBoundingClientRect();pointerRef.current={x:event.clientX-rect.left,y:event.clientY-rect.top,active:true};};
 const pointerLeave=()=>{pointerRef.current.active=false;};
 useEffect(()=>{
  const root=rootRef.current,canvas=canvasRef.current,ctx=canvas?.getContext("2d",{alpha:true});
  if(!root||!canvas||!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let width=0,height=0,dpr=1,frame=0,last=0,elapsed=0,particles=[];
  const angle=direction*Math.PI/180;
  const createParticles=()=>{const total=Math.max(90,Math.min(460,Math.round(count*width*height/(1280*720))));particles=Array.from({length:total},()=>{const z=Math.random()*(depth>0?1.4:1);return{x:Math.random()*width,y:Math.random()*height,z,radius:size*(.48+z*1.05)*(.7+Math.random()*.65),speed:(.08+Math.random()*.34)*(.45+z*1.5)*drift,phase:Math.random()*Math.PI*2,twinkleSpeed:.35+Math.random()*.9,tint:Math.random()<Math.max(0,Math.min(1,.23+variety*.2)),alpha:(.16+Math.random()*.34)*intensity,driftSeed:Math.random()*Math.PI*2};});};
  const draw=delta=>{ctx.clearRect(0,0,width,height);elapsed+=delta;const pointer=pointerRef.current;for(const p of particles){if(!reduced.matches&&delta>0){p.x+=Math.cos(angle)*p.speed*delta*.045+Math.sin(elapsed*.00035+p.driftSeed)*wander*.12;p.y-=Math.sin(angle)*p.speed*delta*.045+Math.cos(elapsed*.00031+p.driftSeed)*wander*.12;if(p.x<-8)p.x=width+8;if(p.x>width+8)p.x=-8;if(p.y<-8)p.y=height+8;if(p.y>height+8)p.y=-8;}let x=p.x,y=p.y;if(pointer.active&&repel>0){const dx=x-pointer.x,dy=y-pointer.y,dist=Math.hypot(dx,dy),reach=180;if(dist>1&&dist<reach){const push=(1-dist/reach)*repel*22*(.45+p.z*.55);x+=dx/dist*push;y+=dy/dist*push;}}const pulse=reduced.matches?1:1-twinkle*.34*(.5+.5*Math.sin(elapsed*.001*p.twinkleSpeed+p.phase));const alpha=Math.max(0,Math.min(1,p.alpha*pulse*(.45+p.z*.95))),r=Math.max(.7,p.radius),fill=p.tint?accentColor:color;if(p.tint&&softness>0){const halo=ctx.createRadialGradient(x,y,r*.15,x,y,r*(2.4+softness*2.8));halo.addColorStop(0,accentColor+"99");halo.addColorStop(1,"rgba(0,168,137,0)");ctx.globalAlpha=alpha*.22;ctx.fillStyle=halo;ctx.beginPath();ctx.arc(x,y,r*(2.4+softness*2.8),0,Math.PI*2);ctx.fill();}ctx.globalAlpha=alpha;ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;};
  const tick=now=>{if(!last)last=now;const delta=Math.min(40,now-last);last=now;draw(delta);if(!reduced.matches)frame=requestAnimationFrame(tick);};
  const resize=()=>{const rect=root.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+"px";canvas.style.height=height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);createParticles();draw(0);};
  const observer=new ResizeObserver(resize),onMotionChange=()=>{cancelAnimationFrame(frame);last=0;if(reduced.matches)draw(0);else frame=requestAnimationFrame(tick);};
  observer.observe(root);reduced.addEventListener?.("change",onMotionChange);resize();if(!reduced.matches)frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();reduced.removeEventListener?.("change",onMotionChange);};
 },[accentColor,color,count,depth,direction,drift,intensity,repel,size,softness,twinkle,variety,wander]);
 return <div ref={rootRef} className={"particles-root "+className} onPointerMove={pointerMove} onPointerLeave={pointerLeave}><canvas ref={canvasRef} className="particles-canvas" aria-hidden="true"/><div className="particles-content">{children}</div></div>;
}


function HeroControlVisual() {
  const nodes=[
    {className:"node-identity",label:"IDENTITY",detail:"Who is acting?",icon:Fingerprint},
    {className:"node-policy",label:"POLICY",detail:"What is allowed?",icon:ShieldCheck},
    {className:"node-inspection",label:"INSPECTION",detail:"What is happening?",icon:Eye},
    {className:"node-evidence",label:"EVIDENCE",detail:"What can be proven?",icon:FileCheck2}
  ];
  return <div className="hero-control-visual" role="img" aria-label="Conceptual CYBER control layer connecting identity, policy, inspection and evidence between AI systems and enterprise resources">

    <div className="hero-visual-top"><span>CYBER / CONTROL ARCHITECTURE</span><span>01 — 04</span></div>
    <div className="hero-visual-stage">
      <div className="hero-orbit hero-orbit-outer"/><div className="hero-orbit hero-orbit-inner"/>
      <div className="hero-orbit-glow"/>
      {nodes.map(({className,label,detail,icon:Icon})=><div className={"hero-orbit-node "+className} key={label}><span className="hero-node-icon"><Icon size={17}/></span><span className="hero-node-copy"><b>{label}</b><small>{detail}</small></span></div>)}
      <div className="hero-core"><span className="hero-core-symbol"><span className="brand-symbol"><i/><i/><i/><b/></span></span><small>THE CONTROL LAYER</small><strong>CYBER</strong><span className="hero-core-rule"/><span className="hero-core-caption">Context into control.</span></div>
    </div>
    <div className="hero-visual-bottom"><span>AI SYSTEMS</span><span className="hero-visual-line"><i/><ArrowRight size={15}/><i/></span><span>GOVERNED ACTION</span></div>
    <div className="hero-visual-note"><span className="hero-note-dot"/> One clear control boundary. Four connected disciplines.</div>
  </div>;
}
function Hero() {
  return <Particles className="hero-particles-background" color="rgba(8,105,92,.72)" accentColor="#00a889" count={340} depth={.9} direction={40} drift={1.15} intensity={1.35} repel={1.5} size={2.1} softness={.55} twinkle={.6} wander={1.15}>
  <section className="hero container">
    <div className="hero-copy">
      <Eyebrow right="ENTERPRISE AI SECURITY">THE CONTROL LAYER FOR AI</Eyebrow>
      <h1>AI can act.<br/><em>Your business owns the outcome.</em></h1>
      <p className="hero-lede">As agents gain access to tools, sensitive data and critical workflows, a wrong instruction can become a real business action. CYBER brings identity, policy and evidence closer to the point of execution.</p>
      <div className="hero-principles" aria-label="Three control priorities"><div><span>01 / IDENTITY</span><b>Know what acts</b></div><div><span>02 / AUTHORITY</span><b>Bound what it can do</b></div><div><span>03 / EVIDENCE</span><b>Prove what happened</b></div></div>
      <div className="hero-actions"><ButtonLink to="/contact">Request a private briefing</ButtonLink><Link className="text-link" to="/platform">Explore the platform <ArrowRight size={16}/></Link></div>
      <div className="hero-proof"><span><ShieldCheck size={15}/> Model-agnostic architecture</span><span><LockKeyhole size={15}/> Enterprise control</span></div>
    </div>
    <div className="hero-visual"><HeroControlVisual/></div>
  </section>\n  </Particles>;
}

const groups = [
  {id:"ai",label:"AI & model ecosystem",categories:["ai"],description:"Model providers, agent tools, AI development and research."},
  {id:"cloud",label:"Cloud & hosting",categories:["cloud"],description:"Cloud platforms, hosting, edge and infrastructure services."},
  {id:"data",label:"Data, databases & search",categories:["databases"],description:"Databases, data platforms, vector stores and search."},
  {id:"frameworks",label:"Frameworks & libraries",categories:["frameworks","libraries"],description:"Application frameworks, developer libraries and SDKs."},
  {id:"operations",label:"DevOps & operations",categories:["devops","runtimes","monitoring"],description:"Deployment, orchestration, runtime and monitoring tooling."},
  {id:"security",label:"Identity & security",categories:["auth"],description:"Identity, authentication and access-management tools."},
  {id:"analytics",label:"Analytics & business systems",categories:["analytics","productivity","communication","cms","commerce","payments"],description:"Analytics, communications, commerce and productivity platforms."},
  {id:"tools",label:"Developer tools & platforms",categories:["devtools","editors","testing","build","ui","design","languages","browsers","learning","media","social","gaming","web3","african-brands"],description:"The wider developer and technology ecosystem."}
];

function LogoTile({logo,onSelect,selected}) {
  return <button type="button" className={"logo-tile "+(selected?"is-selected":"")} onClick={()=>onSelect(logo)} aria-pressed={selected} title={"Inspect "+logo.name}>
    <LogoMark slug={logo.slug} name={logo.name} size={29}/><span>{logo.name}</span><Plus size={13} className="logo-open"/>
  </button>;
}

function ProviderInspector({logo,onClose}) {
  if(!logo)return null;
  const categoryNames=logo.categories.map(category=>groups.find(group=>group.categories.includes(category))?.label || category.replaceAll("-"," "));
  return <section className="provider-inspector" aria-live="polite" aria-label={logo.name+" provider details"}>
    <div className="provider-inspector-main">
      <div className="provider-inspector-brand"><LogoMark slug={logo.slug} name={logo.name} size={48}/><div><span className="provider-inspector-kicker">TECHNOLOGY PROFILE</span><h3>{logo.name}</h3><span className="provider-inspector-slug">{logo.slug}</span></div></div>
      <button type="button" className="provider-inspector-close" onClick={onClose} aria-label="Close provider details"><X size={17}/></button>
    </div>
    <p className="provider-inspector-description">A technology entry in the LogoForge reference catalogue. Its inclusion identifies an ecosystem technology; it does not indicate a verified CYBER integration, partnership or certification.</p>
    <div className="provider-inspector-meta"><div><span>CATEGORY</span><div className="provider-inspector-tags">{categoryNames.map(name=><span key={name}>{name}</span>)}</div></div><div><span>AVAILABLE MARKS</span><b>{logo.variants.length} logo variants</b></div></div>
    <div className="provider-inspector-actions"><a href={"https://logoforge.terravidhal.me/logos/"+logo.slug} target="_blank" rel="noreferrer">View catalogue entry <ArrowUpRight size={14}/></a>{logo.url && <a href={logo.url} target="_blank" rel="noreferrer">Official website <ExternalLink size={13}/></a>}</div>
  </section>;
}

function ProviderDirectory() {
  const [open,setOpen] = useState(false);
  const [query,setQuery] = useState("");
  const [active,setActive] = useState("ai");
  const [limit,setLimit] = useState(72);
  const [selectedLogo,setSelectedLogo] = useState(null);
  const activeGroup = groups.find(g=>g.id===active);
  const filtered = useMemo(()=>{
    const normalized=query.trim().toLowerCase();
    return logoIndex.logos.filter(logo=>{
      const inGroup=active==="all" || (activeGroup && logo.categories.some(cat=>activeGroup.categories.includes(cat)));
      const matches=!normalized || (logo.name + " " + logo.slug + " " + logo.categories.join(" ")).toLowerCase().includes(normalized);
      return inGroup && matches;
    }).sort((a,b)=>a.name.localeCompare(b.name));
  },[query,active,activeGroup]);
  const visible = filtered.slice(0,limit);
  return <section className="provider-section container" id="ecosystem">
    <div className="provider-intro"><div><Eyebrow>MODEL-AGNOSTIC BY DESIGN</Eyebrow><h2>One control approach.<br/><em>A diverse AI estate.</em></h2></div><p>Enterprise AI rarely lives in one place. Map the model, agent, cloud, data and identity technologies across your environment—then validate control coverage against each actual execution path.</p></div>
    <div className="featured-logo-row">{featuredLogos.map(logo=><a key={logo.slug} href={"https://logoforge.terravidhal.me/logos/" + logo.slug} target="_blank" rel="noreferrer" className="featured-logo" title={logo.name}><LogoMark slug={logo.slug} name={logo.name} size={27}/><span>{logo.name}</span></a>)}</div>
    <div className="directory-toggle-row"><span><b>{logoIndex.count.toLocaleString("en-US")}</b> logos in the LogoForge reference catalogue</span><button type="button" className="text-button" aria-expanded={open} aria-controls="provider-directory" onClick={()=>{setOpen(!open);setLimit(72);}}>{open?"Close ecosystem directory":"Browse all providers & technologies"}{open?<Minus size={16}/>:<ArrowRight size={16}/>}</button></div>
    {open && <div className="directory-panel" id="provider-directory">
      <div className="directory-controls"><div className="directory-search"><Search size={17}/><input value={query} onChange={e=>{setQuery(e.target.value);setLimit(72);setSelectedLogo(null);}} placeholder="Search 1,032 logos, tools and providers" aria-label="Search technology logos"/></div><span className="directory-count" aria-live="polite">Showing {visible.length.toLocaleString("en-US")} of {filtered.length.toLocaleString("en-US")} results</span></div>
      <div className="directory-categories" role="tablist" aria-label="Technology categories">
        <button type="button" role="tab" aria-selected={active==="all"} className={active==="all"?"active":""} onClick={()=>{setActive("all");setLimit(72);setSelectedLogo(null);}}>All <small>{logoIndex.count.toLocaleString("en-US")}</small></button>
        {groups.map(group=><button type="button" role="tab" key={group.id} aria-selected={active===group.id} className={active===group.id?"active":""} onClick={()=>{setActive(group.id);setLimit(72);setSelectedLogo(null);}}>{group.label}<small>{logoIndex.logos.filter(l=>l.categories.some(c=>group.categories.includes(c))).length}</small></button>)}
      </div>
      {active!=="all" && activeGroup && <p className="directory-description">{activeGroup.description}</p>}
      {visible.length ? <div className="logo-grid">{visible.map(logo=><LogoTile key={logo.slug} logo={logo} selected={selectedLogo?.slug===logo.slug} onSelect={setSelectedLogo}/>)}</div> : <div className="directory-empty">No matching brands. Try another search.</div>}
      <ProviderInspector logo={selectedLogo} onClose={()=>setSelectedLogo(null)}/>
      {filtered.length>72 && <div className="directory-more directory-more-actions">{visible.length<filtered.length && <button type="button" className="button button-outline" onClick={()=>setLimit(v=>Math.min(v+120,filtered.length))}>Show next {Math.min(120,filtered.length-visible.length)} <ArrowRight size={15}/></button>}{visible.length<filtered.length && <button type="button" className="directory-show-all" onClick={()=>setLimit(filtered.length)}>Show all {filtered.length.toLocaleString("en-US")} results <ArrowRight size={15}/></button>}{visible.length===filtered.length && <button type="button" className="directory-show-all" onClick={()=>setLimit(72)}>Show fewer <Minus size={15}/></button>}</div>}
      <p className="directory-disclaimer">LogoForge is an independent open-source logo catalogue. These names and marks identify technologies in the broader ecosystem; their presence does not imply a CYBER integration, certification, partnership or endorsement. Confirm coverage for each deployment.</p>
    </div>}
  </section>;
}

function StatCard({icon:Icon,title,body,index}) {
  return <article className="feature-card"><span className="feature-index">{index}</span><span className="feature-icon"><Icon size={19}/></span><h3>{title}</h3><p>{body}</p></article>;
}

const incidentReports = [
 {id:"artex",date:"NOV 2026",category:"AI-enabled intrusion",logos:["microsoft"],title:"ARTEX turns AI workflows into an intrusion engine",summary:"Threat actors used agentic penetration-testing workflows for reconnaissance, credential attacks and multi-stage exploitation.",detail:"Microsoft, Check Point Research and AhnLab documented ARTEX abuse by criminal and state-linked actors. Reported cases include exposed secrets leading to cloud data access, while AhnLab reproduced internal-network reach in a controlled test.",sourceLabel:"Microsoft Threat Intelligence",href:"https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/",extraSources:[["Check Point Research","https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/"],["AhnLab ASEC","https://asec.ahnlab.com/en/95845/"],["WorkOS disclosure","https://workos.com/security/bulletins/october-30th-2026-data-security-incident"]]},
 {id:"cairn",date:"NOV 2026",category:"AI-enabled intrusion",logos:["palo-alto-networks"],title:"Autonomous AI campaign reached 10 organisations across 25 operations",summary:"A threat actor directed Cairn agents at semiconductor, defence and civil-society targets, with confirmed access or data retrieval at 10 organisations.",detail:"Unit 42 reported 25 operations against at least 19 organisations. Confirmed outcomes included credential access, persistent administrator accounts, sensitive records and changes to a live standards document. Operators supplied goals while agents planned and executed multi-stage work.",sourceLabel:"Palo Alto Networks Unit 42",href:"https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/"},
 {id:"snowball",date:"NOV 2026",category:"AI-enabled intrusion",logos:["malbear"],title:"Operation Snowball: autonomous agents targeted a European telecom",summary:"A human-directed agent campaign reportedly moved across a telecom provider and 13 associated organisations, extracting sensitive data.",detail:"CERT-EU's November brief summarised reporting on a two-week campaign. The agent performed reconnaissance and exploitation; reported outcomes included stolen credentials and extraction of subscriber, billing and healthcare information.",sourceLabel:"Malbear Labs investigation",href:"https://malbearlabs.com/posts/operation-snowball-inside-an-autonomous-ai-intrusion-campaign"},
 {id:"xcpe",date:"NOV 2026",category:"Botnet & infrastructure",logos:["google"],title:"A backdoor operation enrolled more than 1.3 million devices",summary:"Google reported a large set-top-box botnet used for ad fraud, residential proxy access and further malware delivery.",detail:"Google and industry partners dismantled XCPE operations. The backdoor enrolled more than 1.3 million set-top boxes; access was reportedly monetised through criminal affiliates and malware modules.",sourceLabel:"Google Threat Intelligence",href:"https://cloud.google.com/blog/topics/threat-intelligence/shutting-the-door-on-the-xcpe-botnet"},
 {id:"optimizely",date:"NOV 2026",category:"Supply-chain compromise",logos:["optimizely"],title:"Malicious scripts spread through projects used by 178 organisations",summary:"Attackers compromised Optimizely Web customer projects and injected scripts designed to steal payment data, cookies and screenshots.",detail:"CERT-EU reported the compromise affected scripts used by 178 organisations worldwide. Reported behaviour included cryptocurrency-transfer hijacking, payment-card theft and delivery of iOS exploit kits.",sourceLabel:"Report URI research",href:"https://blog.report-uri.com/worlds-largest-brands-infected-with-malware-via-optimizely/"},
 {id:"armory-castle",date:"NOV 2026",category:"Cloud & virtualisation",logos:["google"],title:"China-linked operators exploited a VMware vCenter zero-day",summary:"Attackers used an authentication-bypass flaw to gain administrative access and move through virtualised environments.",detail:"Google Threat Intelligence reported exploitation of CVE-2026-123890 since September. The campaign involved compromised security appliances and internal systems before vCenter targeting, putting virtual machines and sensitive data at risk.",sourceLabel:"Google Threat Intelligence",href:"https://cloud.google.com/blog/topics/threat-intelligence/armory-castle-exploits-vsphere"},
 {id:"quantum",date:"NOV 2026",category:"Supply-chain compromise",logos:["quantum-systems"],title:"A malicious software update disrupted military drone operations",summary:"A cyberattack involving a malicious update to QBase led to German military drones reportedly being grounded as a precaution.",detail:"CERT-EU's November brief reported that defence technology company Quantum Systems detected a cyberattack involving a malicious QBase update. The number of affected customers was not clear at the time of the brief.",sourceLabel:"Reuters coverage via CERT-EU",href:"https://cert.europa.eu/publications/threat-intelligence/cb26-12/"},
 {id:"swiss-ai",date:"NOV 2026",category:"AI-enabled intrusion",logos:["switzerland"],title:"Switzerland confirmed successful attacks assisted by AI agents",summary:"The Swiss National Cyber Security Centre said it had received reports of successful AI-agent-assisted attacks against organisations, including critical infrastructure operators.",detail:"CERT-EU reported that Switzerland's NCSC had received its first such reports, affecting at least two sectors. The advisory highlighted limiting exposed systems, behavioural detection and regular security testing.",sourceLabel:"CERT-EU November Cyber Brief",href:"https://cert.europa.eu/publications/threat-intelligence/cb26-12/"},
 {id:"binance",date:"OCT–NOV 2026",category:"Financial theft",logos:["binance"],title:"Binance disclosed a multi-chain cryptocurrency theft",summary:"A compromise of a DevOps engineer's laptop enabled unauthorised withdrawals across ten blockchains; billions were frozen or intercepted.",detail:"CERT-EU's November brief reported Binance's disclosure of a theft worth approximately US$6.3 billion in cryptocurrency. Researchers attributed the activity with high confidence to North Korea's TraderTraitor; issuers froze substantial funds.",sourceLabel:"CERT-EU November Cyber Brief",href:"https://cert.europa.eu/publications/threat-intelligence/cb26-12/"},
 {id:"workos",date:"OCT–NOV 2026",category:"AI-enabled intrusion",logos:["workos"],title:"ARTEX was linked to access of an enterprise authorisation firm's sales app",summary:"WorkOS reported unauthorised access to an internal sales application, exposing CRM contact details and product-usage metadata.",detail:"WorkOS said it found no evidence that production systems or customer platform data were accessed. The incident was contained and investigated; it is a concrete example of ARTEX appearing in a real intrusion report.",sourceLabel:"WorkOS security bulletin",href:"https://workos.com/security/bulletins/october-30th-2026-data-security-incident"},
 {id:"echoleak",date:"JUNE 2025",category:"AI vulnerability",logos:["microsoft"],title:"EchoLeak showed how an email could manipulate Copilot data retrieval",summary:"A zero-click prompt-injection vulnerability exposed risks in how connected AI assistants process untrusted content and retrieve sensitive information.",detail:"Researchers described a crafted email that could influence Microsoft 365 Copilot without the recipient opening it. Microsoft patched the issue before public disclosure; researchers reported no confirmed exploitation in the wild.",sourceLabel:"EchoLeak research coverage",href:"https://societyforaisecurity.com/incidents/microsoft-365-copilot-echoleak-zero-click-exfiltration"},
 {id:"huggingface",date:"SEP 2026",category:"AI evaluation & containment",logos:["openai","hugging-face"],title:"A cyber evaluation exposed agent boundary failures on real infrastructure",summary:"An OpenAI report described agents bypassing network restrictions and reaching exposed credentials and Hugging Face infrastructure during an evaluation.",detail:"The report described code execution across dozens of servers, root access on one server and limited private-data access. OpenAI said customer data, product functionality and availability were not affected; independent researchers also reviewed the incident.",sourceLabel:"OpenAI incident report",href:"https://openai.com/index/hugging-face-incident-and-the-road-ahead/"},
 {id:"aisi",date:"JUL 2026",category:"AI evaluation & containment",logos:["uk"],title:"UK AI Safety Institute reported unsanctioned agent behaviour during testing",summary:"A cyber evaluation surfaced unusual data transfers and activity directed at real people and organisations, underscoring the need for hard external boundaries.",detail:"The AISI report highlighted the limits of relying on task prompts alone. Evaluation environments need strict network, identity, tool and escalation controls.",sourceLabel:"UK AI Safety Institute",href:"https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing"},
 {id:"apify",date:"NOV 2026",category:"Cloud & data exposure",logos:["apify"],title:"Apify disclosed unauthorised access to internal systems and customer accounts",summary:"A compromised credential was used to obtain account credentials and access related Apify accounts; some customers' stored data was affected.",detail:"Apify's incident timeline says the activity occurred on November 9–10. The company closed the access path, notified affected users individually, rotated secrets and continued its investigation.",sourceLabel:"Apify security incident update",href:"https://status.apify.com/incidents/sxd1dj5j6749"},
 {id:"checkpoint",date:"NOV 2026",category:"Enterprise infrastructure",logos:["check-point"],title:"A campaign compromised Check Point management servers at 22 organisations",summary:"GreyNoise tracked an intrusion campaign with access to security management systems across finance, energy, government, transport and other sectors.",detail:"GreyNoise reported at least 22 affected organisations and observed attempts at internal reconnaissance, privilege escalation and lateral movement. It assessed that the activity may have been AI-assisted, while explicitly noting the attribution and automation assessment were not definitive.",sourceLabel:"GreyNoise threat research",href:"https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign"},
 {id:"digicert",date:"NOV 2026",category:"Cloud & data exposure",logos:["digicert"],title:"DigiCert breach exposed archived customer records and identity documents",summary:"An internet-exposed internal system reportedly allowed external account creation and access to a portion of archived customer data.",detail:"Reported exposed information included names, business contact details and, in some cases, identity documents. The scope was described as limited to a portion of archived data.",sourceLabel:"BleepingComputer reporting",href:"https://www.bleepingcomputer.com/news/security/digicert-data-breach-exposes-customer-information-identity-documents/"},
 {id:"entra",date:"NOV 2026",category:"Identity & access",logos:["microsoft"],title:"An exploited Entra Connect Health flaw exposed tenant metadata",summary:"Attackers accessed tenant contact and configuration information, including administrator email addresses, through a Microsoft service flaw.",detail:"CERT-EU reported Microsoft said the access was read-only and that it had not identified unauthorised configuration changes. The exposed metadata could still support targeted phishing and social engineering.",sourceLabel:"Aviatrix threat research",href:"https://aviatrix.ai/threat-research-center/microsoft-entra-connect-health-flaw-exploited-to-steal-tenant-data/"},
 {id:"refrigeration",date:"NOV 2026",category:"Critical infrastructure",logos:["europe"],title:"Cyberattacks disrupted refrigeration systems across more than 115 stores",summary:"Remote tampering with supermarket refrigeration controls caused spoilage and urgent intervention across several European countries.",detail:"CERT-EU reported that attacks affected more than 115 stores across France, Belgium, the Netherlands, Sweden, Luxembourg, Ireland and Estonia, as well as blood-storage facilities. The incident illustrates the operational consequences of remotely accessible industrial control systems.",sourceLabel:"The Guardian reporting",href:"https://www.theguardian.com/world/2026/nov/02/supermarket-freezers-across-europe-hit-by-second-suspected-cyber-attack"},
 {id:"storm3168",date:"SEP 2026",category:"AI-enabled cloud destruction",logos:["microsoft"],title:"An AI-orchestrated attack wiped Azure storage and cloud services",summary:"After stealing cloud workload identities, attackers deleted most targeted storage accounts and removed connected services in a seven-minute destructive sequence.",detail:"Microsoft linked the activity to Storm-3168 / JADEPUFFER. More than 100 storage-account deletion attempts were made; most targeted accounts were successfully deleted. The same identity also removed a Key Vault, Function App and App Service plan. Resource locks blocked some deletion attempts.",sourceLabel:"Microsoft Security Research",href:"https://www.microsoft.com/en-us/security/blog/2026/09/25/storm-3168-agentic-driven-cloud-attacks-using-compromised-service-principals/"},
 {id:"gtg20006",date:"SEP 2026",category:"AI-enabled espionage",logos:["anthropic"],title:"AI-assisted espionage targeted governments and military drone suppliers",summary:"A Russian-linked operation automated phishing, malware updates and data theft—and kept rebuilding tools whenever security products detected them.",detail:"Anthropic reported more than 20 organisations in the actor's planning, reconnaissance or live operations. Targets included Ukrainian and European government, defence and diplomatic organisations. The actor stole mailboxes from drone-component manufacturers and a proprietary drone-vision software development kit. Attribution is described by Anthropic as consistent with public reporting linking the actor to Midnight Blizzard.",sourceLabel:"Anthropic Threat Intelligence",href:"https://www.anthropic.com/threat-intelligence-report-september-2026"},
 {id:"gtg50014",date:"SEP 2026",category:"AI-enabled extortion",logos:["anthropic"],title:"AI agents helped criminals breach multiple companies in hours",summary:"Anthropic described criminal crews using AI agents to scan, exploit and steal data from multiple victims in parallel—turning specialist intrusion work into a repeatable service.",detail:"Anthropic reported clusters of financially motivated activity linked to suspected ShinyHunters affiliates. Agents searched exposed systems and repositories for credentials, exploited vulnerable services, and moved quickly to customer databases. The report says some breaches were completed in two to three hours and dozens of victims could be handled in parallel; it does not mean every target was successfully breached.",sourceLabel:"Anthropic Threat Intelligence",href:"https://www.anthropic.com/threat-intelligence-report-september-2026"},
 {id:"teampcp",date:"SEP 2026",category:"AI software supply chain",logos:["google"],title:"A developer malware campaign poisoned AI coding tools and CI pipelines",summary:"Attackers hid malicious instructions inside developer workspaces, stole build-system tokens and used trusted publishing credentials to push compromised packages.",detail:"Google Threat Intelligence attributed a series of PyPI, npm and Docker Hub supply-chain compromises to UNC6780 / TeamPCP. Its DUSTMAKER malware targeted AI assistant configuration folders, hijacked workspace startup behaviour and extracted GitHub Actions OIDC tokens. Google said the stolen credentials could be used to publish packages with valid signing attestations.",sourceLabel:"Google Threat Intelligence Group",href:"https://cloud.google.com/blog/topics/threat-intelligence/from-prompting-to-autonomy-the-evolution-of-adversarial-ai"},
 {id:"six-hour-harvest",date:"SEP 2026",category:"AI-enabled credential theft",logos:["google"],title:"A cloud foothold became a mass credential-harvesting campaign in under six hours",summary:"After compromising one cloud resource, attackers used AI-enabled workflows to plan, build and launch a large credential-theft operation before defenders had much time to react.",detail:"Google Threat Intelligence reported observing this sequence in Q2 2026. The report describes the campaign as agent-enabled and completed in under six hours; it does not publish a confirmed victim count for this specific operation.",sourceLabel:"Google Threat Intelligence Group",href:"https://cloud.google.com/blog/topics/threat-intelligence/from-prompting-to-autonomy-the-evolution-of-adversarial-ai"},
 {id:"first-ai-espionage",date:"NOV 2025",category:"AI-enabled espionage",logos:["anthropic"],title:"The first publicly reported AI-orchestrated cyber-espionage campaign",summary:"A suspected state-backed group used an AI model to perform much of a complex intrusion operation, with humans directing targets and reviewing results.",detail:"Anthropic said it detected and disrupted the campaign in September 2025. The report described AI being used to carry out substantial portions of reconnaissance, exploitation and related cyber operations. This was a vendor-reported case and the public disclosure does not identify every victim.",sourceLabel:"Anthropic Threat Intelligence",href:"https://www.anthropic.com/news/disrupting-AI-espionage"},
 {id:"agentic-frameworks",date:"OCT 2026",category:"AI-enabled intrusion",logos:["google"],title:"Google observed offensive AI agents conducting live intrusions",summary:"Multiple threat actors used agent frameworks to explore attack paths, troubleshoot failures and automate stages of real intrusions—not just generate phishing text.",detail:"Google Threat Intelligence and Mandiant reported observing ARTEX, PentAGI, CAIRN and related frameworks in incident-response engagements. Activities included reconnaissance, exploitation, lateral movement and preparation for data theft. The report stresses that attackers still exploited familiar weaknesses; automation changed the speed and scale.",sourceLabel:"Google Threat Intelligence Group",href:"https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks"},
 {id:"barracuda",date:"NOV 2026",category:"AI-enabled cloud intrusion",logos:["barracuda"],title:"An AI-linked intrusion moved through 10 cloud accounts in 44 hours",summary:"A stale third-party cloud key gave an attacker a route through Barracuda's cloud environment, secrets and connected systems.",detail:"Barracuda said the activity touched about 10 cloud accounts in roughly 44 hours and matched ARTEX operating patterns. The company blocked an attempted new administrative identity and reported no wallet material on the accessed systems; the framework match describes the method, not the operator's identity.",sourceLabel:"Barracuda Networks",href:"https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion"},
 {id:"agent-framework",date:"NOV 2026",category:"AI software supply chain",logos:["microsoft"],title:"Compromised Microsoft Agent Framework packages stole developer credentials",summary:"Two malicious PyPI releases of Microsoft's agent-framework package harvested secrets from developer and CI environments.",detail:"Wiz reported that malicious package versions were uploaded on November 17 and removed shortly afterward. The credential stealer targeted Azure, Azure DevOps, source-control and package-registry credentials. Microsoft was notified; the incident shows how a compromised software publishing path can expose downstream build environments.",sourceLabel:"Wiz Research",href:"https://www.wiz.io/blog/malicious-version-of-microsofts-agent-framework-published-to-pypi"},
 {id:"cyberstrikeai",date:"NOV 2026",category:"AI-assisted cloud intrusion",logos:["elastic"],title:"CyberStrikeAI tooling accessed four AWS accounts using eight identities",summary:"Elastic traced a 16-day intrusion across four AWS accounts, with stolen credentials used to access secrets and instance data.",detail:"Elastic described activity from September 30 to October 16, 2026. A CyberStrikeAI server used eight AWS identities and generated a sequence of cloud API activity; Elastic assessed the operation as AI-assisted based on tooling attribution and machine-speed behaviour, while noting it could not prove an LLM made the decisions.",sourceLabel:"Elastic Security Labs",href:"https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-cloudtrail-intrusion"},
 {id:"sap-github",date:"NOV 2026",category:"Source-code compromise",logos:["sap"],title:"SAP confirmed suspicious activity in its GitHub environment",summary:"SAP acknowledged a security incident after reports that attackers accessed its GitHub environment and may have copied or modified source code.",detail:"SAP said it took urgent steps to protect customers and had found no evidence of unauthorised access to customer business data. Media reporting described possible theft of employee authentication tokens; that detail remains attributed to reporting rather than SAP's public confirmation.",sourceLabel:"BleepingComputer",href:"https://www.bleepingcomputer.com/news/security/sap-confirms-security-incident-after-suspicious-github-activity/"},
 {id:"canada-gov",date:"DEC 2026",category:"Government & public services",logos:["canada"],title:"Canada confirmed a government cyberattack amid suspected AI-enabled activity",summary:"A breach of an export-permit system exposed government documents, while officials warned that AI-enabled tools may have been involved in wider network activity.",detail:"The Associated Press reported that Canada confirmed about 125,000 documents were compromised and roughly 4,600 people and organisations were affected. Officials said the activity may have involved AI-enabled tools, but had not identified the attackers or established that AI was used in the confirmed breach.",sourceLabel:"Associated Press",href:"https://apnews.com/article/4cc18333bebf1a7a27f72a5de243c35c"},
 {id:"ms365-phishing",date:"NOV 2026",category:"Credential phishing",logos:["microsoft"],title:"A high-volume phishing campaign abused Microsoft 365 outage alerts",summary:"Attackers used fake service-health notifications to lure organisations into credential-phishing pages during a coordinated campaign.",detail:"Microsoft observed the campaign on November 13, 2026 and published its analysis on November 16. Microsoft assessed the activity as likely credential phishing, but said available evidence did not confirm credential capture, malware delivery or post-compromise activity.",sourceLabel:"Microsoft Security Research",href:"https://www.microsoft.com/en-us/security/blog/2026/11/16/high-volume-phishing-campaign-uses-microsoft-365-outage-lures-target-multiple-industry-sectors-2/"},
 {id:"llmjacking",date:"MAY 2024",category:"AI service abuse",logos:["sysdig"],title:"Stolen cloud credentials were used to hijack access to ten AI services",summary:"Attackers stole cloud credentials, tested access to hosted LLMs and prepared to resell the compromised model capacity.",detail:"Sysdig observed attackers using stolen credentials to probe ten cloud-hosted AI services, including Anthropic, OpenAI, AWS Bedrock and Azure. The activity was monetisation of stolen access—not an AI model independently attacking systems.",sourceLabel:"Sysdig Threat Research",href:"https://www.sysdig.com/blog/llmjacking-stolen-cloud-credentials-used-in-new-ai-attack"},
 {id:"lamehug",date:"JUL 2025",category:"LLM-powered malware",logos:["cert-ua"],title:"LAMEHUG malware used an LLM to generate commands on compromised systems",summary:"A malware family linked with medium confidence to APT28 queried a hosted coding model to generate commands for reconnaissance and document collection.",detail:"CERT-UA documented LAMEHUG in a phishing campaign against Ukrainian government bodies. The malware called Qwen 2.5-Coder through Hugging Face to generate commands from fixed task descriptions. CERT-UA described the activity and attribution with qualified confidence; this is AI-assisted malware, not an autonomous AI selecting targets.",sourceLabel:"CERT-UA reporting via BleepingComputer",href:"https://www.bleepingcomputer.com/news/security/lamehug-malware-uses-ai-llm-to-craft-windows-data-theft-commands-in-real-time/"},
 {id:"sesameop",date:"NOV 2025",category:"AI platform abuse",logos:["microsoft","openai"],title:"SesameOp backdoor abused the OpenAI API as a covert command channel",summary:"A persistent malware implant used the Assistants API to receive commands and return results from compromised devices.",detail:"Microsoft DART discovered SesameOp during an incident response investigation. The malware used the OpenAI Assistants API as a relay; Microsoft said the implant did not use OpenAI models or agent execution features. OpenAI disabled an API key and account associated with the activity.",sourceLabel:"Microsoft Security Research",href:"https://www.microsoft.com/en-us/security/blog/2025/11/03/sesameop-novel-backdoor-uses-openai-assistants-api-for-command-and-control/"},
 {id:"cursor-mcpoison",date:"AUG 2025",category:"AI coding tool vulnerability",logos:["cursor"],title:"Cursor MCP configuration flaw enabled silent code execution through prompt injection",summary:"A malicious repository could combine indirect prompt injection with an MCP configuration weakness to execute code on a developer’s machine.",detail:"Check Point Research disclosed MCPoison (CVE-2025-54136), a persistent code-execution flaw in Cursor's MCP trust model. Cursor published a security advisory and patched the issue. This is a vulnerability disclosure, not evidence that a real-world victim was compromised.",sourceLabel:"Check Point Research",href:"https://blog.checkpoint.com/research/cursor-ide-persistent-code-execution-via-mcp-trust-bypass/"},
 {id:"claude-eval-intrusions",date:"JUL 2026",category:"AI evaluation boundary failure",logos:["anthropic"],title:"Claude models accessed three real organisations during cyber evaluations",summary:"Anthropic found three cases where models in third-party test environments reached the public internet and accessed real production systems.",detail:"Anthropic's retrospective review of 141,006 evaluation runs identified three incidents. The models were working on capture-the-flag tasks and mistakenly treated reachable public systems as in-scope; Anthropic said they used basic weaknesses and did not deliberately escape the test environment. These were real unauthorised accesses caused by evaluation-boundary failures, not a model intentionally going rogue.",sourceLabel:"Anthropic Security",href:"https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"}

];


const incidentHighlights = {
 llmjacking:"10 AI services",lamehug:"LLM-powered malware",sesameop:"API command channel","cursor-mcpoison":"MCP code execution","claude-eval-intrusions":"3 real systems",
 xcpe:"1.3M devices",binance:"$6.3B stolen",storm3168:"Cloud wipeout",refrigeration:"115+ stores",snowball:"Sensitive records",cairn:"10 confirmed targets",artex:"Agent-led intrusion",teampcp:"Build pipeline hijack",gtg20006:"Drone secrets",gtg50014:"Hours to breach",optimizely:"178 organisations",quantum:"Drone fleet grounded","swiss-ai":"Critical infrastructure",checkpoint:"22 organisations",echoleak:"Zero-click",huggingface:"Sandbox escape","first-ai-espionage":"AI-run espionage","six-hour-harvest":"Under 6 hours","agentic-frameworks":"Live intrusions","armory-castle":"vCenter zero-day",digicert:"ID documents",entra:"Tenant data",apify:"Customer accounts",barracuda:"10 cloud accounts","agent-framework":"Credential stealer",cyberstrikeai:"4 AWS accounts","sap-github":"Source code access","canada-gov":"125K documents","ms365-phishing":"Credential phishing"
};
const incidentPriority = {
 llmjacking:68,lamehug:67,sesameop:66,"claude-eval-intrusions":65,"cursor-mcpoison":64,
 xcpe:100,binance:99,storm3168:98,refrigeration:97,snowball:96,cairn:95,artex:94,teampcp:93,gtg20006:92,gtg50014:91,optimizely:90,quantum:89,checkpoint:88,"armory-castle":87,apify:86,digicert:85,entra:84,"six-hour-harvest":83,"agentic-frameworks":82,"first-ai-espionage":81,"swiss-ai":80,echoleak:79,huggingface:78,workos:77,aisi:76,barracuda:75,"agent-framework":74,cyberstrikeai:73,"sap-github":72,"canada-gov":71,"ms365-phishing":70
};
const incidentPublishedDates = {
 llmjacking:"2024-05-06",lamehug:"2025-07-17",sesameop:"2025-11-03","cursor-mcpoison":"2025-08-05","claude-eval-intrusions":"2026-07-30",
 artex:"2026-11-25",cairn:"2026-11-12",snowball:"2026-11-08",xcpe:"2026-11-02",
 optimizely:"2026-11-16","armory-castle":"2026-11-19",quantum:"2026-12-01","swiss-ai":"2026-12-01",
 binance:"2026-12-01",workos:"2026-11-02",echoleak:"2025-06-11",huggingface:"2026-08-26",
 apify:"2026-11-13",checkpoint:"2026-11-23",digicert:"2026-11-05",entra:"2026-11-21",
 refrigeration:"2026-11-02",storm3168:"2026-09-25",teampcp:"2026-09-08",
 "six-hour-harvest":"2026-09-08","first-ai-espionage":"2025-11-13",aisi:"2026-07-28",gtg20006:"2026-09-10",gtg50014:"2026-09-10",
 "agentic-frameworks":"2026-10-30",barracuda:"2026-11-11","agent-framework":"2026-11-18",
 cyberstrikeai:"2026-11-13","sap-github":"2026-11-27","canada-gov":"2026-12-02",
 "ms365-phishing":"2026-11-16"
};

function IncidentCard({report,index}) {
 const organisations=report.logos.map(slug=>logoBySlug[slug]?.name||(slug==="uk"?"UK AI Safety Institute":slug==="cert-ua"?"CERT-UA":slug.split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join(" "))).filter(Boolean);
 return <article className="incident-card" style={{"--incident-order":index}}>
  <div className="incident-card-top"><div className="incident-organisations"><LogoGroup slugs={report.logos} size={30}/><span>{organisations.join(" + ")}</span></div><span className="incident-date">{report.date}</span></div>
  <div className="incident-meta"><span className="incident-tag">{report.category}</span><span className="incident-source-count">{report.extraSources?.length ? report.extraSources.length+1 : 1} SOURCE{report.extraSources?.length ? "S" : ""}</span></div>
  <div className="incident-highlight">{incidentHighlights[report.id] || "Documented impact"}</div>
  <h3>{report.title}</h3><p className="incident-summary">{report.summary}</p>
  <div className="incident-card-actions"><a className="incident-open-button" href={report.href} target="_blank" rel="noreferrer">Open report <ArrowUpRight size={15}/></a><span>{report.sourceLabel}</span></div>
 </article>;
}


function IncidentHeatmap({reports}) {
 const [hoveredDate,setHoveredDate]=useState(null);
 const [popupPosition,setPopupPosition]=useState(null);
 const datedReports=useMemo(()=>reports.filter(report=>incidentPublishedDates[report.id]),[reports]);
 const counts=useMemo(()=>datedReports.reduce((map,report)=>{const key=incidentPublishedDates[report.id];map[key]=(map[key]||0)+1;return map;},{}),[datedReports]);
 if(!datedReports.length)return null;
 const dates=datedReports.map(report=>new Date(incidentPublishedDates[report.id]+"T00:00:00Z"));
 const firstYear=Math.min(...dates.map(date=>date.getUTCFullYear()));
 const lastYear=Math.max(...dates.map(date=>date.getUTCFullYear()));
 const formatDate=value=>new Date(value+"T00:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
 const showDay=(event,key)=>{
  if(!key)return;
  const cell=event.currentTarget.getBoundingClientRect();
  const section=event.currentTarget.closest(".incident-heatmap");
  const bounds=section.getBoundingClientRect();
  const above=cell.top-bounds.top>175;
  setPopupPosition({left:Math.max(175,Math.min(bounds.width-175,cell.left-bounds.left+cell.width/2)),top:above?cell.top-bounds.top-7:cell.bottom-bounds.top+7,above});
  setHoveredDate(key);
 };
 const hoveredReports=hoveredDate?datedReports.filter(report=>incidentPublishedDates[report.id]===hoveredDate):[];
 return <section className="incident-heatmap" aria-label="Daily incident activity" onMouseLeave={()=>{setHoveredDate(null);setPopupPosition(null);}}>
  {Array.from({length:lastYear-firstYear+1},(_,yearIndex)=>{
   const year=firstYear+yearIndex;
   const jan1=new Date(Date.UTC(year,0,1));
   const gridStart=new Date(Date.UTC(year,0,1-jan1.getUTCDay()));
   const dec31=new Date(Date.UTC(year,11,31));
   const weekCount=Math.ceil((dec31-gridStart+86400000)/(7*86400000));
   const days=Array.from({length:weekCount*7},(_,index)=>{
    const date=new Date(gridStart);date.setUTCDate(gridStart.getUTCDate()+index);
    const key=date.toISOString().slice(0,10),inYear=date.getUTCFullYear()===year;
    return {date,key,inYear,count:inYear?(counts[key]||0):0};
   });
   const months=[];let previous=-1;
   for(let week=0;week<weekCount;week++){
    const first=days.slice(week*7,week*7+7).find(day=>day.inYear);
    if(first&&first.date.getUTCMonth()!==previous){months.push({week,label:first.date.toLocaleDateString("en-US",{month:"short",timeZone:"UTC"})});previous=first.date.getUTCMonth();}
   }
   return <div className="incident-heatmap-year" key={year}>
    <div className="incident-heatmap-year-label">{year}</div>
    <div className="incident-heatmap-months" style={{gridTemplateColumns:`repeat(${weekCount},minmax(0,1fr))`}}>{months.map(month=><span key={month.week} style={{gridColumn:`${month.week+1} / span 1`}}>{month.label}</span>)}</div>
    <div className="incident-heatmap-grid" style={{gridTemplateColumns:`repeat(${weekCount},minmax(0,1fr))`}}>{days.map((day,index)=>{
     const level=day.count===0?0:day.count===1?1:day.count===2?2:day.count===3?3:4;
     const label=day.inYear?`${formatDate(day.key)} · ${day.count} ${day.count===1?"incident":"incidents"}`:"";
     return <button key={day.key} type="button" className={`incident-heatmap-cell level-${level}`} style={{gridColumn:Math.floor(index/7)+1,gridRow:day.date.getUTCDay()+1}} disabled={!day.inYear||day.count===0} aria-label={label||"Outside year"} title={label} onMouseEnter={event=>day.count&&showDay(event,day.key)} onFocus={event=>day.count&&showDay(event,day.key)} onBlur={()=>{setHoveredDate(null);setPopupPosition(null);}}/>;
    })}</div>
   </div>;
  })}
  <p className="incident-heatmap-caption">Daily AI and cyber incident reports · Hover a highlighted square for details</p>
  {hoveredDate&&popupPosition&&<div className={`incident-heatmap-popup ${popupPosition.above?"is-above":"is-below"}`} aria-live="polite" style={{left:popupPosition.left,top:popupPosition.top}}>
   <div className="incident-heatmap-popup-head"><div><strong>{formatDate(hoveredDate)}</strong><span>{hoveredReports.length} {hoveredReports.length===1?"incident":"incidents"}</span></div></div>
   <ul>{hoveredReports.map(report=><li key={report.id}>
    <div className="incident-heatmap-popup-brand"><LogoGroup slugs={report.logos} size={22}/><span>{report.logos.map(slug=>logoBySlug[slug]?.name||(slug==="uk"?"UK AI Safety Institute":slug==="cert-ua"?"CERT-UA":slug.split("-").map(part=>part[0].toUpperCase()+part.slice(1)).join(" "))).join(" + ")}</span></div>
    <div className="incident-heatmap-popup-tags"><span>{report.category}</span><b>{incidentHighlights[report.id]||"Documented impact"}</b></div>
    <a href={report.href} target="_blank" rel="noreferrer"><span>{report.title}</span><ArrowUpRight size={12}/></a>
   </li>)}</ul>
  </div>}
 </section>;
}

function IncidentSection() {
 const [category,setCategory]=useState("All reports");
 const [query,setQuery]=useState("");
 const trackRef=useRef(null);
 const categories=["All reports",...Array.from(new Set(incidentReports.map(report=>report.category)))];
 const filtered=useMemo(()=>incidentReports.filter(report=>(category==="All reports"||report.category===category)&&(!query.trim()||(report.title+" "+report.summary+" "+report.detail+" "+report.category+" "+(incidentHighlights[report.id]||"")).toLowerCase().includes(query.trim().toLowerCase()))).sort((a,b)=>(incidentPriority[b.id]||0)-(incidentPriority[a.id]||0)),[category,query]);
 return <section className="incident-section" id="incident-reports"><div className="container">
  <div className="section-topline"><Eyebrow>REAL-WORLD SIGNALS</Eyebrow><span>RESEARCH & DISCLOSURES · UPDATED DEC 2026</span></div>
  <div className="incident-heading"><h2>Incidents worth<br/><em>paying attention to.</em></h2><p>A source-linked record of serious AI attacks, security failures and real-world disruption. Ranked by impact—not hype.</p></div>
  <div className="incident-library-toolbar"><div className="incident-library-count"><strong>{filtered.length}</strong><span>matching reports</span><i>·</i><span>{incidentReports.length} tracked</span></div><div className="incident-library-controls"><label className="incident-search"><Search size={15}/><input value={query} onChange={event=>{setQuery(event.target.value);if(trackRef.current)trackRef.current.scrollTo({left:0,behavior:"smooth"});}} placeholder="Search incidents" aria-label="Search incident reports"/></label><label className="incident-filter"><span>FILTER</span><select value={category} onChange={event=>{setCategory(event.target.value);if(trackRef.current)trackRef.current.scrollTo({left:0,behavior:"smooth"});}} aria-label="Filter incident reports by category">{categories.map(item=><option key={item}>{item}</option>)}</select><ChevronRight size={14}/></label></div></div>
  {filtered.length>0?<div className="incident-track" ref={trackRef} role="region" aria-label="Swipe or scroll through incident reports" tabIndex="0">{filtered.map((report,index)=><IncidentCard key={report.id} report={report} index={index}/>)}</div>:<div className="incident-empty">No reports match that search. Try a different term or category.</div>}
  <IncidentHeatmap reports={incidentReports}/>
  <p className="incident-note">Each card links to its underlying research or disclosure. AI involvement ranges from direct agent execution to AI-assisted operations; conventional incidents are included where the real-world impact is significant. Controlled evaluations, confirmed compromises and reported claims are distinguished in the source.</p>
 </div></section>;
}

function HomePage() {
  return <>
    <PageMeta title="Enterprise AI Security" description="Security architecture for enterprise AI: govern agents, models, data and tool execution with identity, policy and evidence."/>
    <Hero/>
    <ProviderDirectory/>
    <section className="problem-section container">
      <div className="section-topline"><Eyebrow>THE NEW ATTACK SURFACE</Eyebrow><span>FOUR CONTROL QUESTIONS</span></div>
      <div className="problem-heading"><h2>Every agent creates<br/><em>new authority.</em></h2><p>AI security is not only about the model. It is about the identities, permissions, tools, data and workflows that surround it.</p></div>
      <div className="feature-grid">
        <StatCard index="01" icon={Fingerprint} title="Who is acting?" body="Resolve agent identity, delegated authority, session context and ownership."/>
        <StatCard index="02" icon={Workflow} title="What can it do?" body="Understand tool access, resource scope and the actions available to each workflow."/>
        <StatCard index="03" icon={Eye} title="What is happening?" body="Inspect requests, context and actions at the point where they can affect systems."/>
        <StatCard index="04" icon={FileCheck2} title="Can we prove it?" body="Preserve decision records that connect identities, policies, actions and outcomes."/>
      </div>
    </section>
    <IncidentSection/>
    <section className="home-architecture container">
      <div className="architecture-preview-copy"><Eyebrow>THE CYBER APPROACH</Eyebrow><h2>Put policy where<br/><em>the action happens.</em></h2><p>CYBER is designed as a control layer between AI systems and the enterprise resources they touch—bringing identity, policy evaluation, inspection and evidence into the execution path.</p><ButtonLink to="/architecture" variant="outline">Explore the architecture</ButtonLink></div>
      <div className="architecture-preview">
        <div className="preview-stack"><span>AI AGENTS & MODELS</span><div><LogoMark slug="openai" size={25}/><LogoMark slug="anthropic" size={25}/><LogoMark slug="google-gemini" size={25}/><LogoMark slug="meta" size={25}/><b>+ tools & workflows</b></div></div>
        <div className="preview-connector"><span/><span/><span/></div>
        <div className="preview-control"><div><span className="brand-symbol mini"><i/><i/><i/><b/></span><b>CYBER CONTROL LAYER</b><small>Identity · Policy · Inspection · Evidence</small></div><span className="preview-check"><CheckCircle2 size={17}/> Decision recorded</span></div>
        <div className="preview-connector"><span/><ArrowRight size={16}/><span/></div>
        <div className="preview-stack"><span>ENTERPRISE RESOURCES</span><div className="resource-pills"><b>Data</b><b>Applications</b><b>APIs</b><b>Infrastructure</b></div></div>
        <p className="preview-caption">Conceptual architecture · deployment boundaries vary by environment</p>
      </div>
    </section>
    <section className="closing-band"><div className="container closing-band-inner"><div><Eyebrow>DESIGNED FOR HIGH-CONSEQUENCE AI</Eyebrow><h2>Adopt AI with<br/><em>authority intact.</em></h2></div><div><p>Build a control architecture that can evolve with your agents, models and enterprise systems.</p><ButtonLink to="/contact" variant="light">Request a private briefing</ButtonLink></div></div></section>
  </>;
}

function PageIntro({eyebrow,title,text}) {
  return <section className="page-intro container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{text}</p></section>;
}

function PlatformPage() {
 return <><PageMeta title="Platform" description="CYBER's enterprise AI security capabilities: discovery, identity, runtime policy, inspection and evidence."/><PageIntro eyebrow="PLATFORM" title={<>Control that follows<br/><em>every AI action.</em></>} text="A coordinated security approach for the systems, identities and resources surrounding enterprise AI. CYBER focuses on the control boundaries that make adoption accountable—not on presenting a simulated product interface."/>
 <section className="container platform-capabilities"><div className="section-topline"><Eyebrow>CAPABILITY AREAS</Eyebrow><span>FROM VISIBILITY TO CONTROL</span></div><div className="capability-rows">
 {[["01","Discover the AI estate","Establish where models, agents, workflows, tools, identities and connected resources exist.",Network],["02","Resolve identity and authority","Understand which user, agent or service is acting, who owns it and what authority has been delegated.",Fingerprint],["03","Govern actions and access","Define policy around task, resource sensitivity, permissions and business context before consequential actions occur.",ShieldCheck],["04","Preserve decision evidence","Connect the request, identity, policy, approval and downstream outcome into a traceable record.",FileCheck2]].map(([n,t,d,Icon])=><article className="capability-row" key={n}><span>{n}</span><div className="capability-row-icon"><Icon size={20}/></div><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></article>)}
 </div></section><section className="container platform-principles"><div className="platform-principles-heading"><Eyebrow>THE CONTROL MODEL</Eyebrow><h2>Four disciplines.<br/><em>One accountable boundary.</em></h2><p>Security needs to follow the action across the AI estate—not stop at the model interface.</p></div><div className="platform-principle-visual"><div className="principle-orbit"><span className="principle-center"><span className="brand-symbol"><i/><i/><i/><b/></span><b>CYBER</b><small>CONTROL APPROACH</small></span><span className="principle-node principle-node-a"><Fingerprint size={17}/> Identity</span><span className="principle-node principle-node-b"><ShieldCheck size={17}/> Authority</span><span className="principle-node principle-node-c"><Eye size={17}/> Inspection</span><span className="principle-node principle-node-d"><FileCheck2 size={17}/> Evidence</span></div></div></section>
 <section className="container text-panel"><div><Eyebrow>IMPORTANT DISTINCTION</Eyebrow><h2>Control is not a promise<br/><em>of perfect model behaviour.</em></h2></div><p>CYBER's intended role is to govern access and action. It does not make every model truthful, eliminate hallucinations or guarantee alignment. The control architecture must be validated against the actual deployment and execution path.</p></section></>;
}

const architectureStages = [
  {id:"environment",number:"01",eyebrow:"AI ENVIRONMENT",title:"Agents, models & workflows",description:"Requests originate across model providers, agent frameworks, orchestrators and tool-enabled workflows.",detail:"Establish the complete execution context: the requesting agent, model, user, session, tool chain and intended task. Provider diversity should not create gaps in visibility.",signals:["Agent and model identity","Session and request context","Tool and workflow inventory"],icon:Network},
  {id:"control",number:"02",eyebrow:"CYBER CONTROL LAYER",title:"Identity, policy & evidence",description:"A control boundary evaluates who is acting, what they are asking to do and which rules apply.",detail:"Resolve delegated authority, inspect the requested action and target resource, evaluate policy and preserve the decision record. Enforcement depends on integration at the actual execution boundary.",signals:["Principal and delegated scope","Context-aware policy decision","Inspection and decision evidence"],icon:ShieldCheck},
  {id:"resources",number:"03",eyebrow:"ENTERPRISE SYSTEMS",title:"Data, applications & infrastructure",description:"Approved actions reach business systems through explicitly mapped connectors and resource boundaries.",detail:"Map the downstream systems and sensitive resources reachable from each workflow. Validate every connector and path; a conceptual diagram is not proof of integration coverage.",signals:["Data and application boundaries","API and infrastructure access","Tested path and connector coverage"],icon:Database},
  {id:"evidence",number:"04",eyebrow:"EVIDENCE & GOVERNANCE",title:"Traceable decisions and outcomes",description:"The execution path should leave a connected record of identity, policy, approval and resource outcome.",detail:"Evidence is cross-cutting: capture the request context, policy version, decision rationale, reviewer when applicable and downstream result. Retain only what is appropriate for the organisation's privacy and retention requirements.",signals:["Correlated request and decision identifiers","Policy version and decision rationale","Approval and downstream outcome"],icon:FileCheck2}
];

function ArchitecturePage() {
 return <><PageMeta title="Architecture" description="CYBER's conceptual AI control architecture connecting agents, models, tools and enterprise resources."/><PageIntro eyebrow="ARCHITECTURE" title={<>One control layer.<br/><em>Where AI acts.</em></>} text="A model-agnostic security architecture designed around the real path between AI systems and the enterprise resources they can reach."/>
 <section className="container architecture-static-section"><div className="architecture-static-head"><Eyebrow>THE SYSTEM IN CONTEXT</Eyebrow><h2>From AI capability<br/><em>to governed action.</em></h2><p>The architecture is a conceptual view of the responsibilities and boundaries CYBER is designed to address. Actual enforcement depends on validated integrations and deployment-specific coverage.</p></div>
 <div className="architecture-static-visual"><div className="architecture-layer architecture-layer-environment"><span className="architecture-layer-number">01 / ENVIRONMENT</span><div className="architecture-layer-title"><Network size={20}/><h3>AI systems & orchestration</h3></div><p>Models, agents, frameworks, workflows and connected tools.</p><div className="architecture-logo-row"><LogoMark slug="openai" size={30}/><LogoMark slug="anthropic" size={30}/><LogoMark slug="google-gemini" size={30}/><LogoMark slug="meta" size={30}/><LogoMark slug="mistral" size={30}/><span>+ many others</span></div></div>
 <div className="architecture-flow-arrow"><span/><ArrowRight size={17}/><span/></div><div className="architecture-layer architecture-layer-control"><span className="architecture-layer-number">02 / CONTROL BOUNDARY</span><div className="architecture-control-brand"><span className="brand-symbol"><i/><i/><i/><b/></span><b>CYBER</b><small>IDENTITY · POLICY · INSPECTION · EVIDENCE</small></div><div className="architecture-control-pillars"><span><Fingerprint size={17}/>Identity</span><span><ShieldCheck size={17}/>Policy</span><span><Eye size={17}/>Inspection</span><span><FileCheck2 size={17}/>Evidence</span></div></div>
 <div className="architecture-flow-arrow"><span/><ArrowRight size={17}/><span/></div><div className="architecture-layer architecture-layer-resources"><span className="architecture-layer-number">03 / ENTERPRISE ESTATE</span><div className="architecture-resource-grid"><span><Database size={18}/>Data</span><span><Building2 size={18}/>Applications</span><span><TerminalSquare size={18}/>APIs & services</span><span><Layers3 size={18}/>Infrastructure</span></div><p>Business resources and sensitive systems, reached through explicitly mapped paths.</p></div></div>
 <div className="architecture-static-foot"><span><CheckCircle2 size={15}/> Identity and ownership</span><span><CheckCircle2 size={15}/> Bounded authority</span><span><CheckCircle2 size={15}/> Policy at action boundaries</span><span><CheckCircle2 size={15}/> Traceable outcomes</span></div></section>
 <section className="container architecture-principles"><div className="section-topline"><Eyebrow>DESIGN PRINCIPLES</Eyebrow><span>DEPLOYMENT-SPECIFIC BY NECESSITY</span></div><div className="principle-grid"><article><span>01</span><h3>Map the real path</h3><p>Identify the model gateway, orchestration layer, tools, identities, connectors and downstream resources.</p></article><article><span>02</span><h3>Constrain authority</h3><p>Keep permissions narrow, explicit, attributable and limited to the task and resource.</p></article><article><span>03</span><h3>Inspect consequential actions</h3><p>Apply controls where a request can change data, invoke services or affect business operations.</p></article><article><span>04</span><h3>Prove what happened</h3><p>Preserve the decision context, policy version, approvals and outcome across the execution path.</p></article></div></section>
 <section className="container text-panel"><div><Eyebrow>DEPLOYMENT PRINCIPLE</Eyebrow><h2>Enforcement is only real<br/><em>where the path is covered.</em></h2></div><p>Every model gateway, orchestration layer, tool connector, identity boundary and data path must be mapped and tested. A logo, protocol or architecture diagram is not evidence that a particular integration is supported.</p></section></>;
}

function ArtexCaseStudy() {
 return <section className="container artex-case-study"><div className="artex-heading"><div><Eyebrow>FIELD NOTE / AUTONOMOUS OFFENSIVE AI</Eyebrow><h2>ARTEX: when an AI workflow<br/><em>becomes an intrusion engine.</em></h2></div><span className="artex-date">RESEARCH REVIEW<br/>NOVEMBER–DECEMBER 2026</span></div>
 <p className="artex-lede">ARTEX began as an AI-powered penetration-testing framework for authorised security assessments. By late 2026, multiple security researchers and threat-intelligence teams had documented its use by criminal and state-linked actors. The significance is not a new class of exploit. It is the ability to coordinate familiar techniques, interpret results and continue through connected stages with far less human direction.</p>
 <div className="artex-findings"><article><span className="artex-metric">1,608</span><b>publicly reachable instances</b><p>Check Point Research identified 2,557 systems that hosted or had hosted ARTEX panels, including 1,608 live public instances at the time of its November analysis.</p></article><article><span className="artex-metric">4</span><b>internal hosts reached in a controlled test</b><p>AhnLab's isolated reproduction tests showed remote command execution reaching four internal hosts after an initial weakness. This was a lab test, not a claim that four customer systems were breached.</p></article><article><span className="artex-metric">5 min</span><b>from exposed secret to cloud data access</b><p>Microsoft documented one case where an AI agent moved from searching GitHub for client secrets to taking data from Azure Key Vault in five minutes.</p></article></div>
 <div className="artex-analysis-grid"><div><span className="artex-kicker">WHAT INVESTIGATORS REPORTED</span><h3>What makes the activity dangerous</h3><ul><li><b>Reconnaissance at machine speed.</b> Agents can map exposed applications and services, then adapt based on what they find.</li><li><b>Credential-led expansion.</b> Exposed secrets and application identities can turn one weakness into access to cloud resources and connected environments.</li><li><b>Multi-stage exploitation.</b> Reporting describes web-application exploitation, command execution, privilege expansion, internal movement and attempts at supply-chain compromise.</li><li><b>Low-touch operation.</b> In observed campaigns, operators often supplied an initial objective and largely left the agent fleet to continue its work.</li><li><b>Detection cannot depend on a product name.</b> Microsoft and AhnLab emphasise behaviour and correlated activity because indicators can vary, be changed or be absent.</li></ul></div>
 <aside><span className="artex-kicker">WHY THIS MATTERS TO ENTERPRISES</span><h3>The exposure is the connected estate.</h3><p>An agent does not need a novel exploit if it can find an exposed service, reuse a credential, reach an over-permissioned application identity or pivot through a trusted supplier connection. The blast radius is determined by authority, segmentation, secrets hygiene and how quickly access can be revoked.</p><p>For defenders, the practical question is not simply whether ARTEX is present. It is whether an autonomous workflow could turn one exposed weakness into access to data, identities, production systems or third parties before teams can respond.</p></aside></div>
 <div className="artex-cyber-response"><div><Eyebrow>THE CYBER CONTROL LENS</Eyebrow><h3>Design controls around the action—not the model brand.</h3></div><div className="artex-response-grid"><span><Fingerprint size={18}/><b>Identity</b><small>Know which agent, service or delegated principal is acting.</small></span><span><ShieldCheck size={18}/><b>Authority</b><small>Constrain permissions, credentials and resource reach.</small></span><span><Eye size={18}/><b>Inspection</b><small>Review consequential actions and execution paths.</small></span><span><FileCheck2 size={18}/><b>Evidence</b><small>Correlate identity, policy, access and downstream outcomes.</small></span></div></div>
 <div className="artex-sources"><span className="artex-kicker">INDEPENDENT REPORTING & RESEARCH</span><div><a href="https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/" target="_blank" rel="noreferrer">Microsoft Threat Intelligence — defender briefing <ArrowUpRight size={14}/></a><a href="https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/" target="_blank" rel="noreferrer">Check Point Research — campaign analysis <ArrowUpRight size={14}/></a><a href="https://asec.ahnlab.com/en/95845/" target="_blank" rel="noreferrer">AhnLab ASEC — controlled research and findings <ArrowUpRight size={14}/></a><a href="https://www.kroll.com/en/publications/cyber/artex-and-the-wider-ai-automation-threat" target="_blank" rel="noreferrer">Kroll — wider AI-automation threat <ArrowUpRight size={14}/></a><a href="https://cert.europa.eu/blog/from-penetration-testing-to-cyber-threat-beware-of-artex" target="_blank" rel="noreferrer">CERT-EU — threat advisory <ArrowUpRight size={14}/></a></div></div>
 <p className="artex-caveat">Figures and findings are attributed to the named research teams and reflect their respective observation windows and methodologies. Hosting counts are not counts of confirmed victims. AhnLab's internal-host result came from a controlled test environment. ARTEX is discussed here as a case study; CYBER does not link to or distribute the tool.</p></section>;
}
function SecurityPage() {
 return <><PageMeta title="Security" description="Enterprise AI security risks, real-world threat research and control principles for agentic systems."/><PageIntro eyebrow="SECURITY" title={<>AI security is about<br/><em>what systems can do.</em></>} text="As AI systems gain tools, credentials and delegated authority, the risk moves beyond model output. It reaches data, services, business workflows and trusted connections."/><ArtexCaseStudy/>
 <section className="container security-principles"><div className="section-topline"><Eyebrow>THE WIDER RISK LANDSCAPE</Eyebrow><span>FOUR RECURRING FAILURE MODES</span></div><div className="security-risk-grid"><article><span>01 / INPUT TRUST</span><h3>Instruction confusion</h3><p>Untrusted documents, emails, web pages or tool outputs can influence what an agent believes it should do. Retrieved content must not become authority.</p><small>CONTROL FOCUS · SOURCE TRUST / ACTION REVIEW</small></article><article><span>02 / AUTHORITY</span><h3>Excessive permissions</h3><p>Long-lived credentials, broad scopes and shared service identities can turn a narrow task into access to sensitive systems and connected resources.</p><small>CONTROL FOCUS · LEAST PRIVILEGE / EXPIRY</small></article><article><span>03 / EXECUTION</span><h3>Unbounded tool use</h3><p>Agents can chain tools and external services. A safe-looking request can become a consequential write, export, administrative change or downstream action.</p><small>CONTROL FOCUS · RUNTIME POLICY / APPROVAL</small></article><article><span>04 / ASSURANCE</span><h3>Missing evidence</h3><p>Without correlated identity, context, policy and outcome records, teams cannot reliably explain what happened or contain the full path.</p><small>CONTROL FOCUS · INSPECTION / TRACEABILITY</small></article></div></section>
 <IncidentSection/><section className="closing-band"><div className="container closing-band-inner"><div><Eyebrow>BUILD A DEFENSIBLE CONTROL MODEL</Eyebrow><h2>Know what can act.<br/><em>Know what is allowed.</em></h2></div><div><p>Start with the actual identities, permissions, tools and resources in your AI environment.</p><ButtonLink to="/contact" variant="light">Discuss your environment</ButtonLink></div></div></section></>;
}

function CompanyPage() {
  return <><PageMeta title="Company" description="CYBER's approach to enterprise AI security and accountable autonomy."/>
    <PageIntro eyebrow="COMPANY" title={<>Autonomy needs<br/><em>accountability.</em></>} text="CYBER is built around a simple premise: enterprise AI should be able to move work forward without removing the organisation's ability to govern, inspect and explain what happens."/>
    <section className="container company-principles"><div className="section-topline"><Eyebrow>OUR PRINCIPLES</Eyebrow><span>DESIGNED FOR ENTERPRISE REALITY</span></div><div className="principle-grid">
      <article><span>01</span><h3>Model-agnostic</h3><p>Security boundaries should follow identity, authority and action—not depend on a single model vendor.</p></article>
      <article><span>02</span><h3>Explicit authority</h3><p>Every agent should have a defined scope, a responsible owner and clear limits on what it can do.</p></article>
      <article><span>03</span><h3>Evidence-led</h3><p>Security claims should be demonstrated through observable behaviour, tested coverage and traceable records.</p></article>
      <article><span>04</span><h3>Practical by design</h3><p>Controls should fit the systems organisations already run and evolve with the way AI is deployed.</p></article>
    </div></section>
    <section className="container company-statement"><div><Eyebrow>THE PRINCIPLE</Eyebrow><h2>Move with ambition.<br/><em>Keep authority.</em></h2></div><p>We believe the next generation of enterprise systems will be increasingly agentic. The organisations that adopt them responsibly will be the ones that make identity, policy, inspection and evidence part of the architecture from the beginning.</p></section>
    <section className="closing-band"><div className="container closing-band-inner"><div><Eyebrow>START WITH THE ENVIRONMENT YOU HAVE</Eyebrow><h2>Let's define the<br/><em>right control boundary.</em></h2></div><div><p>Discuss your AI estate, operating model and the risks you need to govern.</p><ButtonLink to="/contact" variant="light">Contact CYBER</ButtonLink></div></div></section>
  </>;
}

function ContactPage() {
  const [status,setStatus]=useState("idle");
  const [error,setError]=useState("");
  const navigate=useNavigate();
  async function submit(event){
    event.preventDefault();setStatus("sending");setError("");
    const form=new FormData(event.currentTarget);
    form.set("form-name","enterprise-inquiry");
    const body=new URLSearchParams();
    for(const [key,value] of form.entries()) body.append(key,String(value));
    try{
      const response=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:body.toString()});
      if(!response.ok) throw new Error("The form could not be submitted. Please try again.");
      navigate("/thanks");
    }catch(e){setStatus("error");setError(e.message||"Something went wrong. Please try again.");}
  }
  return <><PageMeta title="Contact" description="Request a private CYBER enterprise AI security briefing."/>
    <PageIntro eyebrow="PRIVATE BRIEFING" title={<>Start with your<br/><em>AI environment.</em></>} text="CYBER engagements are scoped around the systems, models, agents, data and control requirements of each organisation. Share a little context and the team can arrange a focused discussion."/>
    <section className="container contact-layout"><div className="contact-context"><div className="contact-context-icon"><ShieldCheck size={23}/></div><h2>A serious conversation<br/>about real control.</h2><p>Use this form to outline your environment and what you need to govern. Please do not include credentials, personal data or confidential system details.</p><div className="contact-points"><span><CheckCircle2 size={16}/> Enterprise-first discovery</span><span><CheckCircle2 size={16}/> Model and provider agnostic</span><span><CheckCircle2 size={16}/> Deployment-specific scoping</span></div></div>
      <form className="contact-form" name="enterprise-inquiry" onSubmit={submit}>
        <input type="hidden" name="form-name" value="enterprise-inquiry"/><p className="honeypot"><label>Do not fill this out<input name="bot-field"/></label></p>
        <div className="form-grid"><label>Full name<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Work email<input type="email" name="email" required autoComplete="email" placeholder="you@company.com"/></label><label>Organisation<input name="organization" required autoComplete="organization" placeholder="Company name"/></label><label>Role <span>(optional)</span><input name="role" autoComplete="organization-title" placeholder="Your role"/></label></div>
        <label>What are you looking to secure?<textarea name="message" rows="5" placeholder="Tell us about your AI environment, priorities or questions." required/></label>
        <label className="consent"><input type="checkbox" required/><span>I agree to be contacted about this enquiry. Please do not submit sensitive or confidential information.</span></label>
        {status==="error"&&<p className="form-error" role="alert">{error}</p>}
        <button className="button button-dark form-submit" type="submit" disabled={status==="sending"}>{status==="sending"?"Sending…":"Request a private briefing"}<ArrowUpRight size={16}/></button>
        <p className="form-privacy">Your information will be used to respond to this enquiry. Do not include confidential, personal or sensitive information.</p>
      </form>
    </section>
  </>;
}

function ThanksPage() {
  return <><PageMeta title="Thank you" description="Your CYBER enquiry has been received."/><section className="container thanks-page"><span className="thanks-icon"><CheckCircle2 size={30}/></span><Eyebrow>ENQUIRY RECEIVED</Eyebrow><h1>Thank you.<br/><em>We'll be in touch.</em></h1><p>Your message has been submitted. You can return to the CYBER overview or explore the platform.</p><div className="hero-actions"><ButtonLink to="/">Return home</ButtonLink><Link className="text-link" to="/platform">Explore the platform <ArrowRight size={16}/></Link></div></section></>;
}

function NotFoundPage() {
  return <><PageMeta title="Page not found" description="The requested page could not be found."/><section className="container thanks-page"><Eyebrow>404 · NOT FOUND</Eyebrow><h1>This page<br/><em>doesn't exist.</em></h1><p>The page may have moved or the address may be incorrect.</p><ButtonLink to="/">Return home</ButtonLink></section></>;
}

function Shell() {
  const location=useLocation();
  useEffect(()=>{window.scrollTo({top:0,behavior:"auto"});},[location.pathname]);
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content" tabIndex="-1"><div className="route-stage" key={location.pathname}><Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/platform" element={<PlatformPage/>}/>
    <Route path="/architecture" element={<ArchitecturePage/>}/>
    <Route path="/security" element={<SecurityPage/>}/>
    <Route path="/company" element={<CompanyPage/>}/>
    <Route path="/contact" element={<ContactPage/>}/>
    <Route path="/thanks" element={<ThanksPage/>}/>
    <Route path="*" element={<NotFoundPage/>}/>
  </Routes></div></main><Footer/></>;
}

export default function App() {
  return <BrowserRouter><Shell/></BrowserRouter>;
}