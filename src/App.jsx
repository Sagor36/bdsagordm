import React,{useEffect,useMemo,useRef,useState} from 'react';

const WA='8801959289905', EMAIL='bdsagordm@gmail.com';
const WEB3='85456ffe-d06a-4fd2-ab76-b12bcf6bca89';
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

const skills=[
['▶','YouTube SEO & Channel Growth','Titles, descriptions, tags, thumbnails direction, playlists and upload systems built for search + suggested traffic.'],
['◎','Meta Ads','Facebook & Instagram campaigns: audience research, creative testing, retargeting and weekly optimisation.'],
['G','Google Ads','Search and YouTube campaigns matched to buying intent, with clean structure and conversion tracking.'],
['AI','AEO & GEO Optimization','Get found in AI answers — ChatGPT, Gemini, Perplexity and Google AI Overviews — with FAQ/schema, entity and citation-ready content.'],
['</>','Web Development','Fast React websites and landing pages designed to convert visitors into enquiries.'],
['⚙','Software & Automation','Dashboards, vaults, lead systems and workflow automation that save hours every week.'],
['✦','AI Marketing','AI-assisted research, content systems and creative production — human strategy, machine speed.'],
['➤','Cold Outreach & Lead Generation','Targeted prospect research and personalised outreach that starts real conversations.'],
['⬢','Brand & Content Strategy','Positioning, content pillars and a 90-day growth roadmap for channels and businesses.']];

const cats=['All','YouTube SEO','Ads','Web','AI & Software','Branding'];
const projects=[
['Channel Relaunch System','YouTube SEO','Full audit, keyword map, title system and 30-day upload plan for a dormant channel.'],
['Video SEO Test Sprint','YouTube SEO','10-video optimisation sprint: titles, descriptions, tags, chapters and end screens.'],
['Shorts-to-Longform Funnel','YouTube SEO','Shorts hooks that push viewers into long-form videos and playlists.'],
['Thumbnail Direction Board','YouTube SEO','CTR-focused thumbnail concepts, text hierarchy and A/B test plan.'],
['Local Business Channel Kit','YouTube SEO','Geo keywords, service playlists and lead-focused descriptions for a local brand.'],
['Monetization Readiness Plan','YouTube SEO','Policy-safe watch-time and subscriber roadmap toward Partner Program eligibility.'],
['Meta Lead Campaign','Ads','Lead-form campaign structure with audience layers and creative testing matrix.'],
['Retargeting Funnel','Ads','Warm-audience retargeting sequence across Facebook and Instagram.'],
['7-Day Ads Test','Ads','Small-budget test campaign to find the winning audience and creative fast.'],
['Google Search Launch','Ads','Intent-matched search campaigns with ad groups, extensions and negatives.'],
['YouTube Ads Funnel','Ads','In-stream ads driving viewers to a channel and landing page.'],
['E-commerce Promo Push','Ads','Offer-led Meta campaign with catalogue creative and urgency angles.'],
['Agency Website','Web','Dark premium React agency site with offers, order form and WhatsApp funnel.'],
['Portfolio Website','Web','Personal brand site with 3D hero, portfolio filters and brief builder.'],
['Landing Page System','Web','High-conversion landing page template for ads traffic.'],
['Restaurant Website Concept','Web','Menu, booking and WhatsApp ordering concept for a local restaurant.'],
['Real Estate Listing Site','Web','Property showcase concept with search, filters and enquiry forms.'],
['Account Vault App','AI & Software','Encrypted account vault with sections, TOTP tools, backup and admin approval.'],
['Outreach CRM Dashboard','AI & Software','Lead tracking dashboard with status, follow-ups and reply watch.'],
['AI Audit Generator','AI & Software','One-click channel audit cards from real video data.'],
['Keyword Research Engine','AI & Software','Niche keyword clustering for channel and content planning.'],
['AEO Content Hub','AI & Software','FAQ/schema content hub built to be cited by AI answer engines.'],
['Brand Identity Refresh','Branding','Logo direction, colour system and social templates for a digital agency.'],
['Content Pillar Map','Branding','90-day content pillars across YouTube, Facebook and Instagram.'],
].map((p,i)=>({id:i+1,title:p[0],cat:p[1],desc:p[2],hue:(i*47)%360}));

const offers=[
{name:'Test Project — 10 Video SEO',price:100,unit:'one-time',tag:'Start here',items:['SEO for 10 videos','Keyword research per video','Optimised titles, descriptions & tags','Thumbnail text direction','Delivery report on WhatsApp']},
{name:'Growth Project — 25 Video SEO',price:200,unit:'one-time',tag:'Best value',items:['SEO for 25 videos','Full keyword & competitor map','Titles, descriptions, tags & chapters','Playlist & end-screen system','Priority support']},
{name:'Full Channel SEO',price:500,unit:'one-time',tag:'Complete',items:['Complete channel SEO audit','Channel keywords, about & layout','All video optimisation plan','Content & upload strategy','30-day growth support']},
{name:'Monetization Project',price:800,unit:'one-time',tag:'Policy-safe',items:['Full Channel SEO included','Watch-time & subscriber roadmap','Content & upload strategy plan','Policy-safe organic methods only','Eligibility depends on YouTube Partner Program rules — no guarantee']},
{name:'Ads Test Campaign',price:50,unit:'7 days',tag:'Ads',items:['7-day Meta or Google test','Audience & creative testing','Daily monitoring','Data report + scale plan','Ad budget paid separately by client']},
{name:'Meta Ads Campaign',price:150,unit:'/month',tag:'Ads',items:['Facebook & Instagram ads','Audience research & retargeting','Creative testing matrix','Weekly optimisation & report','Ad budget paid separately by client']},
{name:'Google Ads Campaign',price:200,unit:'/month',tag:'Ads',items:['Search + YouTube campaigns','Keyword & intent research','Conversion tracking setup','Weekly optimisation & report','Ad budget paid separately by client']}];

const tools=['YouTube Studio','Meta Ads Manager','Google Ads','Google Analytics','Semrush','React','Vite','Supabase','ChatGPT','Gemini','CapCut','Canva','WordPress','GitHub','Vercel','WhatsApp Business'];
const faqs=[
['How do we start?','Send a free audit request or WhatsApp message with your channel/website link. You get honest findings first — then decide.'],
['Do you guarantee monetization or sales?','No. Anyone who guarantees that is not being honest. I use policy-safe, data-led methods and show you the numbers as we go.'],
['Is ad budget included in Ads packages?','No — the package is my service fee. Ad budget is paid by you directly to Meta/Google, so you always control spend.'],
['What is AEO & GEO?','Answer Engine / Generative Engine Optimization: making your brand easy for AI tools like ChatGPT, Gemini and Google AI Overviews to find, understand and cite.'],
['Where are you based?','Rangpur, Bangladesh — working with clients in the USA, UK, Australia, Canada and beyond, fully remote.'],
['How do I pay?','Details are confirmed on WhatsApp/email before work starts. Test projects are the safest way to begin.']];

function Tilt({children,className='',max=10}){
 const ref=useRef(null);
 const move=e=>{const el=ref.current;if(!el||matchMedia('(hover:none)').matches)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*max}deg) rotateX(${-y*max}deg) translateY(-4px)`;};
 const leave=()=>{if(ref.current)ref.current.style.transform='';};
 return <div ref={ref} className={'tilt '+className} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}
function Counter({to,suffix=''}){
 const ref=useRef(null);const[v,setV]=useState(()=>location.search.includes('preview')?to:0);
 useEffect(()=>{const el=ref.current;if(!el)return;const start=()=>{const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1400);setV(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);};const r=el.getBoundingClientRect();if(r.top<innerHeight){start();return;}const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1400);setV(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);}});io.observe(el);return()=>io.disconnect();},[to]);
 return <span ref={ref}>{v}{suffix}</span>;
}

export default function App(){
 const[menu,setMenu]=useState(false),[cat,setCat]=useState('All'),[q,setQ]=useState(''),[order,setOrder]=useState(null),[faq,setFaq]=useState(0),[sent,setSent]=useState('');
 const[brief,setBrief]=useState({service:'YouTube SEO',goal:'',link:'',details:''});
 const[form,setForm]=useState({name:'',email:'',link:'',message:''});const[state,setState]=useState('');
 useEffect(()=>{const els=[...document.querySelectorAll('.rv:not(.in)')];const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.05});els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('in');else io.observe(el);});const t=setTimeout(()=>document.querySelectorAll('.hero .rv').forEach(el=>el.classList.add('in')),400);return()=>{io.disconnect();clearTimeout(t);};},[cat,q]);
 useEffect(()=>{if(location.search.includes('preview'))document.body.classList.add('preview');if(location.hash){const t=setTimeout(()=>(()=>{const el=document.querySelector(location.hash);if(el){el.querySelectorAll('.rv').forEach(x=>x.classList.add('in'));window.scrollTo({top:el.offsetTop-70,behavior:'instant'});}})(),350);return()=>clearTimeout(t);}},[]);
 useEffect(()=>{const h=e=>{if(e.key==='Escape')setOrder(null);};addEventListener('keydown',h);return()=>removeEventListener('keydown',h);},[]);
 const list=useMemo(()=>projects.filter(p=>(cat==='All'||p.cat===cat)&&(p.title+p.desc+p.cat).toLowerCase().includes(q.toLowerCase())),[cat,q]);
 const openOrder=o=>{setOrder(o);setState('');setForm(f=>({...f,message:`Hello Sagor, I want to order: ${o.name} — $${o.price} ${o.unit}.\n\nMy channel/website details:\n`}));};
 const openAudit=()=>{setOrder({name:'Free Audit',price:0,unit:''});setState('');setForm(f=>({...f,message:'Hello Sagor, I want a free audit of my channel/website.\n\nDetails:\n'}));};
 const subject=order?(order.price?`Order: ${order.name} — $${order.price}`:'Free Audit Request — Sagor Ahmed'):'';
 async function submit(e){e.preventDefault();if(!form.name.trim()||!/^\S+@\S+\.\S+$/.test(form.email)||!form.message.trim()){setState('error:Please fill name, a valid email and message.');return;}
  setState('sending');
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:WEB3,from_name:'bdsagordm.pro.bd Website',subject,name:form.name,email:form.email,'Channel/Website':form.link,message:form.message,Package:order.name})});
   const d=await r.json();if(d.success)setState('ok');else throw new Error(d.message||'failed');}
  catch{setState('error:Direct send failed. Use the email button below — subject and message are ready.');}}
 const briefText=`Hello Sagor, I need help with ${brief.service}.\nGoal: ${brief.goal||'-'}\nChannel/Website: ${brief.link||'-'}\nDetails: ${brief.details||'-'}`;
 const nav=[['Home','#home'],['About','#about'],['Expertise','#expertise'],['Portfolio','#portfolio'],['Packages','#packages'],['FAQ','#faq'],['Contact','#contact']];
 return <div>
  <div className="topbar"><span>Rangpur, Bangladesh · Working worldwide</span><span className="tb-r"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={waLink('Hello Sagor!')} target="_blank" rel="noreferrer">WhatsApp +880 1959-289905</a></span></div>
  <header className="nav"><a className="logo" href="#home"><span className="logo-mark">S</span><span>SAGOR<b>AHMED</b><small>bdsagordm.pro.bd</small></span></a>
   <nav className={menu?'open':''}>{nav.map((n,i)=><a key={n[0]} href={n[1]} onClick={()=>setMenu(false)}><i>0{i+1}</i>{n[0]}</a>)}
    <button className="btn small" onClick={()=>{setMenu(false);openAudit();}}>Free Audit</button></nav>
   <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button></header>

  <section className="hero" id="home"><div className="grid-bg"/><div className="orb o1"/><div className="orb o2"/>
   <div className="hero-in"><div className="hero-copy">
    <p className="kick rv">● Web · Software · AI · Digital Growth</p>
    <h1 className="rv">SAGOR AHMED<br/><span>BUILDS</span> &<br/>GROWS<span className="dot">.</span></h1>
    <p className="sub rv">I help channels and businesses get found, get clicks and get clients — YouTube SEO, Meta & Google Ads, AEO/GEO, websites and AI systems, all under one roof.</p>
    <div className="cta rv"><button className="btn big" onClick={openAudit}>Get Free Audit →</button><a className="btn ghost big" href="#portfolio">View Portfolio</a></div>
    <div className="chips rv">{['YouTube SEO','Meta Ads','Google Ads','AEO & GEO','React Web','AI Systems'].map(c=><span key={c}>{c}</span>)}</div>
    <div className="stats rv"><div><b><Counter to={4} suffix="+"/></b><small>Years experience</small></div><div><b><Counter to={24}/></b><small>Showcase projects</small></div><div><b><Counter to={9}/></b><small>Core skills</small></div><div><b><Counter to={4}/></b><small>Countries served*</small></div></div>
    <p className="fine">*Outreach & client work focused on USA, UK, Australia & Canada.</p>
   </div>
   <div className="hero-3d rv"><Tilt className="portrait-card" max={12}>
     <img src="/portrait.jpg" alt="Sagor Ahmed"/><div className="pc-tag"><b>Sagor Ahmed</b><span>Digital Growth Specialist</span></div>
     <div className="pc-badge b1">▶ YouTube SEO</div><div className="pc-badge b2">◎ Meta Ads</div><div className="pc-badge b3">AI · AEO/GEO</div>
    </Tilt>
    <div className="cube-wrap"><div className="cube">{['SEO','ADS','AI','WEB','▶','$'].map((f,i)=><div key={f} className={'face f'+i}>{f}</div>)}</div></div>
    <div className="ring r1"/><div className="ring r2"/>
   </div></div>
  </section>

  <div className="marquee"><div>{Array(2).fill(['YOUTUBE SEO','META ADS','GOOGLE ADS','AEO & GEO','WEB DEVELOPMENT','AI MARKETING','10 VIDEO SEO — $100','FREE AUDIT']).flat().map((m,i)=><span key={i}>{m} ✦</span>)}</div></div>

  <section className="sec" id="about"><p className="kick rv">01 — About</p><h2 className="rv">One person.<br/><span>Full growth stack.</span></h2>
   <div className="about-grid"><p className="lead rv">I'm Sagor Ahmed from Rangpur, Bangladesh. For 4+ years I've worked across YouTube channel growth, paid ads, web development and AI — so your channel, ads and website pull in the same direction instead of fighting each other.</p>
   <div className="about-cards">
    <Tilt className="mini rv"><b>🎓 Semrush Certified</b><p>SEO certification — keyword research, site audit and competitive analysis done properly.</p></Tilt>
    <Tilt className="mini rv"><b>🎯 Channel-first thinking</b><p>Small active channels are my specialty: real data, one clear problem, one clear fix at a time.</p></Tilt>
    <Tilt className="mini rv"><b>🤖 AI + human strategy</b><p>AI for speed and research, human judgement for strategy, offers and client communication.</p></Tilt>
    <Tilt className="mini rv"><b>🌍 Remote, worldwide</b><p>Based in Rangpur, working with English-speaking markets — clear reports on WhatsApp/email.</p></Tilt>
   </div></div></section>

  <section className="sec dark" id="expertise"><p className="kick rv">02 — Expertise</p><h2 className="rv">Nine skills.<br/><span>One goal: growth.</span></h2>
   <div className="cards">{skills.map((s,i)=><Tilt key={s[1]} className="card rv" max={7}><div className="ic">{s[0]}</div><small>0{i+1}</small><h3>{s[1]}</h3><p>{s[2]}</p></Tilt>)}</div></section>

  <section className="sec" id="portfolio"><p className="kick rv">03 — Portfolio</p><h2 className="rv">Showcase<br/><span>projects.</span></h2>
   <p className="note rv">Concept & showcase builds that demonstrate systems and skills. No invented client names or results — ask me on WhatsApp and I'll walk you through any of them.</p>
   <div className="filters rv">{cats.map(c=><button key={c} className={cat===c?'on':''} onClick={()=>setCat(c)}>{c}</button>)}
    <input placeholder="Search projects…" value={q} onChange={e=>setQ(e.target.value)}/></div>
   <p className="count">{list.length} project{list.length!==1?'s':''}</p>
   <div className="cards proj">{list.map(p=><Tilt key={p.id} className="card pcard rv" max={8}>
     <div className="thumb" style={{background:`linear-gradient(135deg,hsl(${p.hue} 70% 18%),#0c1206 65%)`}}><span>{p.cat}</span><b>{p.title.split(' ').map(w=>w[0]).slice(0,3).join('')}</b></div>
     <small>Showcase · {p.cat}</small><h3>{p.title}</h3><p>{p.desc}</p>
     <a href={waLink(`Hello Sagor, I saw your showcase project "${p.title}". I want something like this.`)} target="_blank" rel="noreferrer">I want this →</a>
    </Tilt>)}</div>
   {!list.length&&<p className="note">No projects match. Try another search.</p>}
  </section>

  <section className="sec dark"><p className="kick rv">04 — What I Do</p><h2 className="rv">How we<br/><span>work together.</span></h2>
   <div className="steps">{[['Free Audit','I review your channel/website and show you the real problems — free, no pressure.'],['Strategy','A clear plan: keywords, content, ads angles and budget matched to your goal.'],['Execution','SEO, ads, website or AI system built and launched, with updates as I work.'],['Reporting','Simple reports: what was done, what the numbers say, what happens next.']].map((s,i)=><Tilt key={s[0]} className="card rv" max={6}><b className="num">0{i+1}</b><h3>{s[0]}</h3><p>{s[1]}</p></Tilt>)}</div>
   <div className="tools rv">{tools.map(t=><span key={t}>{t}</span>)}</div></section>

  <section className="sec" id="packages"><p className="kick rv">05 — Packages & Offers</p><h2 className="rv">Clear prices.<br/><span>No surprises.</span></h2>
   <div className="cards offers">{offers.map(o=><Tilt key={o.name} className={'card offer rv'+(o.tag==='Best value'?' feat':'')} max={7}>
     <span className="tag">{o.tag}</span><h3>{o.name}</h3><div className="price">$<Counter to={o.price}/><small> {o.unit}</small></div>
     <ul>{o.items.map(i=><li key={i}>{i}</li>)}</ul>
     <button className="btn" onClick={()=>openOrder(o)}>Order Now →</button></Tilt>)}</div>
   <p className="note rv">Ads packages are service fees — ad budget is paid by you directly to Meta/Google. Monetization depends on YouTube Partner Program eligibility and policy; it cannot be guaranteed.</p></section>

  <section className="sec dark" id="faq"><p className="kick rv">06 — FAQ</p><h2 className="rv">Questions,<br/><span>answered straight.</span></h2>
   <div className="faq">{faqs.map((f,i)=><div key={f[0]} className={'qa rv'+(faq===i?' open':'')}><button onClick={()=>setFaq(faq===i?-1:i)}>{f[0]}<span>{faq===i?'−':'+'}</span></button><div className="ans"><p>{f[1]}</p></div></div>)}</div>
   <div className="ask rv"><h3>Ask Sagor</h3><p>Quick questions, straight to WhatsApp:</p><div className="chips">{['Can you audit my channel?','What does 10 Video SEO include?','How much ad budget do I need?','Can you build my website?'].map(x=><a key={x} href={waLink('Hello Sagor, '+x)} target="_blank" rel="noreferrer">{x}</a>)}</div></div>
  </section>

  <section className="sec" id="contact"><p className="kick rv">07 — Contact</p><h2 className="rv">Build your<br/><span>project brief.</span></h2>
   <div className="contact-grid"><div className="brief rv">
    <label>Service<select value={brief.service} onChange={e=>setBrief({...brief,service:e.target.value})}>{skills.map(s=><option key={s[1]}>{s[1]}</option>)}</select></label>
    <label>Your goal<input placeholder="e.g. Grow my channel to monetization" value={brief.goal} onChange={e=>setBrief({...brief,goal:e.target.value})}/></label>
    <label>Channel / website link<input placeholder="https://…" value={brief.link} onChange={e=>setBrief({...brief,link:e.target.value})}/></label>
    <label>Details<textarea rows="4" placeholder="Tell me about your project…" value={brief.details} onChange={e=>setBrief({...brief,details:e.target.value})}/></label>
    <div className="cta"><a className="btn big" href={waLink(briefText)} target="_blank" rel="noreferrer">Send on WhatsApp →</a>
    <button className="btn ghost big" onClick={openAudit}>Free Audit by Email</button></div>
   </div>
   <div className="cinfo rv">
    <a href={waLink('Hello Sagor!')} target="_blank" rel="noreferrer"><small>WhatsApp</small><b>+880 1959-289905</b></a>
    <a href={`mailto:${EMAIL}`}><small>Email</small><b>{EMAIL}</b></a>
    <div><small>Location</small><b>Rangpur, Bangladesh</b></div>
    <div><small>Agency</small><b>Sagor IT Park — sagor-it-park.vercel.app</b></div>
    <button className="btn big" onClick={openAudit}>Order / Free Audit Form →</button>
   </div></div></section>

  <div className="cta-band"><h2>Your channel could be next.</h2><button className="btn dark-btn big" onClick={openAudit}>Get Free Audit →</button></div>
  <footer><div className="foot-logo">SAGOR AHMED</div><p>YouTube SEO · Meta Ads · Google Ads · AEO & GEO · Web · AI</p>
   <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={waLink('Hello Sagor!')} target="_blank" rel="noreferrer">WhatsApp +880 1959-289905</a> · Rangpur, Bangladesh</p>
   <small>© {new Date().getFullYear()} Sagor Ahmed · bdsagordm.pro.bd</small></footer>
  <a className="float-wa" href={waLink('Hello Sagor, I want to talk about growing my channel/business.')} target="_blank" rel="noreferrer" aria-label="WhatsApp">✆</a>

  {order&&<div className="modal-bg" onClick={()=>setOrder(null)}><div className="modal" onClick={e=>e.stopPropagation()}>
   <button className="x" onClick={()=>setOrder(null)}>✕</button>
   <p className="kick">{order.price?'■ Order by Email':'■ Free Audit by Email'}</p>
   <h3>{order.name}{order.price?<span> ${order.price}</span>:null}</h3>
   <p className="note">Subject is auto-filled. Just write your message and send.</p>
   {state==='ok'?<div className="success"><b>✓ MESSAGE SENT!</b><p>Thank you, {form.name}. Your message has been sent. I will reply to {form.email} soon.</p><button className="btn" onClick={()=>setOrder(null)}>Done</button></div>
   :<form onSubmit={submit}>
    <label>Subject (auto)<input value={subject} readOnly/></label>
    <div className="row"><label>Your name *<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
    <label>Your email *<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label></div>
    <label>Channel / website link<input value={form.link} onChange={e=>setForm({...form,link:e.target.value})} placeholder="https://…"/></label>
    <label>Message *<textarea rows="6" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label>
    {state.startsWith('error:')&&<p className="err">{state.slice(6)}</p>}
    <button className="btn big full" disabled={state==='sending'}>{state==='sending'?'Sending…':'Send Message →'}</button>
    <a className="fallback" href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(form.message)}`}>or send via your email app</a>
   </form>}
  </div></div>}
 </div>;
}
