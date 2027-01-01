import React, { useState, useEffect } from 'react';
import { Amplify } from 'aws-amplify';
import {
  signIn,
  signOut,
  getCurrentUser
} from 'aws-amplify/auth';

import {
  getMyMemberProfile,
  registerMember,
  getAdminMembers,
  updateAdminMember
} from './api';

if (import.meta.env.DEV) {
  window.testBaylineAdmin = getAdminMembers;
}

import {
  Activity, ArrowUpRight, BookOpen, BriefcaseBusiness,
  ChevronRight, CircleHelp, Download, FileText,
  HeartHandshake, Menu, Newspaper, Radio, Shield,
  ShieldAlert, Users, X, Zap
} from 'lucide-react';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: 'us-east-2_CvIfxfgzi',
      userPoolClientId: '7e59btmqqpt7b5la3vh2vhj9ts',

      loginWith: {
        email: true,
        username: true,

        oauth: {
          domain: 'us-east-2cvifxfgzi.auth.us-east-2.amazoncognito.com',
          scopes: ['openid', 'email', 'phone'],
          redirectSignIn: ['https://bayline-rp.com'],
          redirectSignOut: ['https://bayline-rp.com'],
          responseType: 'code'
        }
      }
    }
  }
});

const DISCORD_URL = 'https://discord.gg/baylinerp';
const SERVER_CONNECT = 'fivem://connect/YOUR_SERVER_ENDPOINT';
const SERVER_STATUS_URL = '';

const COGNITO_DOMAIN =
  'https://us-east-2cvifxfgzi.auth.us-east-2.amazoncognito.com';

const COGNITO_CLIENT_ID = '7e59btmqqpt7b5la3vh2vhj9ts';
const WEBSITE_URL = 'https://bayline-rp.com';

const nav = [
  'Home', 'About', 'Departments', 'Applications',
  'Rules & SOPs', 'Resources', 'News', 'Staff', 'Support'
];

const departments = [
  {
    name: 'Law Enforcement',
    code: 'LEO',
    detail: 'Patrol, investigations, traffic enforcement, and public safety.',
    icon: Shield
  },
  {
    name: 'Fire & Rescue',
    code: 'FIRE',
    detail: 'Fire suppression, rescue operations, and coordinated incident response.',
    icon: Activity
  },
  {
    name: 'Emergency Medical Services',
    code: 'EMS',
    detail: 'Patient care, medical transport, and scene-based medical roleplay.',
    icon: HeartHandshake
  },
  {
    name: 'Civilian Operations',
    code: 'CIV',
    detail: 'Build stories, businesses, and meaningful civilian experiences.',
    icon: Users
  }
];

const resources = [
  ['Community Rulebook', 'Core expectations, conduct, and roleplay standards.', 'PDF'],
  ['Law Enforcement SOP', 'Operational guidance for approved department members.', 'PDF'],
  ['Fire & EMS SOP', 'Response procedures and department expectations.', 'PDF'],
  ['Communications Guide', 'Radio etiquette, phonetics, and dispatch standards.', 'PDF']
];

function DiscordIcon() {
  return (
    <svg
      viewBox="0 0 127.14 96.36"
      width="23"
      height="23"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.95 97.68 97.68 0 0 0-29.08 0A72.37 72.37 0 0 0 45.67 0 105.89 105.89 0 0 0 19.4 8.09C2.79 32.8-1.71 56.9.54 80.66a105.73 105.73 0 0 0 32.16 16.27 77.7 77.7 0 0 0 6.9-11.18 68.42 68.42 0 0 1-10.86-5.18c.91-.66 1.8-1.34 2.66-2.05a75.76 75.76 0 0 0 64.45 0c.87.71 1.76 1.39 2.66 2.05a68.68 68.68 0 0 1-10.88 5.19 77 77 0 0 0 6.9 11.17 105.25 105.25 0 0 0 32.18-16.26c2.64-27.56-4.5-51.43-19.01-72.59ZM42.45 65.69c-6.27 0-11.45-5.73-11.45-12.79s5.04-12.85 11.45-12.85S53.96 45.78 53.9 52.9c-.05 7.06-5.04 12.79-11.45 12.79Zm42.24 0c-6.27 0-11.45-5.73-11.45-12.79s5.04-12.85 11.45-12.85S96.2 45.78 96.14 52.9c-.05 7.06-5.04 12.79-11.45 12.79Z"/>
    </svg>
  );
}

function App() {
  const [page, setPage] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [appeal, setAppeal] = useState({
    name: '', discord: '', id: '', details: ''
  });

  const [application, setApplication] = useState({
    name: '', discord: '', department: 'Law Enforcement', experience: ''
  });

  const [loginOpen, setLoginOpen] = useState(false);
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [memberProfile, setMemberProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [adminMembers, setAdminMembers] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminSearch, setAdminSearch] = useState('');
  

  const go = (name) => {
    setPage(name);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDiscord = () => {
    window.open(DISCORD_URL, '_blank', 'noopener,noreferrer');
  };

const loadMemberProfile = async () => {
  console.log('Loading Bayline member profile...');
  setProfileLoading(true);

  try {
    let result = await getMyMemberProfile();
    console.log('Member profile API result:', result);

    // New authenticated accounts receive Applicant status only.
    if (!result.member) {
      result = await registerMember();
    }

    setMemberProfile(result.member);
    return result.member;

  } catch (error) {
    console.error('Member profile error:', error);
    throw error;

  } finally {
    setProfileLoading(false);
  }
};

useEffect(() => {
  const initializeAccount = async () => {
    setLoginLoading(true);

    try {
      const user = await getCurrentUser();

      setCurrentUser(user);
      setLoginOpen(false);
      setLoginError('');

      try {
        await loadMemberProfile();
      } catch (profileError) {
        console.error(
          'Unable to restore member profile:',
          profileError
        );

        setMemberProfile(null);
      }

    } catch (authError) {
      console.log(
        'No authenticated session:',
        authError
      );

      setCurrentUser(null);
      setMemberProfile(null);

    } finally {
      setLoginLoading(false);
    }
  };

  initializeAccount();
}, []);

const handleLogin = async (e) => {
  e.preventDefault();
  setLoginError('');
  setLoginLoading(true);

  try {
    let user;

    // Check whether Cognito already has an active session.
    try {
      user = await getCurrentUser();
    } catch {
      user = null;
    }

    // Only sign in if no active session exists.
    if (!user) {
      const result = await signIn({
        username: loginIdentifier.trim(),
        password: loginPassword
      });

      if (!result.isSignedIn) {
        setLoginError(
          'Additional verification is required.'
        );
        return;
      }

      user = await getCurrentUser();
    }

    setCurrentUser(user);
    setLoginPassword('');
    setLoginIdentifier('');
    setLoginOpen(false);

    // Load the member profile separately.
    try {
      await loadMemberProfile();
    } catch (profileError) {
      console.error('Member profile error:', profileError);
      setMemberProfile(null);
    }

  } catch (error) {
    console.error('Login error:', error);

    setLoginError(
      error.message || 'Unable to sign in.'
    );

  } finally {
    setLoginLoading(false);
  }
};

const handleLogout = async () => {
  try {
    await signOut();

    setCurrentUser(null);
    setMemberProfile(null);
    setLoginPassword('');
    setLoginIdentifier('');
    setLoginError('');
    setLoginOpen(false);

  } catch (error) {
    setLoginError('Unable to sign out. Please try again.');
  }
};
const isWebsiteAdmin =
  memberProfile?.roles?.includes('Founder/CEO') ||
  memberProfile?.roles?.includes('Website Administrator');

const loadAdminMembers = async () => {
  setAdminLoading(true);
  setAdminError('');

  try {
    const result = await getAdminMembers();
    setAdminMembers(result.members || []);
  } catch (error) {
    console.error('Admin member loading error:', error);
    setAdminError(error.message || 'Unable to load member accounts.');
  } finally {
    setAdminLoading(false);
  }
};
  const handleSignUp = () => {
    const signupUrl =
      `${COGNITO_DOMAIN}/signup` +
      `?client_id=${COGNITO_CLIENT_ID}` +
      '&response_type=code' +
      '&scope=openid+email+phone' +
      `&redirect_uri=${encodeURIComponent(WEBSITE_URL)}`;

    window.location.assign(signupUrl);
  };

  const PageTitle = ({ eyebrow, title, desc }) => (
    <div className="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );

  const Card = ({ icon: Icon, title, text, action, onClick }) => (
    <button className="info-card" onClick={onClick || (() => go(action))}>
      <span className="card-icon"><Icon size={22}/></span>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="card-link">
        Explore <ArrowUpRight size={15}/>
      </span>
    </button>
  );

  const Home = () => (
    <>
      <section className="hero">
        <div className="hero-shade"/>
        <div className="hero-content wrap">
          <div className="eyebrow">
            <span className="live-dot"/> SERIOUS ROLEPLAY • COMMUNITY FIRST
          </div>

          <h1>EXPECT EXCELLENCE.<br/><em>ALWAYS.</em></h1>

          <p>
            Welcome to Bayline Roleplay. A San Antonio, Texas-based FiveM
            community built on professionalism, integrity, accountability,
            and immersive serious roleplay.
          </p>

          <div className="hero-actions">
            <button className="btn primary" onClick={openDiscord}>
              Join our Discord <ArrowUpRight size={17}/>
            </button>
            <button className="btn ghost" onClick={() => go('Applications')}>
              Apply to join <ChevronRight size={17}/>
            </button>
          </div>

          <div className="hero-foot">
            <span><Shield size={15}/> Structured serious RP</span>
            <span><Users size={15}/> Community driven</span>
            <span><Radio size={15}/> FiveM platform</span>
          </div>
        </div>

        <div className="hero-tag">
          EST. 2023 <b>/</b> BAYLINE ROLEPLAY
        </div>
      </section>

      <section className="status-strip wrap">
        <div className="status-main">
          <span className="status-indicator"/>
          <div>
            <b>SERVER STATUS</b>
            <small>
              {SERVER_STATUS_URL
                ? 'Status endpoint configured'
                : 'Status integration coming soon'}
            </small>
          </div>
        </div>

        <div className="status-stat">
          <small>PLAYERS</small>
          <b>— <span>/ —</span></b>
        </div>

        <div className="status-stat">
          <small>QUEUE</small>
          <b>—</b>
        </div>

        <button className="text-btn" onClick={() => go('Server Status')}>
          View status <ArrowUpRight size={15}/>
        </button>
      </section>

      <section className="section wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE BAYLINE EXPERIENCE</span>
            <h2>Find your place<br/>in the city.</h2>
          </div>

          <p>
            Bayline RP is built around immersive storytelling, consistent
            standards, and a community that respects the experience.
          </p>
        </div>

        <div className="grid four">
          <Card icon={Shield} title="Departments"
            text="Explore public safety and civilian career paths."
            action="Departments"/>

          <Card icon={FileText} title="Applications"
            text="Start your whitelist or department application."
            action="Applications"/>

          <Card icon={BookOpen} title="Rules & SOPs"
            text="Understand the standards that guide our city."
            action="Rules & SOPs"/>

          <Card icon={Newspaper} title="Community news"
            text="Read announcements, updates, and events."
            action="News"/>
        </div>
      </section>

      <section className="feature-band">
        <div className="wrap feature-inner">
          <div>
            <span className="eyebrow">READY TO GET STARTED?</span>
            <h2>It starts with<br/><em>your first step.</em></h2>
            <p>
              Join the Discord, read the community rules, and submit your
              whitelist application.
            </p>
            <button className="btn primary" onClick={openDiscord}>
              Enter the community <ArrowUpRight size={17}/>
            </button>
          </div>

          <div className="feature-mark">
            <span>BR</span>
            <b>BAYLINE<br/>ROLEPLAY</b>
          </div>
        </div>
      </section>
    </>
  );

  const About = () => (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-shade"/>
        <div className="wrap about-hero-content">
          <span className="eyebrow">OFFICE OF THE FOUNDER</span>
          <h1>BUILT ON<br/><em>EXCELLENCE.</em></h1>
          <p>
            Welcome to Bayline Roleplay, a community founded upon
            professionalism, integrity, accountability, and immersive roleplay.
          </p>
          <div className="about-meta">
            <span>SAN ANTONIO, TEXAS</span>
            <b>•</b>
            <span>ESTABLISHED APRIL 9, 2023</span>
          </div>
        </div>
      </section>

      <section className="wrap about-content">
        <div className="about-lead">
          <span className="eyebrow">WHO WE ARE</span>
          <h2>MORE THAN A<br/><em>ROLEPLAY COMMUNITY.</em></h2>
          <p>
            Bayline is built around people, purpose, and the pursuit of
            excellence. We aim to provide an immersive environment where
            members can develop their skills, take on responsibility, and
            create meaningful stories together.
          </p>
        </div>

        <div className="about-section">
          <span className="about-number">01 / OUR HISTORY</span>
          <div>
            <h2>Our History</h2>
            <p>
              Bayline Roleplay was founded by Alexander on Easter Sunday,
              April 9, 2023. Originally established as a Florida-based
              roleplay community, Bayline returned in 2026 following an
              eight-month closure, establishing its new home in San Antonio,
              Texas.
            </p>
          </div>
        </div>

        <div className="about-section">
          <span className="about-number">02 / FOUNDER & LEADERSHIP</span>
          <div>
            <h2>Our Founder & Leadership</h2>
            <p>
              Under the leadership of our Founder and CEO, Alexander,
              Bayline emphasizes organizational excellence, accountability,
              professional development, and opportunity.
            </p>
            <p>
              Our leadership philosophy is centered on developing future
              leaders, establishing clear expectations, and providing every
              member with an opportunity to succeed.
            </p>
          </div>
        </div>

        <div className="about-section">
          <span className="about-number">03 / ORGANIZATION</span>
          <div>
            <h2>Our Organizational Structure</h2>
            <p>
              Bayline operates through a structured chain of command,
              executive offices, specialized divisions, and dedicated staff
              teams.
            </p>
            <p>
              Our Community Constitution and official policies establish
              the foundation for fairness, consistency, and accountability.
            </p>
            <button className="text-btn" onClick={() => go('Rules & SOPs')}>
              Explore rules & policies <ArrowUpRight size={15}/>
            </button>
          </div>
        </div>

        <div className="about-section">
          <span className="about-number">04 / OPPORTUNITY</span>
          <div>
            <h2>Staff Positions & Opportunities</h2>
            <p>
              We encourage members to pursue leadership opportunities,
              develop new skills, and contribute to the continued success
              of our community.
            </p>
            <div className="about-callout">
              <b>Interested in joining our staff team?</b>
              <p>
                View official staff positions and responsibilities, then
                open a support ticket through our Discord to express your
                interest.
              </p>
              <button className="btn primary" onClick={openDiscord}>
                Visit our Discord <ArrowUpRight size={16}/>
              </button>
            </div>
          </div>
        </div>

        <div className="about-section">
          <span className="about-number">05 / OUR COMMITMENT</span>
          <div>
            <h2>Our Commitment to You</h2>
            <p>
              Bayline is more than a roleplay community. We strive to create
              an environment where individuals can grow personally and
              professionally, build meaningful relationships, and discover
              their leadership potential.
            </p>
          </div>
        </div>

        <div className="about-motto">
          <span className="eyebrow">THE BAYLINE STANDARD</span>
          <h2>EXPECT EXCELLENCE, ALWAYS.</h2>
          <p>RESULTS NOT EXCUSES.</p>
          <div className="about-welcome">
            WELCOME TO TEXAS. <em>WELCOME TO BAYLINE.</em>
          </div>
          <small>
            BAYLINE ROLEPLAY | OFFICE OF THE FOUNDER | ESTABLISHED 2023
          </small>
        </div>
      </section>
    </div>
  );

  const Departments = () => (
    <>
      <PageTitle
        eyebrow="SERVE YOUR STORY"
        title="Departments"
        desc="Explore the paths available within Bayline RP. Department availability and recruitment status are announced in Discord."
      />

      <div className="grid two">
        {departments.map(d => (
          <div className="department-card" key={d.code}>
            <div className="dept-top">
              <span className="card-icon"><d.icon size={23}/></span>
              <span className="dept-code">{d.code}</span>
            </div>
            <h2>{d.name}</h2>
            <p>{d.detail}</p>
            <button className="text-btn" onClick={() => go('Applications')}>
              Application information <ArrowUpRight size={15}/>
            </button>
          </div>
        ))}
      </div>
    </>
  );

  const Applications = () => (
    <>
      <PageTitle
        eyebrow="JOIN THE COMMUNITY"
        title="Applications"
        desc="Begin with a whitelist application. Department applications may require an accepted whitelist and additional training."
      />

      <div className="grid two">
        <Card icon={Users} title="Whitelist application"
          text="Request access to Bayline RP and tell us about your character and roleplay approach."
          action="Whitelist Application"/>

        <Card icon={BriefcaseBusiness} title="Department application"
          text="Apply for a role within one of our community departments."
          action="Department Application"/>
      </div>

      <div className="notice">
        <CircleHelp size={20}/>
        <div>
          <b>Applications are handled through Discord.</b>
          <p>
            Use the community Discord for the official application process.
            This starter website does not yet submit or store applications.
          </p>
          <button className="text-btn" onClick={openDiscord}>
            Open Discord <ArrowUpRight size={15}/>
          </button>
        </div>
      </div>
    </>
  );

  const FormPage = ({ type }) => {
    const isAppeal = type === 'Ban Appeal';
    const data = isAppeal ? appeal : application;
    const setData = isAppeal ? setAppeal : setApplication;

    return (
      <>
        <PageTitle
          eyebrow="COMMUNITY PORTAL"
          title={type}
          desc={isAppeal
            ? 'Provide accurate information so staff can review your appeal.'
            : 'Share a little about yourself and where you would like to contribute.'}
        />

        <form
          className="form-card"
          onSubmit={e => {
            e.preventDefault();
            alert(
              'This is a front-end preview. Connect a secure backend or Discord application workflow before collecting submissions.'
            );
          }}
        >
          <label>
            Character / display name
            <input
              required
              value={data.name}
              onChange={e => setData({...data, name: e.target.value})}
            />
          </label>

          <label>
            Discord username
            <input
              required
              value={data.discord}
              onChange={e => setData({...data, discord: e.target.value})}
            />
          </label>

          {isAppeal ? (
            <>
              <label>
                Ban / case reference
                <input
                  value={data.id}
                  onChange={e => setData({...data, id: e.target.value})}
                />
              </label>

              <label>
                Explain your appeal
                <textarea
                  required
                  rows="6"
                  value={data.details}
                  onChange={e => setData({...data, details: e.target.value})}
                />
              </label>
            </>
          ) : (
            <>
              <label>
                Department
                <select
                  value={data.department}
                  onChange={e => setData({...data, department: e.target.value})}
                >
                  {departments.map(d => (
                    <option key={d.code}>{d.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Relevant experience / why Bayline?
                <textarea
                  rows="6"
                  value={data.experience}
                  onChange={e => setData({...data, experience: e.target.value})}
                />
              </label>
            </>
          )}

          <button className="btn primary" type="submit">
            Preview submission <ArrowUpRight size={17}/>
          </button>
          <p className="form-note">
            Demo only — no information is transmitted or saved.
          </p>
        </form>
      </>
    );
  };

  const Rules = () => (
    <>
      <PageTitle
        eyebrow="KNOW THE STANDARD"
        title="Rules & SOPs"
        desc="Clear expectations help protect the quality of roleplay for everyone."
      />

      <div className="resource-list">
        {[
          'Community rules',
          'Roleplay standards',
          'Department SOPs',
          'Communications and radio policy',
          'Staff and moderation policy'
        ].map((x, i) => (
          <div className="resource-row" key={x}>
            <span className="resource-number">0{i + 1}</span>
            <div>
              <b>{x}</b>
              <small>Official document • Publish final version before launch</small>
            </div>
            <span className="coming">COMING SOON</span>
          </div>
        ))}
      </div>

      <div className="notice">
        <BookOpen size={20}/>
        <div>
          <b>Official documents belong in Discord or the Resources area.</b>
          <p>
            Replace these placeholders with approved, current Bayline RP policies.
          </p>
        </div>
      </div>
    </>
  );

  const Resources = () => (
    <>
      <PageTitle
        eyebrow="DOCUMENT CENTER"
        title="Resources"
        desc="A central place for community documents, guides, and approved downloads."
      />

      <div className="resource-list">
        {resources.map((r, i) => (
          <div className="resource-row" key={r[0]}>
            <span className="resource-number">0{i + 1}</span>
            <div>
              <b>{r[0]}</b>
              <small>{r[1]}</small>
            </div>
            <span className="file-type">{r[2]}</span>
            <button className="icon-btn" title="Download not configured">
              <Download size={18}/>
            </button>
          </div>
        ))}
      </div>

      <div className="notice">
        <ShieldAlert size={20}/>
        <div>
          <b>File storage is not connected yet.</b>
          <p>
            We will add private admin uploads and controlled public downloads
            using secure cloud storage. Do not upload private staff or player
            information to a public folder.
          </p>
        </div>
      </div>
    </>
  );

  const News = () => (
    <>
      <PageTitle
        eyebrow="WHAT'S HAPPENING"
        title="Community news"
        desc="Announcements, server updates, events, and community highlights."
      />
      <div className="empty-state">
        <Newspaper size={34}/>
        <h2>Newsroom opening soon</h2>
        <p>
          Connect a news feed or admin publishing workflow to post official
          Bayline updates here.
        </p>
      </div>
    </>
  );

  const Staff = () => (
    <>
      <PageTitle
        eyebrow="THE PEOPLE BEHIND THE CITY"
        title="Staff directory"
        desc="Meet the team responsible for community support, moderation, and server operations."
      />
      <div className="empty-state">
        <Users size={34}/>
        <h2>Staff directory coming soon</h2>
        <p>
          Add approved staff display names, roles, and optional profile
          information here. Avoid publishing private contact details.
        </p>
      </div>
    </>
  );

  const Support = () => (
    <>
      <PageTitle
        eyebrow="KEEP THE COMMUNITY MOVING"
        title="Support Bayline"
        desc="Supporter contributions may help with server hosting and community costs. Any perks and terms must be clearly disclosed."
      />

      <div className="support-card">
        <span className="card-icon"><HeartHandshake size={25}/></span>
        <h2>Community support</h2>
        <p>
          Donation options are not active yet. Before accepting payments,
          publish transparent terms, refund policy, and any supporter
          benefits. Never promise in-game advantages that conflict with
          your server rules or platform requirements.
        </p>
        <button className="btn primary" onClick={openDiscord}>
          Ask about supporting <ArrowUpRight size={17}/>
        </button>
      </div>
    </>
  );

  const Status = () => (
    <>
      <PageTitle
        eyebrow="LIVE CONNECTION"
        title="Server status"
        desc="Live player counts and connection health will appear here once the server status endpoint is configured."
      />

      <div className="status-detail">
        <div className="status-main">
          <span className="status-indicator"/>
          <div>
            <b>STATUS INTEGRATION NOT CONFIGURED</b>
            <small>Add a safe public status API endpoint to enable live data.</small>
          </div>
        </div>

        <div className="grid three">
          <div className="metric">
            <small>PLAYERS ONLINE</small>
            <b>—</b>
          </div>
          <div className="metric">
            <small>MAX PLAYERS</small>
            <b>—</b>
          </div>
          <div className="metric">
            <small>SERVER PING</small>
            <b>—</b>
          </div>
        </div>

        <button className="btn primary" onClick={openDiscord}>
          Check Discord for updates <ArrowUpRight size={17}/>
        </button>
      </div>
    </>
  );

const AdminMembers = () => {
  const [editingMembers, setEditingMembers] = useState({});
  const [savingMember, setSavingMember] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const statuses = [
    'Applicant',
    'Approved Member',
    'Suspended',
    'Rejected',
    'Revoked'
  ];

  const availableRoles = [
    'Applicant',
    'Founder/CEO',
    'Website Administrator',
    'Forum Moderator',
    'Rank Manager',
    'User Manager',
    'Department Manager'
  ];

  const availableDepartments = [
    'LEO',
    'FIRE',
    'EMS',
    'CIV'
  ];

  const filteredMembers = adminMembers.filter(member => {
    const search = adminSearch.toLowerCase();

    return (
      (member.username || '').toLowerCase().includes(search) ||
      (member.email || '').toLowerCase().includes(search) ||
      (member.status || '').toLowerCase().includes(search)
    );
  });

  const getEditingValues = member => (
    editingMembers[member.userId] || {
      status: member.status || 'Applicant',
      roles: member.roles || ['Applicant'],
      departments: member.departments || [],
      rank: member.rank || ''
    }
  );

  const updateEditingValues = (member, field, value) => {
    setEditingMembers(previous => ({
      ...previous,
      [member.userId]: {
        ...getEditingValues(member),
        [field]: value
      }
    }));
  };

  const toggleArrayValue = (member, field, value) => {
    const current = getEditingValues(member)[field] || [];

    const updated = current.includes(value)
      ? current.filter(item => item !== value)
      : [...current.filter(item => item !== 'Applicant'), value];

    updateEditingValues(member, field, updated);
  };

  const saveMember = async member => {
    setSavingMember(member.userId);
    setSaveMessage('');
    setSaveError('');

    try {
      const values = getEditingValues(member);

      await updateAdminMember(member.userId, {
        status: values.status,
        roles: values.roles,
        departments: values.departments,
        rank: values.rank.trim() || null
      });

      setSaveMessage(
        `Successfully updated ${member.username || member.email || 'member'}.`
      );

      setEditingMembers(previous => {
        const updated = { ...previous };
        delete updated[member.userId];
        return updated;
      });

      await loadAdminMembers();

    } catch (error) {
      console.error('Member update error:', error);
      setSaveError(error.message || 'Unable to update member.');
    } finally {
      setSavingMember('');
    }
  };

  if (!isWebsiteAdmin) {
    return (
      <div className="empty-state">
        <ShieldAlert size={34}/>
        <h2>Access Restricted</h2>
        <p>You do not have permission to access website administration.</p>
      </div>
    );
  }

  return (
    <>
      <PageTitle
        eyebrow="EXECUTIVE ADMINISTRATION"
        title="Member Management"
        desc="Review accounts, approve applicants, assign roles, manage departments, and maintain membership records."
      />

      <div className="form-card">
        <div className="section-heading">
          <div>
            <h2>Registered Accounts</h2>
            <p>{adminMembers.length} account(s) found</p>
          </div>

          <button
            className="btn primary"
            onClick={loadAdminMembers}
            disabled={adminLoading || savingMember !== ''}
          >
            {adminLoading ? 'LOADING...' : 'REFRESH ACCOUNTS'}
          </button>
        </div>

        <label>
          Search accounts
          <input
            type="search"
            placeholder="Username, email, or status..."
            value={adminSearch}
            onChange={e => setAdminSearch(e.target.value)}
          />
        </label>

        {adminError && (
          <div className="notice">
            <ShieldAlert size={20}/>
            <p>{adminError}</p>
          </div>
        )}

        {saveMessage && (
          <div className="notice">
            <p>{saveMessage}</p>
          </div>
        )}

        {saveError && (
          <div className="notice">
            <ShieldAlert size={20}/>
            <p>{saveError}</p>
          </div>
        )}

        {adminLoading && (
          <p>Loading member accounts...</p>
        )}

        {!adminLoading && filteredMembers.length === 0 && (
          <div className="empty-state">
            <Users size={30}/>
            <h2>No accounts found</h2>
            <p>Try another search or refresh the account list.</p>
          </div>
        )}

        <div className="resource-list">
          {filteredMembers.map(member => {
            const values = getEditingValues(member);
            const isSaving = savingMember === member.userId;

            return (
              <div
                className="resource-row"
                key={member.userId}
              >
                <span className="resource-number">
                  <Users size={20}/>
                </span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <b>{member.username || 'Unknown username'}</b>
                  <small>{member.email || 'No email available'}</small>
                  <small>User ID: {member.userId}</small>

                  <label>
                    Membership status
                    <select
                      value={values.status}
                      disabled={isSaving}
                      onChange={e =>
                        updateEditingValues(
                          member,
                          'status',
                          e.target.value
                        )
                      }
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Department rank
                    <input
                      type="text"
                      maxLength={100}
                      placeholder="Enter rank or leave blank"
                      value={values.rank}
                      disabled={isSaving}
                      onChange={e =>
                        updateEditingValues(
                          member,
                          'rank',
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <div style={{ marginTop: 14 }}>
                    <b>Website roles</b>

                    {availableRoles.map(role => (
                      <label
                        key={role}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 7
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={values.roles.includes(role)}
                          disabled={isSaving}
                          onChange={() =>
                            toggleArrayValue(
                              member,
                              'roles',
                              role
                            )
                          }
                        />
                        {role}
                      </label>
                    ))}
                  </div>

                  <div style={{ marginTop: 14 }}>
                    <b>Department assignments</b>

                    {availableDepartments.map(department => (
                      <label
                        key={department}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginTop: 7
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={values.departments.includes(department)}
                          disabled={isSaving}
                          onChange={() =>
                            toggleArrayValue(
                              member,
                              'departments',
                              department
                            )
                          }
                        />
                        {department}
                      </label>
                    ))}
                  </div>

                  <button
                    className="btn primary"
                    style={{ marginTop: 18 }}
                    disabled={isSaving || savingMember !== ''}
                    onClick={() => saveMember(member)}
                  >
                    {isSaving ? 'SAVING...' : 'SAVE MEMBER CHANGES'}
                  </button>
                </div>

                <span className="file-type">
                  {member.status || 'Unknown'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};


  const pageContent = {
    Home: <Home/>,
    'Admin Members': <AdminMembers/>,
    About: <About/>,
    Departments: <Departments/>,
    Applications: <Applications/>,
    'Rules & SOPs': <Rules/>,
    Resources: <Resources/>,
    News: <News/>,
    Staff: <Staff/>,
    Support: <Support/>,
    'Server Status': <Status/>,
    'Whitelist Application': <FormPage type="Whitelist Application"/>,
    'Department Application': <FormPage type="Department Application"/>,
    'Ban Appeals': <FormPage type="Ban Appeal"/>
  };

  return (
    <div className="app">

      <style>{`
        .member-login {
          position: relative;
          display: inline-flex;
          align-items: center;
        }

        .nav-login {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 11px 14px;
          background: #142b43;
          color: #fff;
          border: 1px solid rgba(255,255,255,.18);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
          white-space: nowrap;
        }

        .nav-login:hover {
          background: #1c4263;
        }

        .login-chevron {
          transition: transform .2s ease;
        }

        .login-chevron.open {
          transform: rotate(90deg);
        }

        .login-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 310px;
          box-sizing: border-box;
          padding: 24px;
          background: #101d2b;
          border: 1px solid rgba(255,255,255,.15);
          box-shadow: 0 15px 45px rgba(0,0,0,.45);
          z-index: 2000;
          color: #fff;
        }

        .login-dropdown h3 {
          margin: 0 0 7px;
          color: #fff;
          font-size: 20px;
        }

        .login-description {
          margin: 0 0 20px;
          color: #aebdca;
          font-size: 13px;
        }

        .login-dropdown form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .login-dropdown label {
          display: flex;
          flex-direction: column;
          gap: 7px;
          color: #dce5ed;
          font-size: 12px;
          font-weight: 700;
        }

        .login-dropdown input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px;
          background: #192c3e;
          border: 1px solid #35495c;
          color: #fff;
          outline: none;
          font-size: 14px;
        }

        .login-dropdown input:focus {
          border-color: #3999e8;
        }

        .login-submit,
        .login-signup {
          width: 100%;
          box-sizing: border-box;
          padding: 13px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .login-submit {
          background: #1677bd;
          color: white;
          border: none;
        }

        .login-submit:hover {
          background: #218bd4;
        }

        .login-submit:disabled {
          opacity: .6;
          cursor: wait;
        }

        .login-signup {
          background: transparent;
          border: 1px solid #398ac5;
          color: white;
        }

        .login-signup:hover {
          background: #183b59;
        }

        .login-divider {
          margin: 20px 0 12px;
          text-align: center;
          color: #8fa4b7;
          font-size: 10px;
          letter-spacing: 1.5px;
        }

        .login-error {
          margin: 0;
          color: #ff7777;
          font-size: 12px;
          line-height: 1.5;
        }

        .login-welcome {
          margin: 12px 0 18px;
          color: #aebdca;
          font-size: 13px;
          overflow-wrap: anywhere;
        }

        .login-account-status {
          margin: 12px 0;
          padding: 10px;
          background: #192c3e;
          border: 1px solid #35495c;
          font-size: 12px;
          color: #dce5ed;
        }

        .discord-icon-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          flex: 0 0 42px;
          color: #fff;
          background: #5865F2;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 9px;
          text-decoration: none;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease;
        }

        .discord-icon-button:hover {
          background: #4752C4;
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .member-login {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }

          .nav-login {
            width: 100%;
          }

          .login-dropdown {
            position: relative;
            top: 8px;
            right: auto;
            width: 100%;
            margin-bottom: 15px;
          }

          .discord-icon-button {
            align-self: flex-start;
            margin-top: 10px;
          }
        }
      `}</style>


      <header className="header">
        <div className="wrap header-inner">

          <button className="brand" onClick={() => go('Home')}>
            <img
              className="brand-logo"
              src="/assets/bayline-logo.png"
              alt="Bayline RP"
            />
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X/> : <Menu/>}
          </button>

          <nav className={mobileOpen ? 'nav open' : 'nav'}>

            {nav.map(n => (
              <button
                key={n}
                className={page === n ? 'active' : ''}
                onClick={() => go(n)}
              >
                {n}
              </button>
            ))}
            {isWebsiteAdmin && (
              <button
              className={page === 'Admin Members' ? 'active' : ''}
              onClick={() => {
                go('Admin Members');
                loadAdminMembers();
    }}
  >
    ADMINISTRATION
  </button>
)}

            <div className="member-login">
              <button
                className="nav-login"
                onClick={() => {
                  setLoginOpen(!loginOpen);
                  setLoginError('');
                }}
                aria-expanded={loginOpen}
              >
                {currentUser ? 'MY ACCOUNT' : 'LOGIN / SIGN UP'}
                <ChevronRight
                  size={14}
                  className={loginOpen ? 'login-chevron open' : 'login-chevron'}
                />
              </button>

              {loginOpen && (
                <div className="login-dropdown">

                  {currentUser ? (
                    <>
                      <h3>Member Account</h3>

                      <p className="login-welcome">
                        Signed in as {currentUser.username}
                      </p>

                      <div className="login-account-status">
                        Account authentication successful.
                        <br/>
                        Department membership and rank are assigned
                        separately by authorized Bayline leadership.
                      </div>

                      <button
                        className="login-submit"
                        onClick={handleLogout}
                      >
                        SIGN OUT
                      </button>
                    </>
                  ) : (
                    <>
                      <h3>Member Login</h3>

                      <p className="login-description">
                        Access your Bayline RP account.
                      </p>

                      <form onSubmit={handleLogin}>
                        <label>
                          Email / Username
                          <input
                            type="text"
                            autoComplete="username"
                            placeholder="Enter email or username"
                            value={loginIdentifier}
                            onChange={e => setLoginIdentifier(e.target.value)}
                            required
                          />
                        </label>

                        <label>
                          Password
                          <input
                            type="password"
                            autoComplete="current-password"
                            placeholder="Enter password"
                            value={loginPassword}
                            onChange={e => setLoginPassword(e.target.value)}
                            required
                          />
                        </label>

                        {loginError && (
                          <p className="login-error">{loginError}</p>
                        )}

                        <button
                          className="login-submit"
                          type="submit"
                          disabled={loginLoading}
                        >
                          {loginLoading ? 'SIGNING IN...' : 'LOGIN'}
                        </button>
                      </form>

                      <div className="login-divider">
                        NEW TO BAYLINE?
                      </div>

                      <button
                        className="login-signup"
                        onClick={handleSignUp}
                      >
                        CREATE AN ACCOUNT
                      </button>
                    </>
                  )}

                </div>
              )}
            </div>

            {/* DISCORD ICON BUTTON */}
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="discord-icon-button"
              aria-label="Join Bayline RP Discord"
              title="Discord"
            >
              <DiscordIcon/>
            </a>

          </nav>
        </div>
      </header>

      <main>
        {pageContent[page] || <Home/>}
      </main>

      <footer className="footer">
        <div className="wrap footer-top">

          <div>
            <button className="brand footer-brand" onClick={() => go('Home')}>
              <img
                className="brand-logo"
                src="/assets/bayline-logo.png"
                alt="Bayline RP"
              />
            </button>
            <p>Serious roleplay. Community first.</p>
          </div>

          <div className="footer-links">
            <div>
              <b>COMMUNITY</b>
              {['About', 'Departments', 'Applications', 'Rules & SOPs', 'News'].map(n => (
                <button key={n} onClick={() => go(n)}>{n}</button>
              ))}
            </div>

            <div>
              <b>RESOURCES</b>
              {['Resources', 'Staff', 'Support', 'Server Status'].map(n => (
                <button key={n} onClick={() => go(n)}>{n}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="wrap footer-bottom">
          <span>
            © {new Date().getFullYear()} Bayline RP. All rights reserved.
          </span>
          <span>
            Not affiliated with Rockstar Games or Take-Two Interactive.
          </span>
        </div>
      </footer>

    </div>
  );
}

export default App;