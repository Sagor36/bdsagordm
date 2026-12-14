import { useEffect, useMemo, useRef, useState } from 'react';
import { SKILLS, WORK, LEVELS, GOALS, GOAL_OPTIONS, NOWS, NOW_OPTIONS, WHY, QA, FAQ, PACKAGES, ACCENTS } from './data.js';

const WA = '8801959289905';
const EMAIL = 'bdsagordm@gmail.com';

/* ---------- small helpers ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="sec-head reveal">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

const ART = {
  browser: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="14" y="12" width="192" height="96" rx="10" fill="#fff" stroke="#101208" strokeWidth="3" /><path d="M14 34h192" stroke="#101208" strokeWidth="3" /><circle cx="28" cy="23" r="4" fill="#ff5a4e" /><circle cx="42" cy="23" r="4" fill="#ffc531" /><circle cx="56" cy="23" r="4" fill="#2fbf71" /><rect x="28" y="48" width="86" height="12" rx="6" fill="#101208" /><rect x="28" y="68" width="120" height="8" rx="4" fill="#c9ccb9" /><rect x="28" y="84" width="58" height="16" rx="8" fill="#c8f31d" stroke="#101208" strokeWidth="2.5" /><rect x="146" y="48" width="46" height="52" rx="8" fill="#2b3bff" /></svg>),
  code: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="14" y="12" width="192" height="96" rx="10" fill="#101208" /><path d="M62 42 38 60l24 18M158 42l24 18-24 18" stroke="#c8f31d" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M122 36 98 84" stroke="#fff" strokeWidth="7" strokeLinecap="round" /></svg>),
  ai: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="24" y="18" width="104" height="42" rx="14" fill="#fff" stroke="#101208" strokeWidth="3" /><circle cx="48" cy="39" r="5" fill="#101208" /><circle cx="68" cy="39" r="5" fill="#101208" /><circle cx="88" cy="39" r="5" fill="#101208" /><rect x="92" y="66" width="104" height="42" rx="14" fill="#101208" /><path d="M112 87h64M112 98h40" stroke="#c8f31d" strokeWidth="6" strokeLinecap="round" /></svg>),
  funnel: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><path d="M30 18h160l-58 52v30l-44 14V70z" fill="#fff" stroke="#101208" strokeWidth="3" strokeLinejoin="round" /><path d="M52 36h116M74 54h72" stroke="#2b3bff" strokeWidth="7" strokeLinecap="round" /></svg>),
  search: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="22" y="16" width="150" height="30" rx="15" fill="#fff" stroke="#101208" strokeWidth="3" /><circle cx="42" cy="31" r="7" stroke="#101208" strokeWidth="3.5" /><path d="M47 36l7 7" stroke="#101208" strokeWidth="3.5" strokeLinecap="round" /><rect x="64" y="26" width="76" height="10" rx="5" fill="#c9ccb9" /><path d="M30 104V78M66 104V64M102 104V50M138 104V34" stroke="#101208" strokeWidth="13" strokeLinecap="round" /><path d="M24 72l42-16 36-14 44-22" stroke="#c8f31d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  site: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="34" y="14" width="152" height="92" rx="10" fill="#fff" stroke="#101208" strokeWidth="3" /><rect x="50" y="30" width="70" height="11" rx="5.5" fill="#101208" /><rect x="50" y="50" width="120" height="8" rx="4" fill="#c9ccb9" /><rect x="50" y="64" width="104" height="8" rx="4" fill="#c9ccb9" /><rect x="50" y="82" width="44" height="14" rx="7" fill="#2fbf71" /><circle cx="162" cy="34" r="13" fill="#c8f31d" stroke="#101208" strokeWidth="3" /><path d="M156 34l5 5 8-9" stroke="#101208" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>),
  video: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><rect x="20" y="16" width="180" height="88" rx="14" fill="#101208" /><path d="M96 42l38 18-38 18z" fill="#ff3b30" /><rect x="36" y="90" width="148" height="6" rx="3" fill="#3a3e2e" /><rect x="36" y="90" width="92" height="6" rx="3" fill="#c8f31d" /></svg>),
  ads: (<svg viewBox="0 0 220 120" fill="none" aria-hidden="true"><circle cx="96" cy="60" r="46" fill="#fff" stroke="#101208" strokeWidth="3" /><circle cx="96" cy="60" r="31" fill="#ff5a4e" /><circle cx="96" cy="60" r="16" fill="#fff" /><circle cx="96" cy="60" r="6" fill="#101208" /><path d="M96 60 168 16" stroke="#101208" strokeWidth="5" strokeLinecap="round" /><path d="M168 16l-26 2 12 20z" fill="#c8f31d" stroke="#101208" strokeWidth="2.5" strokeLinejoin="round" /></svg>),
};

/* ---------- app ---------- */
export default function App() {
  const [theme, setTheme] = useState('dark');
  const [accent, setAccent] = useState(ACCENTS[0][1]);
  const [roleIdx, setRoleIdx] = useState(0);
  const [skillIdx, setSkillIdx] = useState(2);
  const [filter, setFilter] = useState('All Work');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [certOpen, setCertOpen] = useState(false);
  const [goal, setGoal] = useState('calls');
  const [now, setNow] = useState('website');
  const [picked, setPicked] = useState([]);
  const [pkg, setPkg] = useState('');
  const [brief, setBrief] = useState({ name: '', budget: 'Not sure yet', timeline: 'Flexible', reach: '', link: '', goalText: '' });
  const [copied, setCopied] = useState(false);
  const [askText, setAskText] = useState('Assalamu alaikum, I am Sagor Ahmed. Ask me anything about websites, software, AI, SEO, YouTube or ads — tap a question below or type your own.');
  const [askInput, setAskInput] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState({ dhaka: '--:--', yours: '--:--' });
  const typeTimer = useRef(null);

  useReveal();

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { document.documentElement.style.setProperty('--accent', accent); }, [accent]);
  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % SKILLS.length), 2400);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    const tick = () => {
      const fmt = (tz) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
      setClock({ dhaka: fmt('Asia/Dhaka'), yours: fmt(undefined) });
    };
    tick();
    const t = setInterval(tick, 30000);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(t); };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setMenuOpen((v) => !v); }
      if (e.key === 'Escape') { setMenuOpen(false); setModal(null); setCertOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const stack = useMemo(() => {
    const s = [...GOALS[goal].stack];
    const mod = NOWS[now];
    if (mod.first) {
      const i = s.indexOf(mod.first);
      if (i >= 0) s.splice(i, 1);
      s.unshift(mod.first);
    }
    if (mod.last && !s.includes(mod.last)) s.push(mod.last);
    if (!s.includes('AI Expert') && goal !== 'time') s.push('AI Expert');
    return s.slice(0, 5);
  }, [goal, now]);

  const workItems = useMemo(() => {
    const q = query.toLowerCase().trim();
    return WORK.filter((w) => {
      const okSkill = filter === 'All Work' || w.skill === filter;
      const hay = `${w.skill} ${w.title} ${w.desc} ${w.tags.join(' ')}`.toLowerCase();
      return okSkill && (!q || hay.includes(q));
    });
  }, [filter, query]);

  const briefMessage = useMemo(() => {
    const lines = ['Assalamu alaikum Sagor, I found your portfolio and I would like to start a project.', ''];
    if (brief.name) lines.push(`Name & business: ${brief.name}`);
    if (picked.length) lines.push(`I need: ${picked.join(', ')}`);
    if (pkg) lines.push(`Package: ${pkg}`);
    lines.push(`Budget: ${brief.budget}`, `Timeline: ${brief.timeline}`);
    if (brief.reach) lines.push(`Best way to reach me: ${brief.reach}`);
    if (brief.link) lines.push(`My website / channel: ${brief.link}`);
    if (brief.goalText) lines.push(`My main goal: ${brief.goalText}`);
    lines.push('', 'Please reply with next steps, a plan and a price. Thank you!');
    return lines.join('\n');
  }, [brief, picked, pkg]);

  const togglePick = (name) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));
  const goContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  const answer = (a) => {
    clearInterval(typeTimer.current);
    let i = 0;
    setAskText('');
    typeTimer.current = setInterval(() => {
      i += 2;
      setAskText(a.slice(0, i));
      if (i >= a.length) clearInterval(typeTimer.current);
    }, 14);
  };
  const submitAsk = (e) => {
    e.preventDefault();
    const q = askInput.toLowerCase().trim();
    if (!q) return;
    let best = null, bestScore = 0;
    QA.forEach((item) => {
      const score = item.keys.filter((k) => q.includes(k)).length;
      if (score > bestScore) { bestScore = score; best = item; }
    });
    answer(best ? best.a : 'Great question — that one deserves a proper answer from me personally. Build your brief below in 30 seconds, add your question, and send it over.');
    setAskInput('');
  };

  const skill = SKILLS[skillIdx];
  const marquee = [...SKILLS.map((s) => s.name), 'Google Ads', 'Meta Ads'];

  return (
    <div id="top">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="site-head">
        <a className="logo" href="#top">SAGOR AHMED<sup>®</sup></a>
        <nav className="head-nav">
          <a href="#about">About</a><a href="#expertise">Expertise</a><a href="#portfolio">Portfolio</a>
          <a href="#services">Services</a><a href="#packages">Packages</a><a href="#standards">Standards</a><a href="#faq">FAQ</a>
        </nav>
        <div className="head-actions">
          <button className="ghost-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">◐ Theme</button>
          <button className="ghost-btn" onClick={() => setMenuOpen(true)}>☰ Menu</button>
          <a className="btn btn-accent btn-sm" href="#contact">Start a project ↗</a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <p className="avail"><span className="dot" /> Available for projects</p>
          <p className="hello">Hello, I'm Sagor Ahmed — Rangpur, Bangladesh → Worldwide</p>
          <div className="hero-grid">
            <div>
              <h1 className="mega">Sagor<br />Ahmed<br /><span className="mega-accent">Builds &amp; Grows.</span></h1>
              <p className="role-line">I work as a <strong key={roleIdx} className="role-swap">{SKILLS[roleIdx].name}</strong></p>
              <p className="hero-sub">One person for your whole digital growth — websites, software, AI, SEO, YouTube and paid ads working together as one system, not eight disconnected freelancers.</p>
              <div className="hero-ctas">
                <a className="btn btn-accent" href="#contact">Start a project ↗</a>
                <a className="btn btn-ghost" href="#expertise">Explore my skills</a>
                <a className="btn btn-ghost" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp me ↗</a>
              </div>
              <div className="accent-row">
                <span>Make it yours — accent</span>
                {ACCENTS.map(([label, hex]) => (
                  <button key={hex} title={label} aria-label={`${label} accent`} className={accent === hex ? 'swatch on' : 'swatch'} style={{ background: hex }} onClick={() => setAccent(hex)} />
                ))}
              </div>
            </div>
            <div className="orbit-card">
              <div className="orbit">
                <img src="/portrait.jpg" alt="Sagor Ahmed" className="portrait" />
                {['AI EXPERT', 'WEB DEV', 'YOUTUBE', 'GOOGLE + META ADS', 'SEO', 'SOFTWARE'].map((c, i) => (
                  <span key={c} className={`orbit-chip chip-${i}`}>{c}</span>
                ))}
              </div>
              <p className="orbit-cap"><strong>8 skills · 1 partner</strong><br />The growth orbit</p>
              <p className="orbit-note">Most businesses hire one person to build, another to rank, another to run ads. <strong>I connect all of it</strong> — so every click has somewhere smart to land.</p>
              <div className="orbit-stats">
                <span><strong>80</strong> verified leads</span>
                <span>Clients in USA · UK · Canada · Australia</span>
              </div>
              <p className="clock">Rangpur, Bangladesh <strong>{clock.dhaka}</strong> · Your time <strong>{clock.yours}</strong></p>
            </div>
          </div>
          <div className="proof-strip">
            <div><strong>8 disciplines</strong><span>One accountable partner — no hand-offs</span></div>
            <div><strong>4+ years freelancing</strong><span>Rangpur, Bangladesh · Freelance / remote · GMT+6</span></div>
            <div><strong>Audit-first</strong><span>Clear plan &amp; fixed quote before you commit</span></div>
          </div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((w, i) => <span key={i}>{w} <i>✦</i></span>)}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="wrap stats reveal">
        {[['8', 'Expert skills under one roof'], ['4+', 'Years of freelancing experience'], ['80', 'Verified leads generated'], ['4', 'Countries served — USA · UK · Canada · Australia']].map(([n, l]) => (
          <div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>
        ))}
      </section>

      {/* ABOUT */}
      <section id="about" className="wrap section">
        <SectionHead kicker="01 — About me" title={<>Meet <em>Sagor Ahmed</em></>} sub="The person behind the work — developer, marketer and AI builder in one." />
        <div className="about-grid">
          <div className="profile-card reveal">
            <img src="/portrait.jpg" alt="Sagor Ahmed portrait" />
            <h3>Sagor Ahmed <span>· Builds &amp; Grows</span></h3>
            <p className="titles">Digital Marketing Specialist | Meta Ads Expert<br />Senior Web Developer | AI Specialist</p>
            <dl className="facts">
              {[['Location', 'Rangpur, Bangladesh (GMT+6)'], ['Nationality', 'Bangladeshi'], ['Languages', 'Bangla · English'], ['Work type', 'Freelance / Remote — worldwide'], ['Experience', '4+ years freelancing'], ['Team', 'Leads a 10-person marketing & content team'], ['Education', 'HSC (Higher Secondary Certificate)'], ['Certification', 'Semrush Academy — SEO & AI Search ✓'], ['Brand', 'bdsagordm'], ['WhatsApp', '+880 1959 289905'], ['Email', EMAIL], ['Status', 'Open to new projects']].map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="about-copy reveal">
            <h3>I help businesses stop juggling five freelancers — and start growing with <em>one connected system.</em></h3>
            <p>I'm Sagor Ahmed — a Bangladeshi freelancer based in Rangpur, working remotely with clients worldwide for 4+ years under my brand <strong>bdsagordm</strong>. I build websites and software, then I make sure people actually find them: through Google SEO, YouTube search, Google Ads and Meta Ads — with AI and automation quietly handling the follow-ups in between.</p>
            <p>That combination is the point. A beautiful website nobody visits is a brochure. Ads pointing to a weak page burn money. A great video with a weak title stays invisible. I work on the whole chain, so every part makes the others stronger.</p>
            <p>The proof is in the numbers: <strong>80 verified leads</strong> generated, clients across <strong>4 countries — USA, UK, Canada and Australia</strong> — and a <strong>10-person marketing &amp; content team</strong> I lead to deliver at scale, without losing the single point of accountability.</p>
            <div className="values">
              {[['01', 'Result first', 'Every decision is tied to enquiries, sales, views or time saved — not vanity metrics.'], ['02', 'One system', 'Build, SEO, ads, YouTube and AI planned together from day one.'], ['03', 'Clear updates', 'You always know what is done, what is next, and what it means for you.'], ['04', 'Long-term partner', 'I grow with your business month after month, not just one delivery.']].map(([n, t, d]) => (
                <div className="value" key={n}><span>{n}</span><h4>{t}</h4><p>{d}</p></div>
              ))}
            </div>
            <h4 className="levels-title">Expertise levels</h4>
            {LEVELS.map(([label, pct]) => (
              <div className="level" key={label}>
                <span>{label}</span>
                <div className="bar"><i style={{ width: `${pct}%` }} /></div>
                <strong>{pct}%</strong>
              </div>
            ))}
            <div className="hero-ctas">
              <a className="btn btn-accent" href="/sagor-ahmed-cv.pdf" download>Download my CV ↓</a>
              <a className="btn btn-ghost" href="#contact">Work with me ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="wrap section">
        <SectionHead kicker="★ Certifications" title={<>Certified &amp; <em>verified.</em></>} sub="Skills backed by proof — certified by Semrush Academy in the content marketing that powers modern SEO and AI search." />
        <div className="cert-grid reveal">
          <button className="cert-img" onClick={() => setCertOpen(true)}>
            <img src="/certificate.jpg" alt="Semrush Academy certificate awarded to DM Sagor Ahmed" />
            <span className="cert-badge">✓ Verified credential · Tap to view full certificate ↗</span>
          </button>
          <div className="cert-card">
            <p className="kicker">Semrush Academy</p>
            <h3>Content Marketing Essentials for SEO and AI Search with Semrush</h3>
            <p>Certificate of Achievement awarded to <strong>DM Sagor Ahmed</strong> for successfully completing the course — the exact playbook I use to make content rank on Google <em>and</em> get cited by AI search.</p>
            <dl className="facts">
              {[['Awarded to', 'DM Sagor Ahmed'], ['Issuer', 'Semrush Academy'], ['Credential ID', 'e15e526690'], ['Certification exam', 'Exam id-25'], ['Valid until', '20.08.2027']].map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="tags"><span>Content Marketing</span><span>SEO</span><span>AI Search</span></div>
            <div className="hero-ctas">
              <button className="btn btn-accent" onClick={() => setCertOpen(true)}>View certificate ↗</button>
              <a className="btn btn-ghost" href="/semrush-certificate.pdf" download>Download PDF ↓</a>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="wrap section">
        <SectionHead kicker="02 — Expertise index" title={<>Pick a skill. <em>See the value.</em></>} sub="Tap any discipline to see exactly what I deliver, how I work, and the outcome it creates for your business." />
        <div className="expert-grid reveal">
          <div className="skill-list" role="tablist">
            {SKILLS.map((s, i) => (
              <button key={s.name} role="tab" aria-selected={i === skillIdx} className={i === skillIdx ? 'skill-btn on' : 'skill-btn'} onClick={() => setSkillIdx(i)}>
                <span className="num">0{i + 1}</span><span className="name">{s.name}</span><span className="arrow">↗</span>
              </button>
            ))}
          </div>
          <div className="skill-detail" key={skillIdx}>
            <span className="tag">{skill.tag}</span>
            <h3>{skill.name}</h3>
            <p>{skill.desc}</p>
            <ul>{skill.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="outcome"><span>The outcome</span>{skill.outcome}</div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="wrap section">
        <SectionHead kicker="03 — Portfolio" title={<>Work, skill <em>by skill.</em></>} sub="Browse the kind of work I deliver in every discipline. Tap a skill to filter the showcase — from websites and AI to YouTube and ads. Tap any project card to see details." />
        <div className="work-tools reveal">
          <input type="search" placeholder="Search work — try “SEO”, “ads”, “AI”…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search portfolio" />
          <div className="filters">
            {['All Work', ...SKILLS.map((s) => s.name)].map((f) => (
              <button key={f} className={filter === f ? 'chip on' : 'chip'} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <p className="work-count">Showing {workItems.length} {workItems.length === 1 ? 'project' : 'projects'}{filter === 'All Work' ? ' across all 8 skills' : ` · ${filter}`}</p>
        </div>
        <div className="work-grid">
          {workItems.length === 0 && <p className="muted">No work matches that search — try “SEO”, “ads” or clear the search.</p>}
          {workItems.map((w, idx) => (
            <button key={w.title} className="work-card" style={{ animationDelay: `${idx * 60}ms` }} onClick={() => setModal(w)} aria-label={`View details: ${w.title}`}>
              <div className="work-art" style={{ background: w.bg }}><span className="idx">{String(WORK.indexOf(w) + 1).padStart(2, '0')}</span>{ART[w.art]}</div>
              <div className="work-body">
                <span className="work-cat">{w.skill}</span>
                <h3>{w.title}</h3><p>{w.desc}</p>
                <div className="tags">{w.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <span className="view">View details ↗</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="wrap section">
        <SectionHead kicker="04 — What I do" title={<>Build. Rank. <em>Grow. Convert.</em></>} sub="Four moves, one connected system. Start with one — or let me run the whole playbook." />
        <div className="moves reveal">
          {[
            ['Move 01', 'Build', 'Fast, modern websites and software that look premium on every screen and load before your visitor loses patience.', ['Business websites', 'Landing pages', 'Web apps', 'Custom software', 'E-commerce']],
            ['Move 02', 'Rank', 'SEO that puts you in front of people already searching for what you sell — on Google and inside YouTube search.', ['Website SEO', 'Keyword research', 'Technical audits', 'YouTube SEO', 'Content strategy']],
            ['Move 03', 'Grow', 'Paid and organic growth across Google, Meta and YouTube — planned as one funnel, measured as one result.', ['Google Ads', 'Meta Ads', 'Digital marketing', 'YouTube growth', 'Retargeting']],
            ['Move 04', 'Convert', 'AI and automation that answer customers faster, follow up automatically, and turn interest into booked work.', ['AI chatbots', 'AI automation', 'Smart funnels', 'Lead follow-up']],
          ].map(([m, t, d, items]) => (
            <div className="move" key={t}><span className="kicker">{m}</span><h3>{t}</h3><p>{d}</p><div className="tags">{items.map((i) => <span key={i}>{i}</span>)}</div></div>
          ))}
        </div>
        <SectionHead kicker="05 — Tools & platforms" title={<>My <em>toolkit</em></>} sub="The platforms I work in every day — chosen per project, always tied to a result." />
        <div className="moves reveal">
          {[
            ['01 / BUILD', 'Build', 'Websites, stores and software.', ['Responsive web design', 'E-commerce', 'Web applications', 'Dashboards', 'API integrations', 'Speed optimisation']],
            ['02 / RANK', 'Rank', 'Getting found on Google & YouTube.', ['Google Search Console', 'Keyword research', 'Technical SEO', 'Local SEO / Maps', 'YouTube Studio', 'Content strategy']],
            ['03 / GROW', 'Grow', 'Paid & organic growth channels.', ['Google Ads', 'Meta Ads Manager', 'YouTube Ads', 'Retargeting', 'Social media', 'Conversion tracking']],
            ['04 / AUTOMATE', 'Automate', 'AI that saves time & wins customers.', ['AI chat assistants', 'Lead automation', 'AI content workflows', 'Smart follow-ups', 'Google Analytics', 'Reporting']],
          ].map(([m, t, d, items]) => (
            <div className="move" key={m}><span className="kicker">{m}</span><h3>{t}</h3><p>{d}</p><div className="tags">{items.map((i) => <span key={i}>{i}</span>)}</div></div>
          ))}
        </div>
        <div className="reveal">
          <h3 className="mini-title">Who I help — built for your business</h3>
          <p className="muted">If customers search, scroll or watch before they buy — I can help you be the one they find.</p>
          <div className="tags big-tags">
            {['Local businesses', 'E-commerce', 'YouTubers & creators', 'Restaurants', 'Real estate', 'Coaches & consultants', 'Clinics & services', 'Educators', 'Auto services', 'Agencies', 'Travel & tours', 'Fitness brands'].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      {/* STACK BUILDER */}
      <section id="stack" className="wrap section">
        <SectionHead kicker="★ Signature tool — Growth Stack Builder" title={<>Tell me the goal. <em>Get your stack.</em></>} sub="Two taps and I'll show you the exact combination of my skills your business needs — in the right order. Then send it straight into your project brief." />
        <div className="stack-panel reveal">
          <p className="step-label">Step 1 · What do you want most?</p>
          <div className="filters">
            {GOAL_OPTIONS.map(([k, label]) => <button key={k} className={goal === k ? 'chip on' : 'chip'} onClick={() => setGoal(k)}>{label}</button>)}
          </div>
          <p className="step-label">Step 2 · Where are you right now?</p>
          <div className="filters">
            {NOW_OPTIONS.map(([k, label]) => <button key={k} className={now === k ? 'chip on' : 'chip'} onClick={() => setNow(k)}>{label}</button>)}
          </div>
          <p className="stack-context">For <mark>{GOALS[goal].label}</mark>, since {NOWS[now].label}, here is your stack — in this order:</p>
          <div className="stack-nodes">
            {stack.map((name, i) => (
              <div className="stack-node" key={name} style={{ animationDelay: `${i * 90}ms` }}>
                <div className="step-n">0{i + 1}</div><h3>{name}</h3><p>{WHY[name]}</p>
              </div>
            ))}
          </div>
          <div className="phases">
            <div className="phase"><strong>Phase 1 — Foundation</strong><p>{stack.slice(0, 2).join(' + ')}. Get the base right before spending on growth.</p></div>
            <div className="phase"><strong>Phase 2 — Growth</strong><p>{stack.slice(2, 4).join(' + ') || 'Optimise what is working'}. Bring the right people in and convert them.</p></div>
            <div className="phase"><strong>Phase 3 — Scale</strong><p>{stack[4] ? `${stack[4]} + ` : ''}measure, report and double down on what brings customers.</p></div>
          </div>
          <button className="btn btn-accent" onClick={() => {
            setPicked((p) => [...new Set([...p, ...stack])]);
            if (!brief.goalText) setBrief((b) => ({ ...b, goalText: `I used your Growth Stack Builder — my goal is ${GOALS[goal].label}, and ${NOWS[now].label}.` }));
            goContact();
          }}>Add this stack to my brief ↓</button>
          <p className="muted small">No obligation — it just pre-fills the brief builder below with this exact combination.</p>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="wrap section">
        <SectionHead kicker="06 — Packages" title={<>Pick your <em>starting point</em></>} sub="Three simple ways to start. Every package is tailored to your business — pick one and it drops straight into your project brief below." />
        <div className="packages reveal">
          {PACKAGES.map((p) => (
            <div className={p.featured ? 'package featured' : 'package'} key={p.name}>
              <span className="kicker">{p.tier}</span>
              <h3>{p.name}</h3><p>{p.blurb}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <button className={p.featured ? 'btn btn-accent' : 'btn btn-ghost'} onClick={() => { setPkg(p.name); goContact(); }}>Start with {p.name}</button>
            </div>
          ))}
        </div>
        <p className="muted reveal">Not sure which fits? Pick <strong>Growth</strong> in the brief builder and tell me your goal — I'll recommend the smallest package that gets you there. Pricing is quoted per project after a quick look at your business, so you never pay for things you don't need.</p>
      </section>

      {/* PROCESS + WHY + STANDARDS */}
      <section id="process" className="wrap section">
        <SectionHead kicker="07 — How we work" title={<>No chaos. <em>Just a process.</em></>} sub="You always know what is happening, what comes next, and what you will receive at each step." />
        <div className="moves reveal">
          {[['01', 'Discover', 'We talk about your business, your customers and your goal. I audit what you already have before suggesting anything.'], ['02', 'Plan & Build', 'A clear plan first — pages, keywords, campaigns or features — then I build it and share progress as it takes shape.'], ['03', 'Launch', 'Everything is tested, connected and launched properly: analytics, tracking, SEO basics and speed included.'], ['04', 'Grow', 'We measure, improve and scale what works — rankings, views, leads and sales, month after month.']].map(([n, t, d]) => (
            <div className="move" key={n}><span className="kicker">{n}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <SectionHead kicker="08 — Why work with me" title={<>One strategy, <em>one partner.</em></>} sub="Your website, your SEO, your ads and your YouTube channel should not be four separate projects. With me, they are one strategy — built by the same person who grows it." />
        <div className="moves reveal">
          {[['One partner, end to end', 'No hand-offs, no “that’s not my department.” I own the result.'], ['Built to be found', 'Every site I build is structured for Google from day one — not fixed later.'], ['Ads that land somewhere smart', 'Google & Meta campaigns point to pages designed to convert, not just exist.'], ['AI where it actually helps', 'Practical automation for replies, content and follow-ups — no gimmicks.']].map(([t, d]) => (
            <div className="move" key={t}><h3>✓ {t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section id="standards" className="wrap section">
        <SectionHead kicker="09 — Professional standards" title={<>Professional, <em>end to end.</em></>} sub="Great work is not just the deliverable — it is how the project is run. This is the standard every engagement follows." />
        <div className="standards reveal">
          {[['STANDARD 01', 'Clear scope, fixed quote', 'You approve the plan, price and timeline before any work starts. No vague estimates, no surprise invoices halfway through.'], ['STANDARD 02', 'Written progress updates', 'Regular updates you can read anytime: what is done, what is next, and what it means for your business — in plain language.'], ['STANDARD 03', 'You own everything', 'Your website, ad accounts, analytics, content and data stay in your name and under your control — always.'], ['STANDARD 04', 'Measured, not guessed', 'Tracking is set up from day one, so decisions come from real numbers — rankings, views, leads and sales.'], ['STANDARD 05', 'Quality checks before launch', 'Mobile layout, loading speed, SEO basics, links and conversion tracking are tested before anything goes live.'], ['STANDARD 06', 'Handover & support', 'You receive a clear handover of what was built and how to use it — and you can always reach the person who built it: me.']].map(([k, t, d]) => (
            <div className="standard" key={k}><span className="kicker">{k}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <h3 className="mini-title reveal">Measured by what matters</h3>
        <div className="table-wrap reveal">
          <table>
            <thead><tr><th>Outcome</th><th>What we track</th><th>Where it comes from</th></tr></thead>
            <tbody>
              <tr><td>Visibility</td><td>Keyword rankings, search impressions, YouTube impressions &amp; click-through rate</td><td>Website SEO · YouTube SEO · Local SEO</td></tr>
              <tr><td>Traffic &amp; views</td><td>Organic visits, video views, watch time and returning audience</td><td>Google · YouTube · Social media</td></tr>
              <tr><td>Leads &amp; sales</td><td>Calls, enquiries, bookings, orders and cost per result</td><td>Google Ads · Meta Ads · Landing pages</td></tr>
              <tr><td>Time saved</td><td>Questions answered automatically, follow-ups sent, manual hours removed</td><td>AI assistants · Automation · Software</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ASK SAGOR */}
      <section id="ask" className="wrap section">
        <SectionHead kicker="★ Instant answers" title={<>Ask <em>Sagor</em></>} sub="Tap a question — or type your own — and get a straight answer right here, before you even send a message." />
        <div className="ask-panel reveal">
          <div className="ask-head"><span className="dots"><i /><i /><i /></span> sagor-ahmed — quick answers</div>
          <p className="ask-from">Sagor Ahmed</p>
          <p className="ask-text">{askText}<span className="caret">▌</span></p>
          <div className="filters">
            {QA.map((item) => <button key={item.q} className="chip" onClick={() => answer(item.a)}>{item.q}</button>)}
          </div>
          <form className="ask-form" onSubmit={submitAsk}>
            <input value={askInput} onChange={(e) => setAskInput(e.target.value)} placeholder="Type a question — try “price”, “youtube”, “ads”, “ai”…" aria-label="Ask Sagor a question" />
            <button className="btn btn-accent" type="submit">Ask ↗</button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap section">
        <SectionHead kicker="10 — Questions" title={<>Before <em>you ask</em></>} />
        <div className="faq reveal">
          {FAQ.map(([q, a], i) => (
            <div className={openFaq === i ? 'faq-item open' : 'faq-item'} key={q}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>{q}<span>{openFaq === i ? '−' : '+'}</span></button>
              {openFaq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT / BRIEF */}
      <section id="contact" className="wrap section">
        <SectionHead kicker="Have a project?" title={<>Build your <em>brief.</em></>} sub="Pick what you need and I'll turn it into a ready-to-send message — then send it straight to my WhatsApp or email in one tap." />
        <div className="contact-cards reveal">
          <a className="contact-card" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"><span>Phone / WhatsApp</span><strong>+880 1959 289905</strong><small>Fastest reply — tap to chat ↗</small></a>
          <a className="contact-card" href={`mailto:${EMAIL}`}><span>Email</span><strong>{EMAIL}</strong><small>For briefs, files &amp; formal enquiries ↗</small></a>
          <a className="contact-card" href="https://linktr.ee/bdsagordm" target="_blank" rel="noreferrer"><span>Link hub · Brand bdsagordm</span><strong>linktr.ee/bdsagordm</strong><small>Every link of mine, in one place ↗</small></a>
        </div>
        <p className="muted reveal">Find me on{' '}
          <a href="https://www.facebook.com/bdsagordm" target="_blank" rel="noreferrer">Facebook @bdsagordm</a> ·{' '}
          <a href="https://www.instagram.com/itsagor_bd" target="_blank" rel="noreferrer">Instagram @itsagor_bd</a> ·{' '}
          <a href="https://www.fiverr.com/bdsagordm" target="_blank" rel="noreferrer">Fiverr bdsagordm</a> ·{' '}
          <a href="https://www.freelancer.com/u/bdsagordm" target="_blank" rel="noreferrer">Freelancer.com bdsagordm</a> ·{' '}
          <a href={`tel:+${WA}`}>Call +880 1959 289905</a>
        </p>

        <div className="brief reveal">
          <p className="step-label">1 · What do you need? (tap all that apply)</p>
          <div className="filters">
            {SKILLS.map((s) => <button key={s.name} className={picked.includes(s.name) ? 'chip on' : 'chip'} aria-pressed={picked.includes(s.name)} onClick={() => togglePick(s.name)}>{s.name}</button>)}
          </div>
          <div className="brief-grid">
            <label>2 · Your name &amp; business<input value={brief.name} onChange={(e) => setBrief({ ...brief, name: e.target.value })} placeholder="e.g. Alex — Alex's Bakery" /></label>
            <label>3 · Budget range
              <select value={brief.budget} onChange={(e) => setBrief({ ...brief, budget: e.target.value })}>
                {['Not sure yet', 'Under $100', '$100 – $300', '$300 – $1,000', '$1,000+', 'Monthly retainer'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>4 · Timeline
              <select value={brief.timeline} onChange={(e) => setBrief({ ...brief, timeline: e.target.value })}>
                {['Flexible', 'As soon as possible', 'Within 2 weeks', 'Within a month', 'Ongoing / monthly'].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label>5 · Best way to reach you<input value={brief.reach} onChange={(e) => setBrief({ ...brief, reach: e.target.value })} placeholder="WhatsApp / email / phone" /></label>
            <label>6 · Existing website / channel<input value={brief.link} onChange={(e) => setBrief({ ...brief, link: e.target.value })} placeholder="https://…" /></label>
            <label>7 · Your main goal<input value={brief.goalText} onChange={(e) => setBrief({ ...brief, goalText: e.target.value })} placeholder="More calls, more sales, more views…" /></label>
          </div>
          <p className="step-label">Your ready-to-send message</p>
          <pre className="brief-preview">{briefMessage}</pre>
          <div className="hero-ctas">
            <a className="btn btn-accent" href={`https://wa.me/${WA}?text=${encodeURIComponent(briefMessage)}`} target="_blank" rel="noreferrer">Send on WhatsApp ↗</a>
            <a className="btn btn-ghost" href={`mailto:${EMAIL}?subject=${encodeURIComponent('New project brief — via your portfolio')}&body=${encodeURIComponent(briefMessage)}`}>Send by email ↗</a>
            <button className="btn btn-ghost" onClick={async () => { try { await navigator.clipboard.writeText(briefMessage); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* clipboard unavailable */ } }}>
              {copied ? 'Copied — now just send it ✓' : 'Copy message ⧉'}
            </button>
          </div>
          <div className="phases">
            <div className="phase"><strong>Step 1 — You send</strong><p>Tap “Send on WhatsApp” or “Send by email” above — your brief arrives ready-made at +880 1959 289905 or {EMAIL}.</p></div>
            <div className="phase"><strong>Step 2 — I review &amp; reply</strong><p>I look at your business, website or channel first — then reply with honest next steps.</p></div>
            <div className="phase"><strong>Step 3 — Plan, price, start</strong><p>You get a clear plan with a fixed quote and timeline. We start only when you approve it.</p></div>
          </div>
        </div>
      </section>

      <div className="big-name" aria-hidden="true">
        <div className="marquee-track slow">{Array.from({ length: 8 }).map((_, i) => <span key={i}>Sagor Ahmed <i>✦</i> Builds &amp; Grows <i>✦</i></span>)}</div>
      </div>

      <footer className="site-foot">
        <div className="wrap">
          <a className="logo" href="#top">SAGOR AHMED<sup>®</sup></a>
          <p>Web Developer · Software Developer · AI Expert · Digital Marketing · SEO · YouTube · Google &amp; Meta Ads</p>
          <p className="muted">Sagor Ahmed · Brand bdsagordm · Rangpur, Bangladesh · 4+ years freelancing — available worldwide, remote.</p>
          <nav className="foot-links">
            <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">WhatsApp +880 1959 289905</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href="https://linktr.ee/bdsagordm" target="_blank" rel="noreferrer">linktr.ee/bdsagordm</a>
            <a href="https://www.facebook.com/bdsagordm" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.instagram.com/itsagor_bd" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.fiverr.com/bdsagordm" target="_blank" rel="noreferrer">Fiverr</a>
            <a href="https://www.freelancer.com/u/bdsagordm" target="_blank" rel="noreferrer">Freelancer.com</a>
          </nav>
          <nav className="foot-links">
            <a href="#about">About</a><a href="#certifications">Certifications</a><a href="#portfolio">Portfolio</a><a href="#packages">Packages</a>
            <a href="#stack">Stack Builder</a><a href="#standards">Standards</a><a href="#ask">Ask Sagor</a><a href="#faq">FAQ</a><a href="#contact">Contact</a>
            <a href="#top">Back to top ↑</a>
          </nav>
          <p className="muted small">© {new Date().getFullYear()} Sagor Ahmed. Designed &amp; built by Sagor Ahmed — of course.</p>
        </div>
      </footer>

      <a className="float-top" href="#top" aria-label="Back to top">↑</a>

      {/* project modal */}
      {modal && (
        <div className="overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={modal.title}>
            <button className="modal-x" onClick={() => setModal(null)} aria-label="Close">✕</button>
            <div className="work-art big" style={{ background: modal.bg }}>{ART[modal.art]}</div>
            <span className="work-cat">{modal.skill}</span>
            <h3>{modal.title}</h3>
            <p>{modal.desc}</p>
            <div className="tags">{modal.tags.map((t) => <span key={t}>{t}</span>)}</div>
            <h4>How I would approach it</h4>
            <p>{SKILLS.find((s) => s.name === modal.skill)?.desc} {SKILLS.find((s) => s.name === modal.skill)?.outcome}</p>
            <button className="btn btn-accent" onClick={() => { setPicked((p) => [...new Set([...p, modal.skill])]); setModal(null); goContact(); }}>I want something like this ↗</button>
          </div>
        </div>
      )}

      {/* certificate lightbox */}
      {certOpen && (
        <div className="overlay" onClick={() => setCertOpen(false)}>
          <div className="modal wide" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Semrush Academy certificate">
            <button className="modal-x" onClick={() => setCertOpen(false)} aria-label="Close">✕</button>
            <img src="/certificate.jpg" alt="Semrush Academy Certificate of Achievement — DM Sagor Ahmed" className="cert-full" />
            <p><strong>Semrush Academy — Certificate of Achievement</strong><br />DM Sagor Ahmed · Credential ID e15e526690 · Valid until 20.08.2027</p>
            <a className="btn btn-accent" href="/semrush-certificate.pdf" download>Download PDF ↓</a>
          </div>
        </div>
      )}

      {/* quick menu */}
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Quick menu">
            <button className="modal-x" onClick={() => setMenuOpen(false)} aria-label="Close">✕</button>
            <h3>Jump anywhere</h3>
            <p className="muted">Every section and skill, one tap away. Tip: press Ctrl+K anywhere on this page.</p>
            <nav className="menu-links">
              {[['#about', 'About me'], ['#certifications', 'Certifications ★'], ['#expertise', 'Expertise'], ['#portfolio', 'Portfolio'], ['#services', 'Services'], ['#stack', 'Growth Stack Builder ★'], ['#packages', 'Packages'], ['#process', 'Process'], ['#standards', 'Professional standards'], ['#ask', 'Ask Sagor ★'], ['#faq', 'FAQ'], ['#contact', 'Start a project']].map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label} <span>↗</span></a>
              ))}
            </nav>
            <p className="step-label">Jump straight to a skill</p>
            <div className="filters">
              {SKILLS.map((s, i) => <button key={s.name} className="chip" onClick={() => { setSkillIdx(i); setMenuOpen(false); document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' }); }}>{s.name}</button>)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
