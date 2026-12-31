import React, { useState } from 'react';
import {
  Activity, ArrowUpRight, BadgeCheck, BookOpen, BriefcaseBusiness, Building2,
  ChevronRight, CircleHelp, Clock3, Download, FileText, HeartHandshake,
  Menu, Newspaper, Radio, Shield, ShieldAlert, Users, X, Zap
} from 'lucide-react';

const DISCORD_URL = 'https://discord.gg/YOUR_INVITE';
const SERVER_CONNECT = 'fivem://connect/YOUR_SERVER_ENDPOINT';
const SERVER_STATUS_URL = ''; // Add a public status endpoint later; never put secret keys here.

const nav = ['Home', 'About', 'Departments', 'Applications', 'Rules & SOPs', 'Resources', 'News', 'Staff', 'Support'];

const departments = [
  { name: 'Law Enforcement', code: 'LEO', detail: 'Patrol, investigations, traffic enforcement, and public safety.', icon: Shield },
  { name: 'Fire & Rescue', code: 'FIRE', detail: 'Fire suppression, rescue operations, and coordinated incident response.', icon: Activity },
  { name: 'Emergency Medical Services', code: 'EMS', detail: 'Patient care, medical transport, and scene-based medical roleplay.', icon: HeartHandshake },
  { name: 'Civilian Operations', code: 'CIV', detail: 'Build stories, businesses, and meaningful civilian experiences.', icon: Users },
];

const resources = [
  ['Community Rulebook', 'Core expectations, conduct, and roleplay standards.', 'PDF'],
  ['Law Enforcement SOP', 'Operational guidance for approved department members.', 'PDF'],
  ['Fire & EMS SOP', 'Response procedures and department expectations.', 'PDF'],
  ['Communications Guide', 'Radio etiquette, phonetics, and dispatch standards.', 'PDF'],
];

function App() {
  const [page, setPage] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [appeal, setAppeal] = useState({ name: '', discord: '', id: '', details: '' });
  const [application, setApplication] = useState({ name: '', discord: '', department: 'Law Enforcement', experience: '' });

  const go = (name) => { setPage(name); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const openDiscord = () => window.open(DISCORD_URL, '_blank', 'noopener,noreferrer');

  const PageTitle = ({ eyebrow, title, desc }) => (
    <div className="page-title"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>
  );

  const Card = ({ icon: Icon, title, text, action, onClick }) => (
    <button className="info-card" onClick={onClick || (() => go(action))}>
      <span className="card-icon"><Icon size={22}/></span><h3>{title}</h3><p>{text}</p>
      <span className="card-link">Explore <ArrowUpRight size={15}/></span>
    </button>
  );

  const Home = () => (
    <>
      <section className="hero">
        <div className="hero-shade"/>
        <div className="hero-content wrap">
          <div className="eyebrow"><span className="live-dot"/> SERIOUS ROLEPLAY • COMMUNITY FIRST</div>
          <h1>EXPECT EXCELLENCE.<br/><em>ALWAYS.</em></h1>
          <p>Welcome to Bayline Roleplay. A San Antonio, Texas-based FiveM community built on professionalism, integrity, accountability, and immersive serious roleplay.</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={openDiscord}>Join our Discord <ArrowUpRight size={17}/></button>
            <button className="btn ghost" onClick={() => go('Applications')}>Apply to join <ChevronRight size={17}/></button>
          </div>
          <div className="hero-foot"><span><Shield size={15}/> Structured serious RP</span><span><Users size={15}/> Community driven</span><span><Radio size={15}/> FiveM platform</span></div>
        </div>
        <div className="hero-tag">EST. 20XX <b>/</b> BAYLINE ROLEPLAY</div>
      </section>

      <section className="status-strip wrap">
        <div className="status-main"><span className="status-indicator"/><div><b>SERVER STATUS</b><small>{SERVER_STATUS_URL ? 'Status endpoint configured' : 'Status integration coming soon'}</small></div></div>
        <div className="status-stat"><small>PLAYERS</small><b>— <span>/ —</span></b></div>
        <div className="status-stat"><small>QUEUE</small><b>—</b></div>
        <button className="text-btn" onClick={() => go('Server Status')}>View status <ArrowUpRight size={15}/></button>
      </section>

      <section className="section wrap">
        <div className="section-heading"><div><span className="eyebrow">THE BAYLINE EXPERIENCE</span><h2>Find your place<br/>in the city.</h2></div><p>Bayline RP is built around immersive storytelling, consistent standards, and a community that respects the experience.</p></div>
        <div className="grid four">
          <Card icon={Shield} title="Departments" text="Explore public safety and civilian career paths." action="Departments"/>
          <Card icon={FileText} title="Applications" text="Start your whitelist or department application." action="Applications"/>
          <Card icon={BookOpen} title="Rules & SOPs" text="Understand the standards that guide our city." action="Rules & SOPs"/>
          <Card icon={Newspaper} title="Community news" text="Read announcements, updates, and events." action="News"/>
        </div>
      </section>

      <section className="feature-band"><div className="wrap feature-inner"><div><span className="eyebrow">READY TO GET STARTED?</span><h2>It starts with<br/><em>your first step.</em></h2><p>Join the Discord, read the community rules, and submit your whitelist application.</p><button className="btn primary" onClick={openDiscord}>Enter the community <ArrowUpRight size={17}/></button></div><div className="feature-mark"><span>BR</span><b>BAYLINE<br/>ROLEPLAY</b></div></div></section>
    </>
  );


  const About = () => <div className="about-page">
    <section className="about-hero">
      <div className="about-hero-shade"/>
      <div className="wrap about-hero-content">
        <span className="eyebrow">OFFICE OF THE FOUNDER</span>
        <h1>BUILT ON<br/><em>EXCELLENCE.</em></h1>
        <p>Welcome to Bayline Roleplay, a community founded upon professionalism, integrity, accountability, and immersive roleplay.</p>
        <div className="about-meta"><span>SAN ANTONIO, TEXAS</span><b>•</b><span>ESTABLISHED APRIL 9, 2023</span></div>
      </div>
    </section>
    <section className="wrap about-content">
      <div className="about-lead">
        <span className="eyebrow">WHO WE ARE</span>
        <h2>MORE THAN A<br/><em>ROLEPLAY COMMUNITY.</em></h2>
        <p>Bayline is built around people, purpose, and the pursuit of excellence. We aim to provide an immersive environment where members can develop their skills, take on responsibility, and create meaningful stories together.</p>
      </div>
      <div className="about-section">
        <span className="about-number">01 / OUR HISTORY</span>
        <div><h2>Our History</h2>
          <p>Bayline Roleplay was founded by Alexander on Easter Sunday, April 9, 2023. Originally established as a Florida-based roleplay community, Bayline returned in 2026 following an eight-month closure, establishing its new home in San Antonio, Texas.</p>
        </div>
      </div>
      <div className="about-section">
        <span className="about-number">02 / FOUNDER & LEADERSHIP</span>
        <div><h2>Our Founder & Leadership</h2>
          <p>Under the leadership of our Founder and CEO, Alexander, Bayline emphasizes organizational excellence, accountability, professional development, and opportunity.</p>
          <p>Our leadership philosophy is centered on developing future leaders, establishing clear expectations, and providing every member with an opportunity to succeed.</p>
        </div>
      </div>
      <div className="about-section">
        <span className="about-number">03 / ORGANIZATION</span>
        <div><h2>Our Organizational Structure</h2>
          <p>Bayline operates through a structured chain of command, executive offices, specialized divisions, and dedicated staff teams.</p>
          <p>Our Community Constitution and official policies establish the foundation for fairness, consistency, and accountability.</p>
          <button className="text-btn" onClick={() => go('Rules & SOPs')}>Explore rules & policies <ArrowUpRight size={15}/></button>
        </div>
      </div>
      <div className="about-section">
        <span className="about-number">04 / OPPORTUNITY</span>
        <div><h2>Staff Positions & Opportunities</h2>
          <p>We encourage members to pursue leadership opportunities, develop new skills, and contribute to the continued success of our community.</p>
          <div className="about-callout"><b>Interested in joining our staff team?</b><p>View official staff positions and responsibilities, then open a support ticket through our Discord to express your interest.</p><button className="btn primary" onClick={openDiscord}>Visit our Discord <ArrowUpRight size={16}/></button></div>
        </div>
      </div>
      <div className="about-section">
        <span className="about-number">05 / OUR COMMITMENT</span>
        <div><h2>Our Commitment to You</h2>
          <p>Bayline is more than a roleplay community. We strive to create an environment where individuals can grow personally and professionally, build meaningful relationships, and discover their leadership potential.</p>
        </div>
      </div>
      <div className="about-motto"><span className="eyebrow">THE BAYLINE STANDARD</span><h2>EXPECT EXCELLENCE, ALWAYS.</h2><p>RESULTS NOT EXCUSES.</p><div className="about-welcome">WELCOME TO TEXAS. <em>WELCOME TO BAYLINE.</em></div><small>BAYLINE ROLEPLAY | OFFICE OF THE FOUNDER | ESTABLISHED 2023</small></div>
    </section>
  </div>;

  const Departments = () => <><PageTitle eyebrow="SERVE YOUR STORY" title="Departments" desc="Explore the paths available within Bayline RP. Department availability and recruitment status are announced in Discord."/><div className="grid two">{departments.map(d => <div className="department-card" key={d.code}><div className="dept-top"><span className="card-icon"><d.icon size={23}/></span><span className="dept-code">{d.code}</span></div><h2>{d.name}</h2><p>{d.detail}</p><button className="text-btn" onClick={() => go('Applications')}>Application information <ArrowUpRight size={15}/></button></div>)}</div></>;

  const Applications = () => <><PageTitle eyebrow="JOIN THE COMMUNITY" title="Applications" desc="Begin with a whitelist application. Department applications may require an accepted whitelist and additional training."/><div className="grid two"><Card icon={Users} title="Whitelist application" text="Request access to Bayline RP and tell us about your character and roleplay approach." action="Whitelist Application"/><Card icon={BriefcaseBusiness} title="Department application" text="Apply for a role within one of our community departments." action="Department Application"/></div><div className="notice"><CircleHelp size={20}/><div><b>Applications are handled through Discord.</b><p>Use the community Discord for the official application process. This starter website does not yet submit or store applications.</p><button className="text-btn" onClick={openDiscord}>Open Discord <ArrowUpRight size={15}/></button></div></div></>;

  const FormPage = ({ type }) => {
    const isAppeal = type === 'Ban Appeal';
    const data = isAppeal ? appeal : application;
    const setData = isAppeal ? setAppeal : setApplication;
    return <><PageTitle eyebrow="COMMUNITY PORTAL" title={type} desc={isAppeal ? 'Provide accurate information so staff can review your appeal.' : 'Share a little about yourself and where you would like to contribute.'}/><form className="form-card" onSubmit={e => { e.preventDefault(); alert('This is a front-end preview. Connect a secure backend or Discord application workflow before collecting submissions.'); }}><label>Character / display name<input required value={data.name} onChange={e=>setData({...data,name:e.target.value})}/></label><label>Discord username<input required value={data.discord} onChange={e=>setData({...data,discord:e.target.value})}/></label>{isAppeal ? <><label>Ban / case reference<input value={data.id} onChange={e=>setData({...data,id:e.target.value})}/></label><label>Explain your appeal<textarea required rows="6" value={data.details} onChange={e=>setData({...data,details:e.target.value})}/></label></> : <><label>Department<select value={data.department} onChange={e=>setData({...data,department:e.target.value})}>{departments.map(d=><option key={d.code}>{d.name}</option>)}</select></label><label>Relevant experience / why Bayline?<textarea rows="6" value={data.experience} onChange={e=>setData({...data,experience:e.target.value})}/></label></>}<button className="btn primary" type="submit">Preview submission <ArrowUpRight size={17}/></button><p className="form-note">Demo only — no information is transmitted or saved.</p></form></>;
  };

  const Rules = () => <><PageTitle eyebrow="KNOW THE STANDARD" title="Rules & SOPs" desc="Clear expectations help protect the quality of roleplay for everyone."/><div className="resource-list">{['Community rules','Roleplay standards','Department SOPs','Communications and radio policy','Staff and moderation policy'].map((x,i)=><div className="resource-row" key={x}><span className="resource-number">0{i+1}</span><div><b>{x}</b><small>Official document • Publish final version before launch</small></div><span className="coming">COMING SOON</span></div>)}</div><div className="notice"><BookOpen size={20}/><div><b>Official documents belong in Discord or the Resources area.</b><p>Replace these placeholders with approved, current Bayline RP policies.</p></div></div></>;

  const Resources = () => <><PageTitle eyebrow="DOCUMENT CENTER" title="Resources" desc="A central place for community documents, guides, and approved downloads."/><div className="resource-list">{resources.map((r,i)=><div className="resource-row" key={r[0]}><span className="resource-number">0{i+1}</span><div><b>{r[0]}</b><small>{r[1]}</small></div><span className="file-type">{r[2]}</span><button className="icon-btn" title="Download not configured"><Download size={18}/></button></div>)}</div><div className="notice"><ShieldAlert size={20}/><div><b>File storage is not connected yet.</b><p>We will add private admin uploads and controlled public downloads using secure cloud storage. Do not upload private staff or player information to a public folder.</p></div></div></>;

  const News = () => <><PageTitle eyebrow="WHAT'S HAPPENING" title="Community news" desc="Announcements, server updates, events, and community highlights."/><div className="empty-state"><Newspaper size={34}/><h2>Newsroom opening soon</h2><p>Connect a news feed or admin publishing workflow to post official Bayline updates here.</p></div></>;
  const Staff = () => <><PageTitle eyebrow="THE PEOPLE BEHIND THE CITY" title="Staff directory" desc="Meet the team responsible for community support, moderation, and server operations."/><div className="empty-state"><Users size={34}/><h2>Staff directory coming soon</h2><p>Add approved staff display names, roles, and optional profile information here. Avoid publishing private contact details.</p></div></>;
  const Support = () => <><PageTitle eyebrow="KEEP THE COMMUNITY MOVING" title="Support Bayline" desc="Supporter contributions may help with server hosting and community costs. Any perks and terms must be clearly disclosed."/><div className="support-card"><span className="card-icon"><HeartHandshake size={25}/></span><h2>Community support</h2><p>Donation options are not active yet. Before accepting payments, publish transparent terms, refund policy, and any supporter benefits. Never promise in-game advantages that conflict with your server rules or platform requirements.</p><button className="btn primary" onClick={openDiscord}>Ask about supporting <ArrowUpRight size={17}/></button></div></>;
  const Status = () => <><PageTitle eyebrow="LIVE CONNECTION" title="Server status" desc="Live player counts and connection health will appear here once the server status endpoint is configured."/><div className="status-detail"><div className="status-main"><span className="status-indicator"/><div><b>STATUS INTEGRATION NOT CONFIGURED</b><small>Add a safe public status API endpoint to enable live data.</small></div></div><div className="grid three"><div className="metric"><small>PLAYERS ONLINE</small><b>—</b></div><div className="metric"><small>MAX PLAYERS</small><b>—</b></div><div className="metric"><small>SERVER PING</small><b>—</b></div></div><button className="btn primary" onClick={openDiscord}>Check Discord for updates <ArrowUpRight size={17}/></button></div></>;

  const pageContent = {
    Home: <Home/>, About: <About/>, Departments: <Departments/>, Applications: <Applications/>,
    'Rules & SOPs': <Rules/>, Resources: <Resources/>, News: <News/>, Staff: <Staff/>,
    Support: <Support/>, 'Server Status': <Status/>,
    'Whitelist Application': <FormPage type="Whitelist Application"/>,
    'Department Application': <FormPage type="Department Application"/>,
    'Ban Appeals': <FormPage type="Ban Appeal"/>
  };

  return <div className="app">
    <div className="topline"><div className="wrap topline-inner"><span><Zap size={13}/> EXPECT EXCELLENCE, ALWAYS.</span><button onClick={openDiscord}>JOIN THE DISCORD <ArrowUpRight size={13}/></button></div></div>
    <header className="header"><div className="wrap header-inner"><button className="brand" onClick={()=>go('Home')}><img className="brand-logo" src="/assets/bayline-logo.png" alt="Bayline RP"/></button><button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)}>{mobileOpen?<X/>:<Menu/>}</button><nav className={mobileOpen?'nav open':'nav'}>{nav.map(n=><button key={n} className={page===n?'active':''} onClick={()=>go(n)}>{n}</button>)}<button className="nav-join" onClick={openDiscord}>JOIN <ArrowUpRight size={14}/></button></nav></div></header>
    <main>{pageContent[page] || <Home/>}</main>
    <footer className="footer"><div className="wrap footer-top"><div><button className="brand footer-brand" onClick={()=>go('Home')}><img className="brand-logo" src="/assets/bayline-logo.png" alt="Bayline RP"/></button><p>Serious roleplay. Community first.</p></div><div className="footer-links"><div><b>COMMUNITY</b>{['About','Departments','Applications','Rules & SOPs','News'].map(n=><button key={n} onClick={()=>go(n)}>{n}</button>)}</div><div><b>RESOURCES</b>{['Resources','Staff','Support','Server Status'].map(n=><button key={n} onClick={()=>go(n)}>{n}</button>)}</div></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Bayline RP. All rights reserved.</span><span>Not affiliated with Rockstar Games or Take-Two Interactive.</span></div></footer>
  </div>;
}

export default App;