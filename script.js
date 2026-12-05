const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuButton && primaryNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("click", (event) => {
    if (!primaryNav.contains(event.target) && !menuButton.contains(event.target)) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(
  ".surface-item, .capability-row, .trust-points > div, .feature-block, .steps-timeline article, .security-grid article, .company-values article, .contact-topics > div"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.classList.add("reveal-ready");
    observer.observe(target);
  });
}
const policyScenario = document.querySelector("#policy-scenario");
if (policyScenario) {
  const scenarios = {
    read: { status: "ALLOW", title: "Within defined scope", description: "The agent identity is recognized and the requested resource is within its approved read permissions.", kind: "allow" },
    export: { status: "REVIEW", title: "Human approval required", description: "The request involves sensitive customer information. A policy can pause execution and route the action to an authorized reviewer.", kind: "review" },
    payment: { status: "REVIEW", title: "Step-up authorization", description: "A high-impact financial action can require stronger authorization, transaction limits and a separate approval path.", kind: "review" },
    unknown: { status: "DENY", title: "Outside the approved boundary", description: "The requested external tool is not registered to this agent identity. The action should be blocked and recorded for investigation.", kind: "deny" }
  };
  const status = document.querySelector("#policy-result-status");
  const title = document.querySelector("#policy-result-title");
  const description = document.querySelector("#policy-result-description");
  const panel = document.querySelector(".policy-result");
  const renderScenario = () => {
    const result = scenarios[policyScenario.value] || scenarios.read;
    status.textContent = result.status;
    title.textContent = result.title;
    description.textContent = result.description;
    panel.dataset.decision = result.kind;
  };
  policyScenario.addEventListener("change", renderScenario);
  renderScenario();
}


/* CYBER / interactive concept workspace — synthetic data only */
const demoToast=document.querySelector("#demo-toast");let toastTimer;
function showDemoToast(message){if(!demoToast)return;demoToast.textContent=message;demoToast.classList.add("is-visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>demoToast.classList.remove("is-visible"),2600);}
const scenarioSelect=document.querySelector("#console-scenario");
if(scenarioSelect){const cases={read:{agent:"knowledge-assistant",resource:"internal-knowledge",status:"ALLOW",title:"Within defined scope",desc:"The identity and requested resource match the sample read-only policy boundary.",kind:"allow"},export:{agent:"finance-agent",resource:"customer-records",status:"REVIEW",title:"Sensitive data requires approval",desc:"The request targets a restricted data class. The illustrative policy pauses the action pending an authorized reviewer.",kind:"review"},payment:{agent:"finance-agent",resource:"payment-rail",status:"REVIEW",title:"Step-up authorization required",desc:"A high-impact financial action exceeds the sample transaction threshold and requires an independent approval path.",kind:"review"},unknown:{agent:"research-agent",resource:"external-tool / unregistered",status:"DENY",title:"Outside the approved boundary",desc:"The requested tool is not present in this identity's sample allowlist. The action is denied and recorded.",kind:"deny"}};scenarioSelect.addEventListener("change",()=>{const v=cases[scenarioSelect.value];document.querySelector("#sim-agent").textContent=v.agent;document.querySelector("#sim-resource").textContent=v.resource;document.querySelector("#sim-status").textContent=v.status;document.querySelector("#sim-title").textContent=v.title;document.querySelector("#sim-description").textContent=v.desc;document.querySelector("#sim-result").dataset.decision=v.kind;});}
const demoEvents={"evt-2048":{title:"Unusual data export",id:"evt-2048",agent:"finance-agent",action:"export.customer_records",resource:"customer-records",decision:"REVIEW",time:"4 minutes ago",policy:"data-egress / v3",reason:"The requested export includes a restricted data class and exceeds the sample agent's routine access pattern."},"evt-2041":{title:"New tool requested",id:"evt-2041",agent:"research-agent",action:"invoke.external_search",resource:"external-search",decision:"REVIEW",time:"18 minutes ago",policy:"tool-registration / v2",reason:"The tool is not yet registered to this agent identity. A reviewer should validate ownership and required scope."},"evt-2037":{title:"Scope expansion",id:"evt-2037",agent:"procurement-agent",action:"request.scope_change",resource:"supplier-records",decision:"REVIEW",time:"31 minutes ago",policy:"least-privilege / v4",reason:"The request introduces a new resource boundary. The sample policy requires an owner review before access is granted."},"evt-2032":{title:"Knowledge read",id:"evt-2032",agent:"knowledge-assistant",action:"read.internal_knowledge",resource:"approved-knowledge",decision:"ALLOW",time:"42 minutes ago",policy:"internal-read / v1",reason:"Identity is recognized and the requested resource is within the illustrative read-only scope."},"evt-2029":{title:"Case summary",id:"evt-2029",agent:"support-copilot",action:"summarize.support_case",resource:"support-case",decision:"ALLOW",time:"1 hour ago",policy:"support-context / v2",reason:"The request is within the sample support workflow boundary."},"evt-2025":{title:"Access expired",id:"evt-2025",agent:"data-analyst",action:"read.analytics_warehouse",resource:"analytics-warehouse",decision:"DENY",time:"2 hours ago",policy:"credential-lifecycle / v1",reason:"The sample access grant has expired. The request remains restricted until an owner revalidates the need."}};
function inspectDemoEvent(id){const e=demoEvents[id],panel=document.querySelector("#event-inspector");if(!e||!panel)return;panel.className="inspector-record";panel.innerHTML='<div class="inspector-title"><b>'+e.title+'</b><span>'+e.decision+'</span></div><div class="inspector-fields"><div><span>EVENT ID</span><b>'+e.id+'</b></div><div><span>OBSERVED</span><b>'+e.time+'</b></div><div><span>AGENT IDENTITY</span><b>'+e.agent+'</b></div><div><span>REQUESTED ACTION</span><b>'+e.action+'</b></div><div><span>RESOURCE</span><b>'+e.resource+'</b></div><div><span>POLICY VERSION</span><b>'+e.policy+'</b></div></div><div class="inspector-explanation">'+e.reason+'</div>';}
document.querySelectorAll("[data-event]").forEach(el=>el.addEventListener("click",()=>inspectDemoEvent(el.dataset.event)));
const agentSearch=document.querySelector("#agent-search");let agentFilter="all";
function filterDemoAgents(){const q=(agentSearch?.value||"").toLowerCase();let count=0;document.querySelectorAll(".agent-table tbody tr").forEach(row=>{const statusMatch=agentFilter==="all"||(agentFilter==="review"?row.querySelector(".posture-review,.posture-limited")!==null:row.dataset.agentStatus===agentFilter);const visible=statusMatch&&row.dataset.search.includes(q);row.hidden=!visible;if(visible)count++;});const n=document.querySelector("#visible-count");if(n)n.textContent=count;}
document.querySelectorAll("[data-agent-filter]").forEach(b=>b.addEventListener("click",()=>{agentFilter=b.dataset.agentFilter;document.querySelectorAll("[data-agent-filter]").forEach(x=>x.classList.toggle("active",x===b));filterDemoAgents();}));
if(agentSearch)agentSearch.addEventListener("input",filterDemoAgents);
document.querySelector("#clear-filters")?.addEventListener("click",()=>{agentFilter="all";if(agentSearch)agentSearch.value="";document.querySelectorAll("[data-agent-filter]").forEach(b=>b.classList.toggle("active",b.dataset.agentFilter==="all"));filterDemoAgents();});
document.querySelector("#refresh-demo")?.addEventListener("click",()=>showDemoToast("Demo workspace refreshed · synthetic data unchanged"));
document.querySelector("#export-demo")?.addEventListener("click",()=>{const rows=[["Agent","Owner","Scope","Posture"],["Finance agent","Finance ops","3 resources","Review required"],["Research agent","Research","5 resources","Review required"],["Procurement agent","Procurement","4 resources","Monitored"],["Knowledge assistant","People ops","2 resources","Monitored"],["Support copilot","Customer care","6 resources","Monitored"],["Data analyst","Analytics","1 resource","Restricted"]];const csv=rows.map(r=>r.map(v=>'"'+v.replace(/"/g,'""')+'"').join(",")).join("\n");const blob=new Blob([csv],{type:"text/csv"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="cyber-demo-agent-inventory.csv";a.click();URL.revokeObjectURL(url);showDemoToast("Illustrative inventory exported as CSV");});
