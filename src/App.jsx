import { useState } from "react";
import {
  Activity, Airplay, ArrowUpRight, BarChart3, Bell, BookOpen,
  BrainCircuit, CalendarDays, CheckCircle2, ChevronRight, CircleDot,
  Compass, Crosshair, Flame, Landmark, Menu, Plane, Shield, ShieldCheck,
  Sparkles, Target, Wallet, Waves, X
} from "lucide-react";

const divisions = [
  { id: "army", name: "ARMY", subtitle: "Physical Fitness", mission: "Build strength. Protect readiness.", icon: Shield, color: "army", status: "Operational", metric: "—", metricLabel: "Fitness readiness" },
  { id: "navy", name: "NAVY", subtitle: "Travel & Expeditions", mission: "Explore beyond boundaries. Return stronger.", icon: Waves, color: "navy", status: "Standby", metric: "—", metricLabel: "Next expedition" },
  { id: "airforce", name: "AIR FORCE", subtitle: "Skills & Development", mission: "Learn. Adapt. Evolve. Excel.", icon: Airplay, color: "airforce", status: "Operational", metric: "—", metricLabel: "Skills in progress" },
  { id: "special", name: "SPECIAL FORCES", subtitle: "Personality & Behaviour", mission: "Sharpen judgement. Strengthen character.", icon: Crosshair, color: "special", status: "Standby", metric: "—", metricLabel: "Training focus" },
  { id: "artillery", name: "ARTILLERY", subtitle: "Financial Development", mission: "Secure today. Build tomorrow.", icon: Landmark, color: "artillery", status: "Operational", metric: "—", metricLabel: "Financial readiness" }
];

const navItems = [
  { label: "Headquarters", icon: Compass, id: "home" },
  { label: "Commitments", icon: CheckCircle2, id: "commitments" },
  { label: "RAW Intelligence", icon: BrainCircuit, id: "raw" },
  { label: "Mission Reports", icon: BarChart3, id: "reports" },
  { label: "Commander's Profile", icon: ShieldCheck, id: "profile" }
];

function App() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedDivision, setSelectedDivision] = useState(null);
  const [showBriefing, setShowBriefing] = useState(true);

  const currentDivision = divisions.find((d) => d.id === selectedDivision);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Shield size={21} strokeWidth={1.7} /></div>
          <div><div className="brand-name">PROJECT <span>COMMAND</span></div><div className="brand-sub">PERSONAL COMMAND SYSTEM</div></div>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button>
        </div>
        <div className="side-label">COMMAND</div>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon, id }) => (
            <button key={id} className={`nav-item ${active === id ? "active" : ""}`} onClick={() => { setActive(id); setSelectedDivision(null); setMobileOpen(false); }}>
              <Icon size={17}/><span>{label}</span>{id === "raw" && <span className="nav-live-dot"/>}
            </button>
          ))}
        </nav>
        <div className="side-divider"/>
        <div className="side-label">DIVISIONS</div>
        <nav className="division-nav">
          {divisions.map(({ id, name, icon: Icon, color }) => (
            <button key={id} className={`division-nav-item ${selectedDivision === id ? "selected" : ""}`} onClick={() => { setSelectedDivision(id); setActive("division"); setMobileOpen(false); }}>
              <span className={`mini-icon ${color}`}><Icon size={15}/></span><span>{name}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="system-status"><span className="status-dot"/> SYSTEM INITIALISED</div>
          <div className="version">COMMAND BUILD 0.1.0 <span>•</span> WEB</div>
        </div>
      </aside>

      {mobileOpen && <button className="mobile-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">COMMAND CENTRE <ChevronRight size={13}/> <span>{selectedDivision ? currentDivision?.name : navItems.find(n => n.id === active)?.label?.toUpperCase()}</span></div>
          <div className="topbar-right"><span className="local-date"><CalendarDays size={14}/> DAILY OPERATIONS</span><button className="icon-btn notification-btn" aria-label="Notifications"><Bell size={17}/><i/></button><div className="commander-avatar">C</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line"/> SUPREME COMMAND <span className="eyebrow-muted">/ HEADQUARTERS</span></div><h1>{selectedDivision ? currentDivision?.name : active === "home" ? "COMMAND HEADQUARTERS" : navItems.find(n => n.id === active)?.label?.toUpperCase()}</h1><p className="welcome-copy">{selectedDivision ? currentDivision?.mission : "One command. Five divisions. One mission — continuous personal evolution."}</p></div>
            <div className="readiness-stamp"><div className="stamp-icon"><ShieldCheck size={19}/></div><div><span>COMMAND STATUS</span><strong>INITIALISING</strong></div></div>
          </section>

          {active === "home" && !selectedDivision && <>
            {showBriefing && <section className="briefing-panel">
              <div className="briefing-symbol"><BrainCircuit size={22}/></div>
              <div className="briefing-content"><div className="briefing-heading"><span>RAW INTELLIGENCE</span><span className="briefing-tag">FIRST BRIEFING</span></div><h2>Welcome to your command centre, Commander.</h2><p>Your divisions are established. RAW is ready to coordinate strategy, review performance and help turn your objectives into clear commitments. Your command profile and operational baselines are awaiting setup.</p></div>
              <button className="dismiss-btn" onClick={() => setShowBriefing(false)} aria-label="Dismiss briefing"><X size={17}/></button>
            </section>}

            <div className="section-heading"><div><div className="section-kicker">YOUR ORGANISATION</div><h2>DIVISION OVERVIEW</h2></div><span className="section-count">05 <span>DIVISIONS</span></span></div>
            <section className="division-grid">
              {divisions.map(({ id, name, subtitle, mission, icon: Icon, color, status, metric, metricLabel }, index) => (
                <button className={`division-card ${color}`} key={id} onClick={() => { setSelectedDivision(id); setActive("division"); }}>
                  <div className="card-top"><span className="division-index">0{index + 1} / DIVISION</span><span className={`status-pill ${status === "Operational" ? "status-ready" : ""}`}><i/>{status}</span></div>
                  <div className="division-icon"><Icon size={23} strokeWidth={1.6}/></div>
                  <h3>{name}</h3><div className="division-subtitle">{subtitle}</div><p>{mission}</p>
                  <div className="card-bottom"><div><strong>{metric}</strong><span>{metricLabel}</span></div><span className="card-arrow"><ArrowUpRight size={17}/></span></div>
                </button>
              ))}
            </section>

            <div className="lower-grid">
              <section className="panel schedule-panel"><div className="panel-heading"><div><div className="section-kicker">DAILY PROTOCOL</div><h2>COMMAND RHYTHM</h2></div><CalendarDays size={18}/></div>
                <div className="timeline">
                  <div className="timeline-item"><span className="timeline-time">06:00</span><span className="timeline-marker"><CircleDot size={13}/></span><div><strong>Planning & Briefing</strong><p>Set priorities. Review today's commitments.</p></div><span className="timeline-label">MORNING</span></div>
                  <div className="timeline-item"><span className="timeline-time">19:00</span><span className="timeline-marker"><CircleDot size={13}/></span><div><strong>Daily Reporting</strong><p>Record progress and explain deviations.</p></div><span className="timeline-label">EVENING</span></div>
                  <div className="timeline-item"><span className="timeline-time">22:00</span><span className="timeline-marker final"><CircleDot size={13}/></span><div><strong>Final Reporting</strong><p>Close the day. Prepare for tomorrow.</p></div><span className="timeline-label mandatory">MANDATORY</span></div>
                </div>
              </section>
              <section className="panel raw-panel"><div className="panel-heading"><div><div className="section-kicker">STRATEGIC OVERSIGHT</div><h2>RAW INTELLIGENCE</h2></div><BrainCircuit size={19}/></div>
                <div className="raw-status"><span className="raw-orbit"><BrainCircuit size={25}/></span><div><strong>Awaiting baseline data</strong><p>Intelligence systems are ready for configuration.</p></div></div>
                <div className="raw-capabilities"><div><Sparkles size={14}/> Strategic planning</div><div><Activity size={14}/> Operational review</div><div><Target size={14}/> Decision support</div></div>
                <button className="text-action" onClick={() => setActive("raw")}>ENTER INTELLIGENCE <ArrowUpRight size={15}/></button>
              </section>
            </div>

            <footer className="page-footer"><span>PROJECT COMMAND <b>•</b> BUILT FOR DISCIPLINE, DESIGNED FOR GROWTH</span><span>COMMANDER RETAINS FINAL AUTHORITY</span></footer>
          </>}

          {active === "division" && currentDivision && <section className="detail-panel">
            <div className={`detail-hero ${currentDivision.color}`}><div className="division-icon large"><currentDivision.icon size={30}/></div><div><div className="section-kicker">DIVISION PROFILE</div><h2>{currentDivision.name}</h2><p>{currentDivision.mission}</p></div></div>
            <div className="detail-grid"><div className="detail-stat"><span>OPERATIONAL STATUS</span><strong>{currentDivision.status.toUpperCase()}</strong></div><div className="detail-stat"><span>MISSION RECORD</span><strong>NOT STARTED</strong></div><div className="detail-stat"><span>COMMITMENTS</span><strong>0 ACTIVE</strong></div></div>
            <div className="setup-notice"><Sparkles size={18}/><div><strong>Division setup is next.</strong><p>This division's assessment, objectives, workflows and commitment tracking will be built in its implementation phase. No baseline or progress has been assumed.</p></div></div>
            <button className="back-action" onClick={() => { setSelectedDivision(null); setActive("home"); }}>← RETURN TO HEADQUARTERS</button>
          </section>}

          {active !== "home" && active !== "division" && <section className="detail-panel coming-soon"><div className="coming-icon"><Compass size={26}/></div><div className="section-kicker">SYSTEM MODULE</div><h2>{navItems.find(n => n.id === active)?.label?.toUpperCase()}</h2><p>This module is mapped in the command architecture and will be implemented in the next build phase.</p><span className="status-pill"><i/> AWAITING IMPLEMENTATION</span><button className="back-action" onClick={() => setActive("home")}>← RETURN TO HEADQUARTERS</button></section>}
        </div>
      </main>
    </div>
  );
}

export default App;