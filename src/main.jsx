import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, BriefcaseBusiness, FileDown, GraduationCap, Layers3, Menu, Sparkles, X } from 'lucide-react';
import './style.css';

const links = [['About','about'],['Experience','experience'],['Skills','skills'],['Interests','interests'],['Contact','contact']];
const exp = [
  { no:'01', title:'Petty Cashier', place:'MSSV Charities', meta:'6–12 months', icon:BriefcaseBusiness, items:['Handle day-to-day petty cash transactions and support accurate cash management.','Track expenses, maintain financial records and assist with reporting.','Monitor cash inflows and outflows with accuracy and accountability.'] },
  { no:'02', title:'National Service Scheme Member', place:'SSMRV College', meta:'Current membership', icon:Layers3, items:['Participate in volunteering and community-service activities.','Contribute to social awareness and college initiatives.','Build teamwork, communication and coordination skills.'] },
  { no:'03', title:'College Event Volunteer', place:'SSMRV College', meta:'College activities', icon:Sparkles, items:['Supported event coordination and on-ground activities.','Collaborated with student teams across college events.','Built communication, coordination and interpersonal skills.'] },
];
const skillGroups = [
  { title:'Financial knowledge', index:'01', items:['Stock-market fundamentals','Financial-market terminology','Investment concepts','Equity markets','Introductory financial analysis'] },
  { title:'Technical skills', index:'02', items:['Microsoft Excel','Spreadsheet handling','Data entry','Basic computer operations','Digital tools','Business information research'] },
  { title:'Professional skills', index:'03', items:['Analytical thinking','Communication','Teamwork','Problem solving','Adaptability','Time management','Attention to detail'] },
];
const learning = [
  ['01','Understanding markets','Exploring stock-market movements, market behaviour and financial terminology.'],
  ['02','Investment research','Learning fundamental and technical approaches to equity investments and company performance.'],
  ['03','Financial analysis','Developing Excel skills to organise financial information and perform basic calculations.'],
];
const interests=['Equity markets & investment research','Financial analysis & management','Wealth & portfolio management','Banking & financial services','Investment operations'];

function Reveal({children, className='', delay=0, ...props}) {
  const reduce=useReducedMotion();
  return <motion.div className={className} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:reduce?0:.7,delay,ease:[.22,1,.36,1]}} {...props}>{children}</motion.div>
}
function Magnetic({children, className='', ...props}) {
  const ref=useRef(null), reduce=useReducedMotion();
  const move=e=>{if(!ref.current||reduce||window.innerWidth<900)return; const r=ref.current.getBoundingClientRect(); ref.current.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.1}px, ${(e.clientY-r.top-r.height/2)*.1}px)`};
  const reset=()=>{if(ref.current)ref.current.style.transform='translate(0,0)'};
  return <a ref={ref} className={className} onMouseMove={move} onMouseLeave={reset} {...props}>{children}</a>
}
function shouldPlayOpening() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try { return window.localStorage.getItem('ledger-opening-seen') !== 'yes'; } catch { return true; }
}
function LedgerOpening({onFinish}) {
  return <div className="opening-screen" role="dialog" aria-modal="true" aria-label="Opening Balaji's personal ledger" onAnimationEnd={event=>{if(event.target===event.currentTarget&&event.animationName==='opening-screen-out')onFinish()}}>
    <div className="opening-atmosphere opening-atmosphere-a"/><div className="opening-atmosphere opening-atmosphere-b"/>
    <div className="opening-topline"><a className="opening-wordmark" href="#home">B<span>.</span> <small>PERSONAL LEDGER</small></a><span className="opening-edition">BENGALURU · INDIA <i/> EDITION 01</span></div>
    <button className="opening-skip" type="button" onClick={onFinish}>SKIP INTRO <span>↗</span></button>
    <div className="opening-center">
      <div className="opening-signal opening-signal-left"><span>INTEREST</span><b>FINANCE</b><i/><span>ENTRY 001</span></div>
      <div className="opening-book-wrap">
        <div className="opening-book-shadow"/>
        <div className="opening-book">
          <div className="opening-spread">
            <div className="opening-page opening-page-left"><span className="opening-page-label">OPENING ENTRY · 01</span><h2>Curiosity<br/><em>compounds.</em></h2><div className="opening-ledger-rows"><span><i/> MARKETS</span><b>01</b><span><i/> RESEARCH</span><b>02</b><span><i/> GROWTH</span><b>03</b></div><small>A student’s record in progress</small></div>
            <div className="opening-page opening-page-right"><div className="opening-chart-label"><span>LEARNING CURVE</span><b>↑</b></div><svg className="opening-chart" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chartGlow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#a3d9b1" stopOpacity=".27"/><stop offset="1" stopColor="#a3d9b1" stopOpacity="0"/></linearGradient></defs><path className="chart-area" d="M0 155 C25 151 37 132 59 138 S86 153 104 126 S135 119 151 128 S174 102 195 108 S223 120 241 81 S268 91 283 74 S311 68 328 45 S347 52 360 20 L360 190 L0 190Z"/><path className="chart-line" d="M0 155 C25 151 37 132 59 138 S86 153 104 126 S135 119 151 128 S174 102 195 108 S223 120 241 81 S268 91 283 74 S311 68 328 45 S347 52 360 20"/></svg><div className="opening-chart-foot"><span>KNOWLEDGE</span><span>IN MOTION</span></div><span className="opening-chart-point"/></div>
          </div>
          <div className="opening-cover opening-cover-left"><div className="opening-cover-art"><span className="opening-cover-micro">THE CAREER JOURNAL · VOL. 01</span><span className="opening-monogram">B<span>.</span></span><span className="opening-cover-title">PERSONAL<br/><em>LEDGER</em></span><span className="opening-cover-bottom">FINANCE · EXPERIENCE · WHAT’S NEXT</span></div></div>
          <div className="opening-cover opening-cover-right"><div className="opening-cover-art opening-cover-art-right"><span className="opening-cover-micro">A LIVING RECORD</span><span className="opening-ring">01</span><span className="opening-cover-title">BALAJI<br/><em>TC</em></span><span className="opening-cover-bottom">OPENING SOON</span></div></div>
          <div className="opening-spine"/>
        </div>
      </div>
      <div className="opening-signal opening-signal-right"><span>AREAS OF FOCUS</span><b>01—03</b><i/><span>LEARNING IN MOTION</span></div>
    </div>
    <div className="opening-bottomline"><span><i/> RECORDING AN OPENING ENTRY</span><span>FINANCE · CURIOSITY · GROWTH</span><span>SCROLL TO EXPLORE ↓</span></div>
    <div className="opening-progress"><i/></div>
  </div>
}
function App(){
  const [active,setActive]=useState('home'),[menu,setMenu]=useState(false),[scrolled,setScrolled]=useState(false);
  const [opening,setOpening]=useState(shouldPlayOpening);
  const reduce=useReducedMotion();
  const {scrollY}=useScroll();
  const portraitY=useTransform(scrollY,[0,900],[0,reduce?0:75]);
  useEffect(()=>{
    const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'});
    document.querySelectorAll('section[id]').forEach(el=>obs.observe(el));
    const onScroll=()=>setScrolled(window.scrollY>32); window.addEventListener('scroll',onScroll,{passive:true});
    return()=>{obs.disconnect();window.removeEventListener('scroll',onScroll)};
  },[]);
  useEffect(()=>{
    if(!opening)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    const safetyTimer=window.setTimeout(()=>{
      try{window.localStorage.setItem('ledger-opening-seen','yes')}catch{}
      setOpening(false);
    },4200);
    return()=>{window.clearTimeout(safetyTimer);document.body.style.overflow=previousOverflow};
  },[opening]);
  const finishOpening=()=>{try{window.localStorage.setItem('ledger-opening-seen','yes')}catch{};setOpening(false)};
  const close=()=>setMenu(false);
  return <>
    {opening&&<LedgerOpening onFinish={finishOpening}/>}
    <div className="grain" aria-hidden="true"/><div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className={`nav-shell ${scrolled?'nav-scrolled':''}`}>
      <a href="#home" className="brand" onClick={close}><span className="brand-mark">B<span>.</span></span><span className="brand-name">BALAJI TC<small>MY PERSONAL LEDGER</small></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'nav-links open':'nav-links'}>{links.map(([label,id])=><a key={id} href={`#${id}`} className={active===id?'active':''} onClick={close}>{label}</a>)}<a className="nav-resume" href="/api/resume?download=1"><FileDown size={15}/> Résumé</a><a className="nav-cta" href="#contact" onClick={close}>Let’s talk <ArrowUpRight size={14}/></a></nav>
    </header>
    <main>
      <section id="home" className="hero section-wrap ledger-cover">
        <div className="hero-copy">
          <div className="book-running-head"><span>THE PERSONAL LEDGER</span><span>VOLUME 01 · BENGALURU</span></div>
          <motion.div className="eyebrow hero-eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.7}}><i/> ASPIRING FINANCE PROFESSIONAL</motion.div>
          <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{delay:.38,duration:.85,ease:[.22,1,.36,1]}}>Understanding<br/><em>Markets.</em><br/>Exploring<br/><em>Opportunities.</em></motion.h1>
          <motion.div className="hero-bottom" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:.62,duration:.7}}>
            <div><div className="hero-name">BALAJI TC <span>— Bengaluru, IN</span></div><p>BBA student passionate about financial markets, investment research and the evolving world of finance.</p><div className="opening-entry"><span>OPENING ENTRY</span><i/>A record of what I’ve done, what I’m learning, and where I hope to grow.</div></div>
            <div className="hero-actions"><Magnetic className="button button-primary" href="#about">Explore my journey <ArrowDownRight size={16}/></Magnetic><Magnetic className="button button-quiet" href="/api/resume?download=1"><FileDown size={15}/> Download résumé</Magnetic></div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" style={{y:portraitY}} initial={{opacity:0,x:30,scale:.985}} animate={{opacity:1,x:0,scale:1}} transition={{delay:.45,duration:1,ease:[.22,1,.36,1]}}>
          <div className="portrait-frame"><div className="portrait-image"><img src="/images/profile-formal-edited.jpg" alt="Balaji TC in formal attire" fetchPriority="high"/></div><div className="frame-outline"/><div className="portrait-caption"><span><i/> AVAILABLE TO LEARN &amp; GROW</span><span>01 / 09</span></div></div>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="float-label"><span className="float-icon"><BarChart3 size={16}/></span><span>Areas of curiosity<small>Finance · Investment · Research</small></span></div>
          <div className="hero-index"><span>01</span><span className="index-line"/><span>09</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section id="about" className="section section-wrap about-section">
        <Reveal className="section-kicker"><span>01</span><span className="kicker-rule"/> PROFILE · OPENING BALANCE</Reveal>
        <div className="about-grid">
          <Reveal className="about-photo-wrap"><div className="about-photo"><img src="/images/profile-casual-edited.jpg" alt="Balaji TC outdoors" loading="lazy"/></div><div className="photo-note">BENGALURU, INDIA <span>•</span> ALWAYS LEARNING</div><div className="photo-accent"/></Reveal>
          <div className="about-copy"><Reveal><h2>A little<br/>about <em>me.</em></h2></Reveal><Reveal delay={.08}><p className="lead">I am a second-year Bachelor of Business Administration student at SSMRV College, Bengaluru. I have a strong interest in understanding financial markets, investment principles and business performance.</p></Reveal><Reveal delay={.15}><p>Through my experience in petty cash management, expense tracking and college activities, I have developed an appreciation for responsibility, accuracy, teamwork and organisation.</p><p>I am continuously building my knowledge of equity markets, investment research and financial analysis.</p></Reveal>
            <Reveal className="highlights" delay={.2}>{[['01','Finance enthusiast'],['02','Practical cash management experience'],['03','Continuous learner']].map(([n,t])=><div className="highlight" key={n}><span>{n}</span>{t}<ArrowUpRight size={14}/></div>)}</Reveal>
          </div>
        </div>
      </section>

      <section id="education" className="section section-wrap education-section">
        <Reveal className="section-kicker"><span>02</span><span className="kicker-rule"/> EDUCATION · FOUNDATIONAL ENTRY</Reveal>
        <div className="education-layout"><Reveal><h2>Grounded in<br/><em>business.</em></h2><p className="section-intro">A foundation in business, with a growing curiosity for the numbers and decisions behind it.</p></Reveal>
          <Reveal className="education-card"><div className="edu-top"><span className="edu-icon"><GraduationCap size={20}/></span><span className="status-pill"><i/> CURRENTLY PURSUING</span></div><div className="timeline-dot"/><div className="edu-content"><span className="micro-label">BACHELOR’S DEGREE</span><h3>Bachelor of Business<br/>Administration <span>(BBA)</span></h3><p>SSMRV College<br/>Bengaluru, Karnataka</p><div className="edu-meta"><span>SECOND YEAR</span><span>IN PROGRESS <ArrowRight size={13}/></span></div></div><div className="edu-watermark">BBA</div></Reveal>
        </div>
      </section>

      <section id="experience" className="section section-wrap experience-section">
        <Reveal className="section-kicker"><span>03</span><span className="kicker-rule"/> EXPERIENCE · JOURNAL ENTRIES</Reveal>
        <div className="section-heading-row"><Reveal><h2>Learning by<br/><em>doing.</em></h2></Reveal><Reveal><p className="section-intro">Responsibility in the details. Perspective from working with people.</p></Reveal></div>
        <div className="experience-list">{exp.map((item,i)=>{const Icon=item.icon;return <Reveal key={item.no} delay={i*.08}><article className="experience-card"><div className="experience-top"><span className="experience-number">ENTRY {item.no}</span><span className="experience-icon"><Icon size={18}/></span><span className="experience-meta">{item.meta}</span><ArrowUpRight className="experience-arrow" size={17}/></div><div className="experience-main"><div><h3>{item.title}</h3><span className="experience-place">{item.place}</span></div><div className="entry-columns"><div><span>DEBIT · CONTRIBUTION</span><ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul></div><div><span>CREDIT · WHAT IT BUILT</span><p>{i===0?'Accuracy, accountability and practical awareness of how money moves day to day.':i===1?'A stronger sense of service, communication and working together toward a shared goal.':'Coordination, communication and confidence working as part of a student team.'}</p></div></div></div></article></Reveal>})}</div>
      </section>

      <section id="skills" className="section section-wrap skills-section">
        <Reveal className="section-kicker"><span>04</span><span className="kicker-rule"/> SKILLS · ASSETS IN PROGRESS</Reveal>
        <div className="section-heading-row"><Reveal><h2>Skills I’m<br/><em>building.</em></h2></Reveal><Reveal><p className="section-intro">A practical foundation, strengthened one concept and one experience at a time.</p></Reveal></div>
        <div className="skills-grid">{skillGroups.map((group,i)=><Reveal key={group.index} delay={i*.08}><article className="skill-card"><div className="skill-card-head"><span>{group.index}</span><span className="skill-dot"/></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item=><span key={item}>{item}</span>)}</div></article></Reveal>)}</div>
      </section>

      <section className="section section-wrap learning-section">
        <Reveal className="section-kicker"><span>05</span><span className="kicker-rule"/> LEARNING · ONGOING ENTRIES</Reveal>
        <div className="learning-heading"><Reveal><h2>Curiosity<br/>drives <em>growth.</em></h2></Reveal><Reveal><p className="section-intro">The questions I’m exploring today are shaping the professional I hope to become.</p></Reveal></div>
        <div className="learning-list">{learning.map(([no,title,desc],i)=><Reveal key={no} delay={i*.07}><article className="learning-row"><span className="learning-no">{no}</span><h3>{title}</h3><p>{desc}</p><ArrowUpRight size={17}/></article></Reveal>)}</div>
      </section>

      <section id="interests" className="section section-wrap interests-section">
        <Reveal className="section-kicker"><span>06</span><span className="kicker-rule"/> CAREER INTERESTS · NEXT CHAPTER</Reveal>
        <div className="interests-head"><Reveal><h2>Where I want<br/>to <em>grow.</em></h2></Reveal><Reveal><p className="section-intro">Areas of interest I’m keen to explore as I continue learning about finance.</p></Reveal></div>
        <div className="interest-list">{interests.map((item,i)=><Reveal key={item} delay={i*.055}><div className="interest-row"><span>0{i+1}</span><h3>{item}</h3><ArrowUpRight size={18}/></div></Reveal>)}</div>
        <Reveal className="interest-footnote"><span className="footnote-dot"/> These are areas of interest and learning, not professional qualifications.</Reveal>
      </section>

      <section id="contact" className="section section-wrap contact-section">
        <Reveal className="contact-card"><div className="contact-glow"/><div className="section-kicker"><span>07</span><span className="kicker-rule"/> OPEN TO CONVERSATION</div><div className="contact-content"><div><h2>Let’s<br/><em>connect.</em></h2><p>Always open to learning, meaningful conversations and opportunities to grow.</p></div><div className="contact-details"><a className="contact-email" href="mailto:Balajitc25@gmail.com">Balajitc25@gmail.com <ArrowUpRight size={17}/></a><a href="tel:+917022935894"><span>PHONE</span>+91 7022935894<ArrowUpRight size={15}/></a><a href="https://linkedin.com/in/balaji-tc-1917b4441" target="_blank" rel="noreferrer"><span>LINKEDIN</span>Connect on LinkedIn<ArrowUpRight size={15}/></a></div></div><div className="contact-bottom"><span>BENGALURU, INDIA</span><span>GOOD THINGS START WITH A CONVERSATION <ArrowRight size={13}/></span></div></Reveal>
      </section>
    </main>
    <footer className="footer section-wrap"><a href="#home" className="footer-brand"><span className="brand-mark">B<span>.</span></span><span><b>BALAJI TC</b><small>Learning. Growing. Exploring Finance.</small></span></a><nav>{[['About','about'],['Experience','experience'],['Skills','skills'],['Interests','interests'],['Contact','contact']].map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</nav><span className="copyright">© {new Date().getFullYear()} BALAJI TC</span></footer>
  </>
}

const isAdminPage = window.location.pathname.replace(/\/$/, '') === '/admin';
if (isAdminPage) {
  import('./Admin.jsx').then(({ default: AdminPage }) => createRoot(document.getElementById('root')).render(<React.StrictMode><AdminPage/></React.StrictMode>));
} else {
  createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
}
