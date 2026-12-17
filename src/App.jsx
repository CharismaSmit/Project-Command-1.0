import React, { useState } from "react";
import {
  Activity, Airplay, ArrowUpRight, BarChart3, Bell, BookOpen, BrainCircuit,
  CalendarDays, CheckCircle2, ChevronRight, CircleDot, Compass, Crosshair,
  Landmark, Menu, Shield, ShieldCheck, Sparkles, Target, Wallet, Waves, X,
  Radar, Clock3, ScanLine, Radio, Command, Layers3
} from "lucide-react";

const divisions = [
  { id: "army", number: "01", name: "ARMY", subtitle: "Physical Fitness", mission: "Build strength. Protect readiness.", icon: Shield, color: "army", remit: "Strength · Conditioning · Recovery", state: "AWAITING BASELINE", metric: "—", metricLabel: "Fitness readiness" },
  { id: "navy", number: "02", name: "NAVY", subtitle: "Travel & Expeditions", mission: "Explore beyond boundaries. Return stronger.", icon: Waves, color: "navy", remit: "Exploration · Adventure · Recharge", state: "STANDBY", metric: "—", metricLabel: "Next expedition" },
  { id: "airforce", number: "03", name: "AIR FORCE", subtitle: "Skills & Development", mission: "Learn. Adapt. Evolve. Excel.", icon: Airplay, color: "airforce", remit: "Knowledge · Skills · Communication", state: "AWAITING BASELINE", metric: "—", metricLabel: "Skills in progress" },
  { id: "special", number: "04", name: "SPECIAL FORCES", subtitle: "Personality & Behaviour", mission: "Sharpen judgement. Strengthen character.", icon: Crosshair, color: "special", remit: "Judgement · Conduct · Resilience", state: "STANDBY", metric: "—", metricLabel: "Training focus" },
  { id: "artillery", number: "05", name: "ARTILLERY", subtitle: "Financial Development", mission: "Secure today. Build tomorrow.", icon: Landmark, color: "artillery", remit: "Money · Security · Wealth creation", state: "AWAITING BASELINE", metric: "—", metricLabel: "Financial readiness" }
];

const officialEmblems = {
  army: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20Army%20Insignia%20circular.svg",
  navy: "https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20Navy%20Insignia%20(2022).svg",
  airforce: "https://commons.wikimedia.org/wiki/Special:FilePath/IAF%20Crest.svg"
};

function DivisionEmblem({ id, Icon, className = "" }) {
  const official = officialEmblems[id];
  if (official) {
    return <span className={`division-emblem official-emblem ${id} ${className}`}>
      <img src={official} alt={`${id === "airforce" ? "Indian Air Force" : id === "army" ? "Indian Army" : "Indian Navy"} official insignia`} />
    </span>;
  }
  return <span className={`division-emblem custom-emblem ${id} ${className}`}>
    <span className="emblem-inner"><Icon size={25} strokeWidth={1.45}/></span>
    <span className="emblem-stars">✦ · ✦</span>
  </span>;
}

const navItems = [
  { label: "Headquarters", icon: Compass, id: "home" },
  { label: "Commitments", icon: CheckCircle2, id: "commitments" },
  { label: "RAW Intelligence", icon: BrainCircuit, id: "raw" },
  { label: "Mission Reports", icon: BarChart3, id: "reports" },
  { label: "Commander's Profile", icon: ShieldCheck, id: "profile" }
];


const divisionBlueprints = {
 army:{mandate:"Assess, train and improve physical readiness through progressive training and recovery.",roles:["Profile: height, weight, age, chest, waist, hips, biceps and thighs","Baseline: push-ups, squats, plank, pull-ups and 1 km run/walk","Lakshya: muscle building, fat loss, general fitness, strength & endurance, custom","Modes: Field, Gym and Hybrid","Workout programming, progress reviews and recovery surveillance"],steps:["Complete physical profile and baseline tests","Choose Lakshya and training mode","Review and approve the training programme","Log workouts, performance and recovery","Review measurements every 2–4 weeks; fitness tests every 4 weeks"],fields:["Height","Weight","Age","Chest","Waist","Hips","Biceps","Thighs"],assessment:"Physical profile"},
 navy:{mandate:"Plan travel, exploration and adventure for mental recharge and meaningful experiences.",roles:["Luxury retreats and rejuvenation missions","Adventure, treks and offbeat exploration","Monthly nearby day trip or one-night expedition","Quarterly two-night stay","Biannual four-to-five-night expedition","Mission briefing, options, approved budget and expense report"],steps:["Define purpose, dates, travellers and departure point","Research transport, stay, activities and estimated cost","Compare options and prepare mission plan","Obtain approval before booking or payment","Record actual expenses and close expedition report"],fields:["Mission purpose","Departure point","Preferred dates","Travellers","Estimated budget"],assessment:"Expedition briefing"},
 airforce:{mandate:"Develop professional and personal capabilities through curated learning and practical application.",roles:["Knowledge: articles, podcasts, videos, reading and current affairs","Professional skills: career skills, AI, technology, BD, management and tools","Communication: English, writing, speaking, negotiation and critical thinking","Style: wardrobe, hairstyle and grooming guidance","Creative and life skills: photography, content creation and practical skills","14-day execution review; 30-day outcome assessment"],steps:["Choose a skill or review RAW recommendations","Record baseline ability and target outcome","Build a focused roadmap with curated resources","Complete practical assignments and practice","Assess retention and real-world application"],fields:["Skill to develop","Baseline level","Target outcome","Weekly time available","Assessment date"],assessment:"Skill baseline"},
 special:{mandate:"Strengthen judgement, self-awareness, communication and behavioural intelligence.",roles:["Critical thinking and decision intelligence","Third-person perspective and reality checks","Body language and non-verbal communication","Communication, social conduct and difficult conversations","Situational guidance: criticism, conflict, boundaries and pressure","Weekend role-play simulations and behavioural observation journal"],steps:["Bring a real situation, thought or decision","Separate facts, interpretations and unknowns","Examine perspectives and alternative responses","Run realistic role-play; no ideal answers mid-exercise","Debrief and set one practical commitment"],fields:["Situation or decision","Your interpretation","Desired outcome","People involved"],assessment:"Situation assessment"},
 artillery:{mandate:"Build financial discipline and security first, then develop informed wealth-creation capability.",roles:["Monthly income, expense, savings and budget management","Weekly spending review and variance alerts","Emergency fund target: 12 months of essential expenses","Financial protection: insurance, liabilities and essential records","Weekly Indian financial education: tax, EPF, banking, credit, insurance and investing","Investment research and shortlists; no transactions without approval"],steps:["Set income, essential expenses and savings targets","Record spending and review weekly limits","Build and monitor the 12-month emergency fund","Review protection, liabilities and documents quarterly","Complete one structured financial lesson each week"],fields:["Monthly income","Essential monthly expenses","Monthly savings target","Current emergency fund","Lesson topic"],assessment:"Financial baseline"}
};
function DivisionWorkspace({division}){
 const [tab,setTab]=useState("mandate"),[items,setItems]=useState([]),[draft,setDraft]=useState(""),[profile,setProfile]=useState({}),[notes,setNotes]=useState(""),[feedback,setFeedback]=useState("");
 const b=divisionBlueprints[division.id],tabs=[["mandate","Mandate"],["operations","Operations"],["commitments","Commitments"],["assessment","Assessment"],["performance","Performance"],["raw","RAW Support"]];
 const completed=items.filter(x=>x.status==="Completed").length;
 const add=()=>{if(!draft.trim())return;setItems(v=>[...v,{id:Date.now(),title:draft.trim(),status:"Pending"}]);setDraft("");setFeedback("Draft commitment added. Formal activation and Oath will be handled by the command-wide engine.");};
 return <section className={`division-workspace ${division.color}`}>
  <div className="workspace-hero"><DivisionEmblem id={division.id} Icon={division.icon} className="detail-emblem"/><div className="workspace-title"><div className="section-kicker">OPERATIONAL DIVISION / {division.number}</div><h2>{division.name}</h2><p>{b.mandate}</p></div><span className="workspace-authority">COMMANDER CONTROL</span></div>
  <div className="workspace-metrics"><div><span>COMMITMENTS</span><strong>{items.length}</strong></div><div><span>COMPLETED</span><strong>{completed}</strong></div><div><span>OPEN</span><strong>{items.length-completed}</strong></div><div><span>WORKSPACE</span><strong>READY</strong></div></div>
  <div className="workspace-tabs">{tabs.map(([id,label])=><button key={id} className={tab===id?"selected":""} onClick={()=>{setTab(id);setFeedback("");}}>{label}</button>)}</div>
  {tab==="mandate"&&<div className="workspace-body"><div className="section-kicker">DIVISION MANDATE & RESPONSIBILITIES</div><h3>What this division owns</h3><div className="responsibility-list">{b.roles.map((x,i)=><div key={x}><span>{String(i+1).padStart(2,"0")}</span><p>{x}</p></div>)}</div><div className="workspace-note"><ShieldCheck size={17}/><p>RAW coordinates cross-division support. This division retains ownership of its mission, and the Commander retains final authority.</p></div></div>}
  {tab==="operations"&&<div className="workspace-body"><div className="section-kicker">OPERATIONAL WORKFLOW</div><h3>How the division operates</h3><div className="operation-steps">{b.steps.map((x,i)=><div key={x}><b>{String(i+1).padStart(2,"0")}</b><span>{x}</span><CheckCircle2 size={16}/></div>)}</div></div>}
  {tab==="commitments"&&<div className="workspace-body"><div className="section-kicker">MISSION EXECUTION</div><h3>Division commitments</h3><p className="workspace-muted">Add draft commitments with clear outcomes. These are local session records for now; formal activation and the Oath of Commitment come with the shared commitment engine.</p><div className="commitment-entry"><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Describe the commitment..." onKeyDown={e=>e.key==="Enter"&&add()}/><button onClick={add}>ADD COMMITMENT ＋</button></div>{items.length===0?<div className="empty-state">NO COMMITMENTS RECORDED<small>Add the first commitment for this division.</small></div>:<div className="commitment-list">{items.map(x=><div className="commitment-row" key={x.id}><span>{x.title}</span><select value={x.status} onChange={e=>setItems(v=>v.map(y=>y.id===x.id?{...y,status:e.target.value}:y))}><option>Pending</option><option>In progress</option><option>Completed</option><option>Modified</option></select></div>)}</div>}</div>}
  {tab==="assessment"&&<div className="workspace-body"><div className="section-kicker">BASELINE & REVIEW</div><h3>{b.assessment}</h3><p className="workspace-muted">Enter your own information. No baseline values are assumed.</p><div className="assessment-fields">{b.fields.map(x=><label key={x}><span>{x}</span><input value={profile[x]||""} onChange={e=>setProfile(v=>({...v,[x]:e.target.value}))} placeholder="Enter value"/></label>)}</div><label className="assessment-notes"><span>ADDITIONAL NOTES</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Context, limitations or observations..."/></label><button className="workspace-primary" onClick={()=>setFeedback("Assessment captured in this session. Persistent storage is part of the next data phase.")}>SAVE ASSESSMENT ENTRY</button></div>}
  {tab==="performance"&&<div className="workspace-body"><div className="section-kicker">PERFORMANCE INTELLIGENCE</div><h3>Progress & review</h3><div className="performance-grid"><div><span>RECORDED</span><strong>{items.length}</strong></div><div><span>COMPLETED</span><strong>{completed}</strong></div><div><span>OPEN / OTHER</span><strong>{items.length-completed}</strong></div></div><p className="workspace-muted">Historical trends, adherence, medals and rank consequences will be calculated by the shared command engine. This workspace does not invent performance scores.</p></div>}
  {tab==="raw"&&<div className="workspace-body"><div className="section-kicker">JOINT INTELLIGENCE & COORDINATION</div><h3>RAW support desk</h3><p className="workspace-muted">RAW provides research, planning, risk review and cross-division coordination. Financial actions, bookings, major goal changes, external sharing and safety overrides require Commander approval.</p><div className="raw-support-grid"><div><Radar size={18}/><b>Research & analysis</b><span>Verify information and identify unknowns.</span></div><div><Layers3 size={18}/><b>Joint coordination</b><span>Coordinate support from another division.</span></div><div><Target size={18}/><b>Decision review</b><span>Surface risks, trade-offs and alternatives.</span></div><div><ShieldCheck size={18}/><b>Authority controls</b><span>Escalate decisions requiring approval.</span></div></div><label className="assessment-notes"><span>REQUEST RAW SUPPORT</span><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Describe the mission, obstacle or support needed..."/></label><button className="workspace-primary" onClick={()=>setFeedback("RAW support request drafted locally. It has not been transmitted or actioned.")}>PREPARE SUPPORT REQUEST</button></div>}
  {feedback&&<div className="workspace-feedback"><CheckCircle2 size={15}/>{feedback}</div>}<button className="back-action" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑ BACK TO TOP</button>
 </section>;
}

function App() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [showBriefing, setShowBriefing] = useState(true);
  const currentDivision = divisions.find((d) => d.id === selectedDivision);
  const activeLabel = navItems.find((n) => n.id === active)?.label || "Headquarters";

  const navigate = (id) => { setActive(id); setSelectedDivision(null); setMobileOpen(false); };
  const openDivision = (id) => { setSelectedDivision(id); setActive("division"); setMobileOpen(false); };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Shield size={21} strokeWidth={1.6}/><span>PC</span></div>
          <div className="brand-copy"><div className="brand-name">PROJECT <b>COMMAND</b></div><div className="brand-sub">PERSONAL COMMAND SYSTEM</div></div>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="sidebar-classification"><span className="classification-dot"/> COMMANDER ACCESS <span>LEVEL 01</span></div>
        <div className="side-label">COMMAND DECK</div>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon, id }) => (
            <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => navigate(id)}>
              <Icon size={17}/><span>{label}</span>{id === "raw" && <span className="nav-live-dot"/>}
            </button>
          ))}
        </nav>
        <div className="side-divider"/>
        <div className="side-label">OPERATIONAL DIVISIONS <span>05</span></div>
        <nav className="division-nav">
          {divisions.map(({ id, name, icon: Icon, color, number }) => (
            <button key={id} className={`division-nav-item ${selectedDivision === id ? "selected" : ""}`} onClick={() => openDivision(id)}>
              <DivisionEmblem id={id} Icon={Icon} className="mini-emblem"/><span>{name}</span><small>{number}</small>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-emblem"><DivisionEmblem id="raw" Icon={Radar} className="raw-emblem"/><div><strong>RAW</strong><span>STRATEGIC OVERSIGHT</span></div><i/></div>
          <div className="system-status"><span className="status-dot"/> CORE SYSTEM INITIALISED</div>
          <div className="version">BUILD 0.2.0 <span>·</span> WEB COMMAND</div>
        </div>
      </aside>

      {mobileOpen && <button className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
            <div className="breadcrumb"><span>PROJECT COMMAND</span><ChevronRight size={13}/><b>{selectedDivision ? currentDivision?.name : activeLabel.toUpperCase()}</b></div>
          </div>
          <div className="topbar-right"><div className="secure-indicator"><span/> PRIVATE COMMAND ENVIRONMENT</div><button className="icon-btn notification-btn" aria-label="Notifications"><Bell size={17}/></button><div className="commander-avatar">C</div></div>
        </header>

        <div className="page-content">
          <div className="page-overline"><span>STRATEGIC COMMAND NETWORK</span><span className="overline-rule"/><span>PC / 01</span></div>
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line"/> SUPREME COMMAND <span className="eyebrow-muted">/ {selectedDivision ? "DIVISION BRIEF" : "HEADQUARTERS"}</span></div>
              <h1>{selectedDivision ? currentDivision?.name : active === "home" ? <>COMMAND <em>HEADQUARTERS</em></> : activeLabel.toUpperCase()}</h1>
              <p className="welcome-copy">{selectedDivision ? currentDivision?.mission : "One command. Five divisions. One mission — continuous personal evolution."}</p>
            </div>
            <div className="readiness-stamp"><div className="stamp-ring"><ShieldCheck size={19}/></div><div><span>COMMAND READINESS</span><strong>BASELINE PENDING</strong><small>Awaiting commander setup</small></div></div>
          </section>

          {active === "home" && !selectedDivision && <>
            {showBriefing && <section className="briefing-panel">
              <div className="briefing-visual"><div className="briefing-radar"><Radar size={27}/><i/><b/></div><span>INTEL / 001</span></div>
              <div className="briefing-content"><div className="briefing-heading"><span>RAW INTELLIGENCE BRIEFING</span><span className="briefing-tag">INITIAL DIRECTIVE</span></div><h2>The command structure is established.</h2><p>Five specialist divisions are aligned under one command. The next phase is to establish your personal baselines, define strategic objectives and activate commitments. No performance data has been assumed.</p></div>
              <button className="dismiss-btn" onClick={() => setShowBriefing(false)} aria-label="Dismiss briefing"><X size={17}/></button>
              <div className="briefing-index">01<span>/</span>05</div>
            </section>}

            <section className="command-strip">
              <div className="strip-heading"><span className="strip-pulse"/> LIVE COMMAND OVERVIEW</div>
              <div className="strip-metrics">
                <div><span>DIVISIONS</span><strong>05</strong><small>ESTABLISHED</small></div>
                <div><span>ACTIVE COMMITMENTS</span><strong>—</strong><small>NOT YET CONFIGURED</small></div>
                <div><span>COMMAND RANK</span><strong>—</strong><small>AWAITING ENROLMENT</small></div>
                <div><span>RAW OVERSIGHT</span><strong className="metric-text">READY</strong><small>MANUAL INITIALISATION</small></div>
              </div>
            </section>

            <div className="section-heading"><div><div className="section-kicker">01 / ORGANISATION STRUCTURE</div><h2>DIVISION COMMANDS</h2><p>Five specialist units. One coordinated system.</p></div><span className="section-count">05 <span>UNITS</span></span></div>
            <section className="division-grid">
              {divisions.map(({ id, number, name, subtitle, mission, icon: Icon, color, remit, state, metric, metricLabel }) => (
                <button className={`division-card ${color}`} key={id} onClick={() => openDivision(id)}>
                  <div className="card-top"><span className="division-index">DIVISION / {number}</span><span className="status-pill"><i/>{state}</span></div>
                  <div className="card-main">
                    <DivisionEmblem id={id} Icon={Icon} className="card-emblem"/>
                    <div className="division-titles"><h3>{name}</h3><div className="division-subtitle">{subtitle}</div></div>
                    <span className="card-arrow"><ArrowUpRight size={17}/></span>
                  </div>
                  <p>{mission}</p>
                  <div className="card-remit"><span>AREA OF RESPONSIBILITY</span><strong>{remit}</strong></div>
                  <div className="card-bottom"><div><strong>{metric}</strong><span>{metricLabel}</span></div><span className="view-detail">OPEN DIVISION <ChevronRight size={13}/></span></div>
                  <div className="card-watermark">{number}</div>
                </button>
              ))}
            </section>

            <div className="lower-grid">
              <section className="panel schedule-panel">
                <div className="panel-heading"><div><div className="section-kicker">02 / DAILY PROTOCOL</div><h2>COMMAND RHYTHM</h2><p>Three checkpoints. One disciplined day.</p></div><CalendarDays size={19}/></div>
                <div className="timeline">
                  <div className="timeline-item"><span className="timeline-time">06:00</span><span className="timeline-marker"><CircleDot size={13}/></span><div><strong>Planning & Briefing</strong><p>Set priorities. Review today's commitments.</p></div><span className="timeline-label">MORNING</span></div>
                  <div className="timeline-item"><span className="timeline-time">19:00</span><span className="timeline-marker"><CircleDot size={13}/></span><div><strong>Daily Reporting</strong><p>Record progress and explain deviations.</p></div><span className="timeline-label">EVENING</span></div>
                  <div className="timeline-item"><span className="timeline-time">22:00</span><span className="timeline-marker final"><CircleDot size={13}/></span><div><strong>Final Reporting</strong><p>Close the day. Prepare for tomorrow.</p></div><span className="timeline-label mandatory">MANDATORY</span></div>
                </div>
                <div className="panel-footnote"><Clock3 size={13}/> SCHEDULED COMMAND CHECKPOINTS</div>
              </section>
              <section className="panel raw-panel">
                <div className="panel-heading"><div><div className="section-kicker">03 / STRATEGIC OVERSIGHT</div><h2>RAW INTELLIGENCE</h2><p>Research · Analysis · Warfare Intelligence</p></div><span className="raw-seal"><BrainCircuit size={19}/></span></div>
                <div className="raw-console">
                  <div className="raw-orbit"><Radar size={31}/><i/><b/></div>
                  <div><span className="console-label">SYSTEM STATE</span><strong>AWAITING BASELINE DATA</strong><p>Intelligence systems are ready for configuration.</p></div>
                </div>
                <div className="raw-capabilities"><div><Sparkles size={14}/> Strategic planning</div><div><Activity size={14}/> Operational review</div><div><Target size={14}/> Decision intelligence</div><div><Layers3 size={14}/> Joint coordination</div></div>
                <button className="text-action" onClick={() => navigate("raw")}>ENTER INTELLIGENCE <ArrowUpRight size={15}/></button>
              </section>
            </div>

            <footer className="page-footer"><span>PROJECT COMMAND <b>·</b> BUILT FOR DISCIPLINE, DESIGNED FOR GROWTH</span><span>COMMANDER RETAINS FINAL AUTHORITY</span></footer>
          </>}
          {active === "division" && currentDivision && <DivisionWorkspace key={currentDivision.id} division={currentDivision}/>}
          {active !== "home" && active !== "division" && <section className="detail-panel coming-soon"><div className="coming-icon"><Command size={26}/></div><div className="section-kicker">COMMAND SYSTEM MODULE</div><h2>{activeLabel.toUpperCase()}</h2><p>This module is defined in the command architecture. Its workflows and controls will be implemented in the next build phase.</p><span className="status-pill"><i/> AWAITING IMPLEMENTATION</span><button className="back-action" onClick={() => navigate("home")}>← RETURN TO HEADQUARTERS</button></section>}
        </div>
      </main>
    </div>
  );
}

export default App;
