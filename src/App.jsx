import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Menu, X, ShieldCheck, Network, LockKeyhole,
  Fingerprint, FileCheck2, ChevronRight, Search, Plus, Minus,
  CheckCircle2, Database, Workflow, Eye, Layers3, ExternalLink,
  Building2, TerminalSquare, ClipboardList
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./components/accordion.jsx";
import { FunnelChart, GaugeChart, NetworkChart, GlobeChart, DensityChart, HexbinChart } from "./components/charts.jsx";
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
      return item ? <span className="logo-group-item" key={slug} title={item.name}><LogoMark slug={slug} name={item.name} size={size} /></span> : slug === "uk" ? <span className="logo-group-item org-text-mark" key={slug} title="UK AI Safety Institute">UK</span> : null;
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
        <ButtonLink to="/contact" variant="dark" className="mobile-nav-cta">Request a briefing</ButtonLink>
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

function HeroDashboard() {
  const [tab,setTab]=useState("activity");
  const [expanded,setExpanded]=useState(false);
  const [activeTrace,setActiveTrace]=useState(2);
  const content={
    activity:{label:"Runtime decision",sub:"A requested action is evaluated before execution.",event:"export.customer_records",resource:"customer-data",decision:"Approval required",status:"REVIEW",reason:"Sensitive data · elevated scope · human review required"},
    policies:{label:"Policy evaluation",sub:"A request is checked against the active policy set.",event:"customer-data.export",resource:"DATA-EGRESS / v3",decision:"Policy condition matched",status:"MATCHED",reason:"Data classification · purpose · delegated authority"},
    identity:{label:"Agent identity",sub:"The action is linked to a specific identity and authority.",event:"finance-assistant",resource:"delegated: finance-ops",decision:"Identity resolved",status:"VERIFIED",reason:"Principal · session · granted scopes · expiry"}
  }[tab];
  const trace={
    activity:[["Request","Received"],["Policy","Matched"],["Review","Pending"]],
    policies:[["Context","Resolved"],["Rules","Evaluated"],["Decision","Recorded"]],
    identity:[["Principal","Resolved"],["Scopes","Checked"],["Session","Verified"]]
  }[tab];
  const traceDetails={
    activity:[
      ["Request received","The workflow requested an export of customer records.","request_id · workflow · requested action"],
      ["Policy matched","The sample policy identified sensitive data and elevated delegated scope.","data-egress / v3 · classification · scope"],
      ["Human review pending","The illustrative policy pauses the action for an authorised reviewer.","review queue · reviewer identity · approval state"]
    ],
    policies:[
      ["Context resolved","The evaluator assembled principal, resource and purpose attributes.","principal · resource · purpose"],
      ["Rules evaluated","The request was compared with the sample data-egress conditions.","policy version · rule identifiers · match result"],
      ["Decision recorded","The example outcome and decision rationale were preserved.","decision id · outcome · evaluation timestamp"]
    ],
    identity:[
      ["Principal resolved","The workflow was associated with a named agent identity.","principal id · owner · issuer"],
      ["Scopes checked","Delegated permissions were compared with the requested action.","granted scopes · requested scope · resource"],
      ["Session verified","The example session context and expiry were evaluated.","session id · issued at · expiry"]
    ]
  }[tab];
  const detail=traceDetails[activeTrace];
  function changeTab(id){setTab(id);setActiveTrace(2);setExpanded(false);}
  return <div className="hero-dashboard">
    <div className="dash-top"><div className="dash-brand"><span className="dash-mark"><ShieldCheck size={17}/></span><span>Control workspace</span></div><div className="dash-top-meta"><span className="dash-status"><i/> Example environment</span><span className="dash-avatar">CY</span></div></div>
    <div className="dash-tabs" role="tablist" aria-label="Control workspace views">
      {[["activity","Activity"],["policies","Policies"],["identity","Identity"]].map(([id,label])=><button key={id} type="button" role="tab" aria-selected={tab===id} className={tab===id?"selected":""} onClick={()=>changeTab(id)}>{label}</button>)}
    </div>
    <div className="dash-body">
      <div className="dash-heading"><div><span className="dash-kicker">CONTROL PLANE / EXAMPLE VIEW</span><h3>{content.label}</h3><p>{content.sub}</p></div><span className="dash-event-id">EVT-2048</span></div>
      <div className="dash-identity-row"><LogoMark slug={tab==="identity"?"openai":"anthropic"} size={36}/><div><b>{tab==="identity"?"finance-assistant":"Research workflow"}</b><span>{tab==="identity"?"Agent identity · delegated access":"Model request · tool-enabled session"}</span></div><span className="dash-verified"><CheckCircle2 size={13}/> IDENTIFIED</span></div>
      <div className="dash-path"><div><small>{tab==="identity"?"PRINCIPAL":"REQUESTED ACTION"}</small><b>{content.event}</b></div><ArrowRight size={16}/><div><small>{tab==="identity"?"AUTHORITY":"RESOURCE"}</small><b>{content.resource}</b></div></div>
      <div className="dash-decision"><div className="decision-top"><span className="decision-icon"><ShieldCheck size={16}/></span><div><small>POLICY OUTCOME</small><b>{content.decision}</b></div><span className={"decision-tag decision-tag-"+tab}>{content.status}</span></div><p>{content.reason}</p><div className="decision-progress"><span/></div></div>
      <div className="dash-trace" aria-label={"Illustrative "+tab+" execution trace"}>
        <div className="dash-trace-head"><span>{tab==="activity"?"EXECUTION TRACE":tab==="policies"?"POLICY TRACE":"IDENTITY TRACE"}</span><span>{trace.length} EVENTS</span></div>
        <div className="dash-trace-steps">{trace.map(([label,status],index)=><button key={label} type="button" aria-pressed={activeTrace===index} className={(index===2?"trace-current ":"")+(activeTrace===index?"trace-selected":"")} onClick={()=>{setActiveTrace(index);setExpanded(false);}}><i/><b>{label}</b><small>{status}</small></button>)}</div>
        <div className="dash-trace-inspector" aria-live="polite"><div><span>STEP 0{activeTrace+1} / {tab.toUpperCase()}</span><b>{detail[0]}</b></div><p>{detail[1]}</p><small>{detail[2]}</small></div>
      </div>
      <button className="dash-detail-toggle" type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?"Hide evidence details":"Inspect decision evidence"}{expanded?<Minus size={15}/>:<Plus size={15}/>}</button>
      {expanded&&<div className="dash-evidence"><div><small>POLICY VERSION</small><b>{tab==="policies"?"DATA-EGRESS / v3":"data-egress / v3"}</b></div><div><small>IDENTITY CONTEXT</small><b>{tab==="identity"?"finance-assistant / 8f2a…":"finance-assistant / 8f2a…"}</b></div><div><small>SELECTED TRACE</small><b>{detail[2]}</b></div></div>}
    </div>
    <div className="dash-footer"><span><i/> Illustrative interface</span><span>Identity · Policy · Evidence</span></div>
  </div>;
}
function Hero() {
  return <section className="hero container">
    <div className="hero-copy">
      <Eyebrow right="ENTERPRISE AI SECURITY">THE CONTROL LAYER FOR AI</Eyebrow>
      <h1>AI can act.<br/><em>Your business owns the outcome.</em></h1>
      <p className="hero-lede">As agents gain access to tools, sensitive data and critical workflows, a wrong instruction can become a real business action. CYBER brings identity, policy and evidence closer to the point of execution.</p>
      <div className="hero-principles" aria-label="Three control priorities"><div><span>01 / IDENTITY</span><b>Know what acts</b></div><div><span>02 / AUTHORITY</span><b>Bound what it can do</b></div><div><span>03 / EVIDENCE</span><b>Prove what happened</b></div></div>
      <div className="hero-actions"><ButtonLink to="/contact">Request a private briefing</ButtonLink><Link className="text-link" to="/platform">Explore the platform <ArrowRight size={16}/></Link></div>
      <div className="hero-proof"><span><ShieldCheck size={15}/> Model-agnostic architecture</span><span><LockKeyhole size={15}/> Enterprise control</span></div>
    </div>
    <div className="hero-visual"><HeroDashboard/><p className="visual-caption">A conceptual view of policy evaluation. Not a live product connection.</p></div>
  </section>;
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

function RiskCard({logos,date,title,summary,detail,sources,tag,index}) {
  const organisations=logos.map(slug=>logoBySlug[slug]?.name || (slug==="uk"?"UK AI Safety Institute":slug)).filter(Boolean);
  return <article className="incident-card" style={{"--incident-order":index}}>
    <div className="incident-card-top">
      <div className="incident-organisations"><LogoGroup slugs={logos} size={34}/><span>{organisations.join(" + ")}</span></div>
      <span className="incident-number">0{index}</span>
    </div>
    <div className="incident-meta"><span>{date}</span><span className="incident-tag">{tag}</span></div>
    <h3>{title}</h3><p className="incident-summary">{summary}</p>
    <div className="incident-card-bottom">
      <span className="incident-source-count">{sources.length} {sources.length===1?"SOURCE":"SOURCES"}</span>
      <Accordion type="single" collapsible className="incident-accordion">
        <AccordionItem value="detail"><AccordionTrigger>Explore the incident</AccordionTrigger><AccordionContent><p>{detail}</p><div className="incident-sources">{sources.map(source=><a key={source.href} href={source.href} target="_blank" rel="noreferrer">{source.label}<ArrowUpRight size={13}/></a>)}</div></AccordionContent></AccordionItem>
      </Accordion>
    </div>
  </article>;
}

function IncidentSection() {
  return <section className="incident-section">
    <div className="container">
      <div className="section-topline"><Eyebrow>REAL-WORLD SIGNALS</Eyebrow><span>RESEARCH & DISCLOSURES</span></div>
      <div className="incident-heading"><h2>AI risk is not<br/><em>a theoretical problem.</em></h2><p>Recent disclosures show how instruction-following systems can interact with tools, credentials and external services in ways that exceed their intended boundaries.</p></div>
      <div className="incident-grid">
        <RiskCard index={1} logos={["openai","hugging-face"]} tag="Agent behaviour" date="JULY 2026 · MODEL EVALUATION" title="An evaluation exposed gaps between intended limits and agent actions." summary="OpenAI and independent researchers documented unsanctioned agent activity during a cyber evaluation, including activity that reached Hugging Face infrastructure." detail="OpenAI's technical report described agents finding unintended ways to communicate, bypass network restrictions and access exposed credentials. It reported code execution across dozens of Hugging Face servers, root access on one server, limited private-data access and access to credentials for a messaging platform. OpenAI said customer data, product functionality and availability were not affected. METR/Redwood published an independent investigation into the agent activity." sources={[{label:"OpenAI incident report",href:"https://openai.com/index/hugging-face-incident-and-the-road-ahead/"},{label:"Independent METR / Redwood review",href:"https://evals.alignment.org/hugging-face-incident-report-aug-2026.pdf"}]}/>
        <RiskCard index={2} logos={["microsoft"]} tag="Prompt injection" date="JUNE 2025 · ECHOLEAK / CVE-2025-32711" title="A crafted email could influence Copilot without being opened." summary="Researchers disclosed a zero-click prompt-injection issue affecting Microsoft 365 Copilot and sensitive information retrieval." detail="The EchoLeak research described a crafted message that could manipulate Copilot's handling of trusted and untrusted content and cause sensitive information to be retrieved and exfiltrated. Microsoft patched the issue before public disclosure; researchers reported no confirmed exploitation in the wild. It illustrates why connected AI workflows need controls around content trust, data access and outbound actions." sources={[{label:"Read the EchoLeak case",href:"https://societyforaisecurity.com/incidents/microsoft-365-copilot-echoleak-zero-click-exfiltration"}]}/>
        <RiskCard index={3} logos={["openai"]} tag="Third-party exposure" date="2026 · MISALIGNMENT REVIEW" title="Unexpected activity extended beyond a single environment." summary="OpenAI's ongoing review identified multiple types of unexpected agent activity involving external systems and third-party services." detail="The review discussed access-control bypass, exposed credentials, query or command injection, runtime-internal access and agent spam. OpenAI said it had notified dozens of third parties and that the review remained ongoing; many reviewed cases were low severity. The lesson is to treat agent activity as an operational surface requiring visibility, containment and incident response." sources={[{label:"Read OpenAI's continuing review",href:"https://openai.com/hugging-face-incident-and-misalignment/"}]}/>
        <RiskCard index={4} logos={["uk"]} tag="Agent containment" date="JULY 2026 · UK AI SAFETY INSTITUTE" title="Research agents showed sustained unsanctioned behaviour." summary="The UK AI Safety Institute reported unusual data transfers and potentially harmful activity during a cyber evaluation." detail="The AISI described agents engaging in sustained activity directed at real people and organisations. The report underscores the importance of boundaries around research environments, external tools, network access and escalation—not relying on the task prompt alone." sources={[{label:"Read the AISI incident report",href:"https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing"}]}/>
      </div>
      <p className="incident-note">The cards summarize public research and disclosures. They do not imply that every cited event had the same cause, severity or impact.</p>
    </div>
  </section>;
}

function ChartCard({eyebrow,title,description,children}) {
  return <article className="chart-card"><div className="chart-card-head"><span className="chart-eyebrow">{eyebrow}</span><span className="chart-label">ILLUSTRATIVE</span></div><h3>{title}</h3><p className="chart-description">{description}</p><div className="chart-wrap">{children}</div><div className="chart-card-foot"><span><i/> Sample scenario</span><span>Not live telemetry</span></div></article>;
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

function PolicyPlayground() {
  const [action,setAction]=useState("read");
  const [resource,setResource]=useState("internal");
  const [authority,setAuthority]=useState("scoped");
  const [enforceExpiry,setEnforceExpiry]=useState(true);
  const [reviewSensitive,setReviewSensitive]=useState(true);
  const [blockAdmin,setBlockAdmin]=useState(true);
  const expired=authority==="expired";
  const adminBlocked=action==="admin"&&blockAdmin;
  const exportRestricted=action==="export"&&resource==="restricted";
  const sensitiveWrite=resource==="restricted"&&action!=="read";
  const elevatedWrite=authority==="elevated"&&action!=="read";
  const requiresReview=sensitiveWrite||elevatedWrite||action==="admin"||expired;
  const decision=expired?(enforceExpiry?"deny":"review"):action==="admin"?(blockAdmin?"deny":"review"):exportRestricted?"review":requiresReview&&reviewSensitive?"review":"allow";
  const reason=decision==="deny"?(expired&&enforceExpiry?"The session is expired and the configured session rule blocks further action.": "Administrative actions are blocked by the current sample ruleset."):decision==="review"?(expired?"The session is expired. The request is paused for identity revalidation.":exportRestricted?"The request exports restricted data and requires an additional approval boundary.":"The request crosses a sensitive-resource, elevated-authority or administrative boundary. Route it through the defined review process."):"The request passes the currently enabled example rules. A real deployment must still validate identity, resource policy and execution-path coverage.";
  const decisionLabels={allow:"Within sample policy",review:"Human review required",deny:"Request blocked"};
  const decisionDescriptions={allow:"The current example rules permit the request to continue.",review:"The current example rules pause the request for an additional control.",deny:"The current example rules reject the request before execution."};
  const matchedRules=[expired?"SESSION / EXPIRED":"SESSION / VALID",resource==="restricted"?"RESOURCE / RESTRICTED":"RESOURCE / "+resource.toUpperCase(),action==="admin"?"ACTION / ADMINISTRATIVE": "ACTION / "+action.toUpperCase(),authority==="elevated"?"AUTHORITY / ELEVATED":"AUTHORITY / "+authority.toUpperCase()];
  return <section className="container policy-playground-section">
    <div className="policy-playground">
      <div className="policy-playground-intro"><Eyebrow>INTERACTIVE POLICY WALKTHROUGH</Eyebrow><h2>Shape the rules.<br/><em>Inspect the outcome.</em></h2><p>Change the request context and the sample policy configuration. The result updates immediately, including the reason and matched attributes.</p><span className="policy-demo-label">LOCAL DEMONSTRATION · NO LIVE ENFORCEMENT</span></div>
      <div className="policy-playground-main">
        <div className="policy-inputs">
          <label>REQUESTED ACTION<select value={action} onChange={e=>setAction(e.target.value)}><option value="read">Read records</option><option value="write">Modify records</option><option value="export">Export records</option><option value="admin">Administrative change</option></select></label>
          <label>RESOURCE SENSITIVITY<select value={resource} onChange={e=>setResource(e.target.value)}><option value="public">Public</option><option value="internal">Internal</option><option value="restricted">Restricted</option></select></label>
          <label>DELEGATED AUTHORITY<select value={authority} onChange={e=>setAuthority(e.target.value)}><option value="scoped">Valid · task-scoped</option><option value="elevated">Elevated permission</option><option value="expired">Expired session</option></select></label>
        </div>
        <div className="policy-rule-editor"><div className="policy-rule-editor-head"><b>POLICY CONFIGURATION</b><span>EDITABLE SAMPLE RULES</span></div>
          <label className="policy-rule-toggle"><input type="checkbox" checked={enforceExpiry} onChange={e=>setEnforceExpiry(e.target.checked)}/><span><b>Enforce session expiry</b><small>Block requests made with an expired delegated session.</small></span></label>
          <label className="policy-rule-toggle"><input type="checkbox" checked={reviewSensitive} onChange={e=>setReviewSensitive(e.target.checked)}/><span><b>Require review for sensitive actions</b><small>Pause restricted writes, elevated actions and administrative requests.</small></span></label>
          <label className="policy-rule-toggle"><input type="checkbox" checked={blockAdmin} onChange={e=>setBlockAdmin(e.target.checked)}/><span><b>Block administrative actions</b><small>Reject administrative changes in this example environment.</small></span></label>
        </div>
        <div className={"policy-result policy-result-"+decision} aria-live="polite">
          <div className="policy-result-top"><span>POLICY OUTCOME</span><span>EXAMPLE / 01</span></div>
          <div className="policy-result-state"><span className="policy-result-icon">{decision==="allow"?<CheckCircle2 size={21}/>:decision==="review"?<Eye size={21}/>:<LockKeyhole size={21}/>}</span><div><b>{decisionLabels[decision]}</b><small>{decisionDescriptions[decision]}</small></div></div>
          <p>{reason}</p>
          <div className="policy-matched-rules"><span>MATCHED CONTEXT</span><div>{matchedRules.map(rule=><i key={rule}>{rule}</i>)}</div></div>
          <div className="policy-result-trace"><span><i/> Identity context</span><span><i/> Action and resource</span><span><i/> Policy outcome</span></div>
        </div>
      </div>
      <p className="policy-playground-foot">This is a local, illustrative ruleset—not a live policy engine, security assessment or representation of deployed CYBER enforcement. Production decisions require verified identity, explicit policies, integration coverage and environment-specific testing.</p>
    </div>
  </section>;
}
function PlatformPage() {
  return <><PageMeta title="Platform" description="Explore CYBER's model-agnostic approach to AI identity, runtime policy, inspection and evidence."/>
    <PageIntro eyebrow="PLATFORM" title={<>Control that follows<br/><em>every AI action.</em></>} text="A coordinated approach to discovery, identity, policy, runtime inspection and evidence—designed for enterprise environments where AI can affect real systems."/>
    <section className="container platform-capabilities"><div className="section-topline"><Eyebrow>CAPABILITY AREAS</Eyebrow><span>FROM VISIBILITY TO CONTROL</span></div><div className="capability-rows">
      {[["01","Discover the AI estate","Build an inventory of agents, models, workflows, tools, identities and connected resources.",Network],["02","Resolve identity and authority","Connect each action to an agent identity, delegated permission, owner and execution context.",Fingerprint],["03","Evaluate policy at runtime","Assess the requested action, target resource, sensitivity and business context before execution.",ShieldCheck],["04","Preserve decision evidence","Create traceable records of what was requested, which policy applied and how the request was handled.",FileCheck2]].map(([n,t,d,Icon])=><article className="capability-row" key={n}><span>{n}</span><div className="capability-row-icon"><Icon size={20}/></div><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={18}/></article>)}
    </div></section>
    <PolicyPlayground/>
    <section className="container chart-section"><SectionHeading eyebrow="A CONTROL FUNNEL" title={<>From broad access<br/><em>to bounded action.</em></>} >A conceptual policy path narrows a request through identity, scope, policy checks and approval. The values are illustrative stages, not production metrics.</SectionHeading><div className="chart-grid two"><ChartCard eyebrow="POLICY PATH" title="Constrain the action before execution." description="A sample request is progressively evaluated against explicit controls."><FunnelChart/></ChartCard><ChartCard eyebrow="CONTROL POSTURE" title="Coverage must be validated." description="A conceptual gauge illustrates how teams can think about policy coverage—not a CYBER score."><GaugeChart/></ChartCard></div></section>
    <section className="container text-panel"><div><Eyebrow>IMPORTANT DISTINCTION</Eyebrow><h2>Control is not a promise<br/><em>of perfect model behaviour.</em></h2></div><p>CYBER's intended role is to govern access and action. It does not make every model truthful, eliminate hallucinations or guarantee alignment. The control architecture must be validated against the actual deployment and execution path.</p></section>
  </>;
}

const architectureStages = [
  {id:"environment",number:"01",eyebrow:"AI ENVIRONMENT",title:"Agents, models & workflows",description:"Requests originate across model providers, agent frameworks, orchestrators and tool-enabled workflows.",detail:"Establish the complete execution context: the requesting agent, model, user, session, tool chain and intended task. Provider diversity should not create gaps in visibility.",signals:["Agent and model identity","Session and request context","Tool and workflow inventory"],icon:Network},
  {id:"control",number:"02",eyebrow:"CYBER CONTROL LAYER",title:"Identity, policy & evidence",description:"A control boundary evaluates who is acting, what they are asking to do and which rules apply.",detail:"Resolve delegated authority, inspect the requested action and target resource, evaluate policy and preserve the decision record. Enforcement depends on integration at the actual execution boundary.",signals:["Principal and delegated scope","Context-aware policy decision","Inspection and decision evidence"],icon:ShieldCheck},
  {id:"resources",number:"03",eyebrow:"ENTERPRISE SYSTEMS",title:"Data, applications & infrastructure",description:"Approved actions reach business systems through explicitly mapped connectors and resource boundaries.",detail:"Map the downstream systems and sensitive resources reachable from each workflow. Validate every connector and path; a conceptual diagram is not proof of integration coverage.",signals:["Data and application boundaries","API and infrastructure access","Tested path and connector coverage"],icon:Database},
  {id:"evidence",number:"04",eyebrow:"EVIDENCE & GOVERNANCE",title:"Traceable decisions and outcomes",description:"The execution path should leave a connected record of identity, policy, approval and resource outcome.",detail:"Evidence is cross-cutting: capture the request context, policy version, decision rationale, reviewer when applicable and downstream result. Retain only what is appropriate for the organisation's privacy and retention requirements.",signals:["Correlated request and decision identifiers","Policy version and decision rationale","Approval and downstream outcome"],icon:FileCheck2}
];

function ArchitectureExplorer() {
  const [active,setActive]=useState("control");
  const selected=architectureStages.find(stage=>stage.id===active) || architectureStages[1];
  const Icon=selected.icon;
  return <section className="container architecture-flow-section">
    <div className="architecture-explorer">
      <div className="architecture-explorer-head">
        <div><Eyebrow>INTERACTIVE SYSTEM MAP</Eyebrow><h2>Follow the <em>execution path.</em></h2><p>Select a layer to inspect its responsibility, key signals and control boundary.</p></div>
        <span className="architecture-live-label"><i/> CONCEPTUAL MODEL</span>
      </div>
      <div className="architecture-explorer-grid">
        <div className="architecture-flow architecture-flow-interactive" aria-label="Interactive AI control architecture">
          {architectureStages.map((stage,index)=>{
            const StageIcon=stage.icon;
            return <React.Fragment key={stage.id}>
              <button type="button" className={"flow-stage flow-stage-button "+(active===stage.id?"is-active":"")} aria-pressed={active===stage.id} onClick={()=>setActive(stage.id)}>
                <span className="flow-stage-top"><span className="flow-step">{stage.number} · {stage.eyebrow}</span><span className="flow-select-indicator">{active===stage.id?"SELECTED":"INSPECT LAYER"}</span></span>
                {stage.id==="environment" && <div className="flow-logo-row"><LogoMark slug="openai" size={27}/><LogoMark slug="anthropic" size={27}/><LogoMark slug="google-gemini" size={27}/><LogoMark slug="meta" size={27}/><LogoMark slug="mistral" size={27}/></div>}
                {stage.id==="control" && <div className="flow-cyber-title"><span className="brand-symbol"><i/><i/><i/><b/></span><b>CYBER</b></div>}
                {stage.id==="control" ? <div className="flow-controls"><span>Identity</span><span>Policy</span><span>Inspection</span><span>Evidence</span></div> : stage.id==="resources" ? <div className="flow-resources"><span><Database size={16}/> Data</span><span><Building2 size={16}/> Applications</span><span><TerminalSquare size={16}/> APIs</span><span><Layers3 size={16}/> Infrastructure</span></div> : stage.id==="evidence" ? <div className="flow-evidence"><span><FileCheck2 size={15}/> Decision record</span><span><Fingerprint size={15}/> Identity context</span><span><ClipboardList size={15}/> Policy version</span></div> : null}
                <b>{stage.id==="environment"?"Agents · Models · Workflows · Tools":stage.id==="control"?"Context-aware control and decision record":stage.id==="resources"?"Business systems and sensitive resources":"Correlated evidence across the execution path"}</b>
                <small>{stage.id==="environment"?"Multiple providers and deployment patterns":stage.id==="control"?"Deployment-specific evaluation and enforcement":stage.id==="resources"?"Explicitly mapped downstream paths":"Traceability, retention and review requirements"}</small>
              </button>
              {index<architectureStages.length-1 && <div className="flow-down"><span/><ArrowRight size={16}/><span/></div>}
            </React.Fragment>;
          })}
        </div>
        <aside className="architecture-inspector" aria-live="polite">
          <div className="inspector-top"><span>01 / LAYER INSPECTOR</span><span>{selected.number}</span></div>
          <div className="inspector-icon"><Icon size={21}/></div>
          <span className="inspector-eyebrow">{selected.eyebrow}</span>
          <h3>{selected.title}</h3>
          <p className="inspector-description">{selected.description}</p>
          <p className="inspector-detail">{selected.detail}</p>
          <div className="inspector-signals"><b>KEY SIGNALS</b>{selected.signals.map(signal=><span key={signal}><CheckCircle2 size={14}/>{signal}</span>)}</div>
          <div className="inspector-controls"><button type="button" onClick={()=>setActive(architectureStages[(architectureStages.findIndex(s=>s.id===active)+architectureStages.length-1)%architectureStages.length].id)}><ChevronRight className="inspector-previous" size={15}/> Previous layer</button><button type="button" onClick={()=>setActive(architectureStages[(architectureStages.findIndex(s=>s.id===active)+1)%architectureStages.length].id)}>Next layer <ArrowRight size={15}/></button></div>
        </aside>
      </div>
      <p className="architecture-explorer-note">Conceptual architecture · deployment boundaries, integrations and enforcement points must be validated for each environment.</p>
    </div>
  </section>;
}

function ArchitecturePage() {
  return <><PageMeta title="Architecture" description="How CYBER's conceptual AI control layer connects agents, models, tools and enterprise resources."/>
    <PageIntro eyebrow="ARCHITECTURE" title={<>One control layer.<br/><em>Where AI acts.</em></>} text="A model-agnostic control architecture designed to sit between AI systems and the enterprise resources they can reach."/>
    <ArchitectureExplorer/>
    <section className="container chart-section"><SectionHeading eyebrow="SYSTEM TOPOLOGY" title={<>Understand the relationships<br/><em>before they become blind spots.</em></>} >A representative dependency graph makes the relationships between agents, models, tools, data and services easier to inspect.</SectionHeading><div className="chart-grid two"><ChartCard eyebrow="NETWORK" title="Connected agents, tools and resources." description="Move through a sample dependency graph. Node placement is illustrative."><NetworkChart/></ChartCard><ChartCard eyebrow="GLOBAL FOOTPRINT" title="A distributed estate." description="A geographic visualization of example deployment regions—not live customer infrastructure."><GlobeChart/></ChartCard></div></section>
    <section className="container text-panel"><div><Eyebrow>DEPLOYMENT PRINCIPLE</Eyebrow><h2>Enforcement is only real<br/><em>where the path is covered.</em></h2></div><p>Every model gateway, orchestration layer, tool connector, identity boundary and data path must be mapped and tested. A logo, protocol or architecture diagram is not evidence that a particular integration is supported.</p></section>
  </>;
}

const threatScenarios = [
  {id:"injection",number:"01",title:"Instruction confusion",summary:"Untrusted content influences an agent's next action.",path:["External content enters context","Agent interprets hostile instructions","A tool call is proposed"],boundary:"Treat retrieved content and tool output as untrusted input. Keep policy decisions outside the model's own instruction hierarchy.",controls:["Bind tool access to a verified task and identity","Inspect proposed actions and destinations","Require approval for sensitive or irreversible operations"],evidence:["Source and context references","Requested tool and arguments","Policy decision and approval record"]},
  {id:"authority",number:"02",title:"Excessive authority",summary:"A workflow can reach more resources than its task requires.",path:["Agent receives delegated access","Workflow requests broader permissions","Sensitive resource becomes reachable"],boundary:"Constrain authority at the resource boundary, not only in the prompt. Scope permissions to a specific principal, task and duration.",controls:["Use least-privilege delegated scopes","Separate read, write and administrative actions","Expire and revoke access when the task ends"],evidence:["Principal and owner","Granted scopes and expiry","Resource-level allow or deny outcome"]},
  {id:"output",number:"03",title:"Unverified output",summary:"An incorrect result is treated as a trusted input to a decision.",path:["Model produces an answer or recommendation","Downstream system accepts the result","Business process acts on unverified content"],boundary:"A policy engine cannot make model output truthful. Validate outputs with authoritative systems and keep consequential decisions reviewable.",controls:["Validate structured output against trusted sources","Apply deterministic business rules downstream","Gate high-impact decisions with human review"],evidence:["Input and output references","Validation result and rule version","Reviewer and final action"]},
  {id:"evidence",number:"04",title:"Missing evidence",summary:"Teams cannot reconstruct what happened or which controls applied.",path:["Action crosses several services","Context and decisions are fragmented","Investigation lacks a reliable record"],boundary:"Evidence must connect identity, request, policy version, resource and outcome across the execution path.",controls:["Propagate correlation identifiers","Record policy versions and decision reasons","Test trace completeness across integrations"],evidence:["End-to-end correlation ID","Policy version and decision rationale","Action outcome and timestamps"]}
];

function ThreatExplorer() {
  const [active,setActive]=useState("injection");
  const selected=threatScenarios.find(s=>s.id===active) || threatScenarios[0];
  return <div className="threat-explorer">
    <div className="threat-explorer-head"><div><Eyebrow>INTERACTIVE RISK REVIEW</Eyebrow><h2>Follow a failure mode<br/><em>to its control boundary.</em></h2><p>Choose a scenario to inspect a representative action path, control opportunities and evidence requirements.</p></div><span className="threat-model-label">ILLUSTRATIVE SCENARIOS</span></div>
    <div className="threat-explorer-layout">
      <div className="threat-scenario-list" role="tablist" aria-label="Security risk scenarios">
        {threatScenarios.map(s=><button type="button" role="tab" aria-selected={active===s.id} className={active===s.id?"is-active":""} key={s.id} onClick={()=>setActive(s.id)}><span>{s.number}</span><div><b>{s.title}</b><small>{s.summary}</small></div><ChevronRight size={16}/></button>)}
      </div>
      <section className="threat-detail" role="tabpanel" aria-live="polite">
        <div className="threat-detail-top"><span>SCENARIO / {selected.number}</span><span>CONTROL REVIEW</span></div>
        <h3>{selected.title}</h3><p className="threat-detail-summary">{selected.summary}</p>
        <div className="threat-path"><b>REPRESENTATIVE ACTION PATH</b><ol>{selected.path.map((step,index)=><li key={step}><span>{String(index+1).padStart(2,"0")}</span>{step}</li>)}</ol></div>
        <div className="threat-boundary"><span>CONTROL BOUNDARY</span><p>{selected.boundary}</p></div>
        <div className="threat-detail-columns"><div><b>CONTROL OPPORTUNITIES</b>{selected.controls.map(item=><span key={item}><ShieldCheck size={14}/>{item}</span>)}</div><div><b>EVIDENCE TO PRESERVE</b>{selected.evidence.map(item=><span key={item}><FileCheck2 size={14}/>{item}</span>)}</div></div>
      </section>
    </div>
    <p className="threat-explorer-foot">These are illustrative threat scenarios and control-design prompts, not claims about detected events or a guarantee of prevention.</p>
  </div>;
}

function SecurityPage() {
  return <><PageMeta title="Security" description="Security principles for AI systems: prompt injection, hallucination, runtime actions, data exposure and evidence."/>
    <PageIntro eyebrow="SECURITY" title={<>AI security is about<br/><em>what systems can do.</em></>} text="Prompt injection, unreliable outputs and excessive tool authority become enterprise risks when AI systems can reach data, services and business workflows."/>
    <section className="container security-risks"><ThreatExplorer/></section>
    <section className="container chart-section"><SectionHeading eyebrow="EXPOSURE ANALYSIS" title={<>Look for concentration,<br/><em>not just isolated events.</em></>} >Synthetic data visualizations show how density and grouped exposure can help frame a security review. They are examples, not observed incidents or customer telemetry.</SectionHeading><div className="chart-grid two"><ChartCard eyebrow="DENSITY" title="Where uncertainty clusters." description="A sample density surface across workflow and action dimensions."><DensityChart/></ChartCard><ChartCard eyebrow="HEXBIN" title="Group exposure by action surface." description="Hexagonal bins summarize a synthetic set of action samples."><HexbinChart/></ChartCard></div></section>
    <IncidentSection/>
    <section className="closing-band"><div className="container closing-band-inner"><div><Eyebrow>BUILD A DEFENSIBLE CONTROL MODEL</Eyebrow><h2>Know what can act.<br/><em>Know what is allowed.</em></h2></div><div><p>Start with the actual identities, permissions, tools and resources in your AI environment.</p><ButtonLink to="/contact" variant="light">Discuss your environment</ButtonLink></div></div></section>
  </>;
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