"use client";

import { useEffect, useRef, useState } from "react";
import { projectOrder, featuredIds } from "@/data/projectEvidence";
import { ProjectFacts } from "./ProjectEvidence";
import { HiringPaths, FeaturedProjects, EngineeringHighlights } from "./ProfessionalSections";
import BrandLogo from "./BrandLogo";
import TechStack from "./TechStack";
import { projectStories } from "@/data/projectStories";
import ProjectChapter from "./ProjectChapter";
import MorphingHero from "./MorphingHero";
import { projects } from "@/data/projects";
import { CommandMenu, StudioTools, ProjectBrief, Playroom } from "./PortfolioExtras";
import { socials, whatsappNumber } from "@/data/socials";

const categories = { ...Object.fromEntries(projects.filter(p=>p.category).map(p=>[p.id,p.category])), 'aurelia-hotel': 'Hospitality', 'idoko-valuation': 'Corporate', lumina: 'Commerce', 'aurora-nft': 'Web3', 'horizon-finance': 'Finance', novatrade: 'Finance', 'evermore-hospital': 'Healthcare', globaledge: 'Logistics' };
const ordered = projectOrder.map(id=>projects.find(p=>p.id===id));
const filters = ['All work', ...new Set(ordered.map(p=>categories[p.id]))];
const img = (file) => `/images/${file}`;
const Arrow = () => <span aria-hidden="true">↗</span>;

function ProjectDialog({ project, onClose, saved, onSave }) {
  const ref = useRef(null);
  const [screen, setScreen] = useState(project.initialScreen || 0);
  const [zoom, setZoom] = useState(false);
  const [copied, setCopied] = useState(false);
  const touch = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  const current = project.screens[screen];
  return <dialog className="project-dialog" ref={ref} onCancel={onClose} onClick={e => { if (e.target === ref.current) onClose(); }} aria-labelledby="case-title" onKeyDown={e => { if (e.target.tagName === "INPUT") return; if(e.key === "ArrowRight") { e.preventDefault(); setScreen(v => (v+1)%project.screens.length); } if(e.key === "ArrowLeft") { e.preventDefault(); setScreen(v => (v-1+project.screens.length)%project.screens.length); } }}>
    <div className="dialog-top"><span className="eyebrow">Project / {project.year}</span><button autoFocus className="close-button" onClick={onClose} aria-label="Close project">Close ×</button></div>
    <div className="case-heading"><p className="eyebrow">{categories[project.id]}</p><h2 id="case-title">{project.title}</h2><p>{project.subtitle}</p></div>
    <div className="case-overview"><div><span className="eyebrow">The idea</span><p>{projectStories[project.id].brief}</p></div><div><span className="eyebrow">How the site works</span><p>{projectStories[project.id].approach}</p></div></div>
    <ProjectFacts project={project}/>
    <div className="case-actions"><button onClick={onSave} aria-pressed={saved}>{saved ? 'Saved to your references ✓' : 'Save as a reference +'}</button><a href={`/work/${project.id}`}>Full case study ↗</a><button onClick={async()=>{try{await navigator.clipboard.writeText(`${location.origin}/work/${project.id}`);setCopied(true);}catch{setCopied(false);}}}>{copied?'Link copied ✓':'Copy project link ↗'}</button></div>
    <button className="zoom-toggle" onClick={()=>setZoom(!zoom)} aria-pressed={zoom}>{zoom?'Fit screen −':'Inspect full size +'}</button>
    <div className={`case-image ${zoom?'zoomed':''}`} onTouchStart={e=>{touch.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(zoom||touch.current===null)return;const d=e.changedTouches[0].clientX-touch.current;if(Math.abs(d)>60)setScreen(v=>(v+(d<0?1:-1)+project.screens.length)%project.screens.length);touch.current=null;}}><img src={img(current.file)} alt={`${project.title}: ${current.name}`} /></div>
    <p className="screen-description">{current.desc}</p>
    <div className="screen-controls"><button onClick={() => setScreen((screen - 1 + project.screens.length) % project.screens.length)} aria-label="Previous screen">←</button><p><span className="eyebrow">{screen + 1} / {project.screens.length}</span> {current.name}</p><button onClick={() => setScreen((screen + 1) % project.screens.length)} aria-label="Next screen">→</button></div>
    <div className="screen-thumbs">{project.screens.map((s, i) => <button key={s.file} onClick={() => setScreen(i)} aria-label={`View ${s.name}`} aria-pressed={i === screen}><img src={img(s.file)} loading="lazy" alt="" /></button>)}</div>
    <div className="case-body"><div><span className="eyebrow">A closer look</span><h3>The details.</h3></div><div>{project.architecture.map((a, i) => <p key={a}><span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>{a}</p>)}</div></div>
    <div className="case-overview"><div><span className="eyebrow">For the business</span></div><p>{projectStories[project.id].value}</p></div>
    <a className="button solid" href="#contact" onClick={onClose}>Discuss a similar project <Arrow /></a>
  </dialog>;
}

export default function EditorialPortfolio() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All work');
  const [project, setProject] = useState(null);
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [commands, setCommands] = useState(false);
  const [night, setNight] = useState(false);
  useEffect(() => {
    try { const ids = JSON.parse(localStorage.getItem('blaise-saved') || '[]'); if(Array.isArray(ids)) setSaved(ids.filter(id=>projects.some(p=>p.id===id))); setNight(localStorage.getItem('blaise-edition')==='night'); } catch {}
    const shortcut=e=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setProject(null);setCommands(v=>!v);} };
    window.addEventListener('keydown',shortcut);return()=>window.removeEventListener('keydown',shortcut);
  },[]);
  useEffect(()=>{document.documentElement.dataset.edition=night?'night':'day';return()=>{delete document.documentElement.dataset.edition;};},[night]);
  function toggleTheme(){setNight(v=>{try{localStorage.setItem('blaise-edition',!v?'night':'day');}catch{}return !v;});}
  function toggleSave(id){setSaved(v=>{const next=v.includes(id)?v.filter(x=>x!==id):[...v,id];try{localStorage.setItem('blaise-saved',JSON.stringify(next));}catch{}return next;});}
  const filtered = ordered.filter(p => (filter === 'All work' || categories[p.id] === filter) && (!savedOnly || saved.includes(p.id)) && `${p.title} ${p.subtitle} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="editorial">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <a href="#" className="wordmark" aria-label="Blaise Tech home"><BrandLogo/></a>
      <div className="header-caption">Independent creative developer<br />Nigeria · Working worldwide</div>
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="main-nav">{menu ? 'Close −' : 'Menu +'}</button>
      <nav id="main-nav" className={menu ? 'open' : ''} aria-label="Main navigation">{[['work','The work'],['studio','The person'],['services','What I do'],['hire','Hire me'],['playroom','Playroom'],['contact','Let’s talk ↗']].map(([id,text]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{text}</a>)}</nav>
    </header>

    <main id="main">
      <MorphingHero/>
      <StudioTools onSearch={()=>setCommands(true)} night={night} onTheme={toggleTheme} savedCount={saved.length}/>
      <FeaturedProjects/>
      <section id="work" className="work-section section-space">
        <div className="section-heading"><div><span className="eyebrow">01 / Selected portfolio</span><h2>Some of my <em>work.</em></h2></div><p>Pick a project to see how it works.<br />Tap any screenshot for a closer look.</p></div>
        <div className="work-toolbar"><div className="filters" aria-label="Filter projects">{filters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}{f === 'All work' && <sup> {projects.length}</sup>}</button>)}</div></div>
        <div className="project-search-row"><label className="project-search"><span aria-hidden="true">⌕</span><input aria-label="Search portfolio" placeholder="Search by project, industry or technology…" value={query} onChange={e=>setQuery(e.target.value)} />{query&&<button onClick={()=>setQuery('')} aria-label="Clear project search">×</button>}</label><button className="saved-filter" aria-pressed={savedOnly} onClick={()=>setSavedOnly(!savedOnly)}>Saved references ({saved.length})</button></div>
        {filtered.length===0&&<div className="empty-projects"><h3>{savedOnly?'Your reference board is empty.':'No projects match this search.'}</h3><p>{savedOnly?'Open a project and save it as a reference for your own brief.':'Try another industry or technology.'}</p><button className="text-link" onClick={()=>{setQuery('');setFilter('All work');setSavedOnly(false);}}>Show all work ↗</button></div>}
        <div className="project-chapters">
          {filtered.map(p=><ProjectChapter key={p.id} project={p} number={ordered.indexOf(p)+1} category={categories[p.id]} onOpen={setProject} saved={saved.includes(p.id)} onSave={()=>toggleSave(p.id)}/>)}
        </div>
        <div className="work-foot"><span className="eyebrow" role="status" aria-live="polite">{filtered.length} projects in view</span><p>Seen something you like? Save it and add it to your project brief.</p><span aria-hidden="true">↗</span></div>
      </section>
      <section className="studio-section section-space" id="studio">
        <div className="section-heading"><span className="eyebrow">02 / A bit about me</span><span className="eyebrow">Blaise Idoko — Independent</span></div>
        <div className="studio-grid"><div className="portrait-composition"><div className="portrait-frame"><img src="/images/blaise-introduction.jpeg" alt="Blaise Idoko, creative web developer" loading="lazy" /></div><span className="portrait-label">BLAISE IDOKO<br /><small>Web developer & artist.</small></span><span className="portrait-mark" aria-hidden="true">b.</span></div>
          <div className="studio-copy"><h2>Hi, I’m <em>Blaise.</em></h2><p className="lead">I’m from Enugu, Nigeria. I’ve been building websites for about four years. I still spend an unreasonable amount of time picking type.</p><p>The artist in me wants the first photo of a hotel to make you want to stay there. The developer in me wants to know why you’ve had to scroll past six more photos just to find the price.</p><p>That’s why I like doing both. I can move the price up the page, work out the deposit and build the bit that tells the hotel who’s arriving on Friday.</p><div className="signature-line"><span className="signature">Blaise.</span><span className="eyebrow">Based in Nigeria.<br />Available for remote work.</span></div></div>
        </div>
      </section>
      <section className="services-section section-space" id="services">
        <div className="section-heading"><div><span className="eyebrow">03 / Capabilities</span><h2>How I can <em>help.</em></h2></div><p>Need a new site, or help with an existing one?<br/>Here’s what I can take on.</p></div>
        <div className="service-rows">{[
          ['01','Creative & web design','I work out the look of the site, arrange the pages and make sure they are comfortable to use on a phone as well as a laptop.','Art direction / UI & UX / Interaction'],
          ['02','Full-stack development','I build the website and the parts behind it: accounts, bookings, payments and the admin pages you need to run it.','React / Next.js / Node.js / PostgreSQL'],
          ['03','Web3 & smart contracts','I build apps that connect to a wallet, including NFT projects and smart contracts. I also work on the screens people use to interact with them.','Solidity / Hardhat / Ethers.js / IPFS'],
          ['04','Integrations & automation','I connect your website to the services you use, from payment providers to email. I can also automate recurring tasks such as sending confirmations or passing information between apps.','REST APIs / Stripe / Paystack / Workflows']
        ].map(([n,title,body,stack]) => <details className="service-row" key={n} open={n === '01'}><summary><span className="eyebrow">{n}</span><h3>{title}</h3><span className="expand-icon" aria-hidden="true">+</span></summary><div className="service-detail"><p>{body}</p><span className="eyebrow">{stack}</span></div></details>)}</div>
        <div className="process"><span className="eyebrow">Working together</span><div><b>01 — Talk it through</b><p>Tell me what you need, who it is for and when you want it ready. We agree on the work and the cost.</p></div><div><b>02 — Design and build</b><p>We settle on a design, then I build the pages and features. You get to review the work as it takes shape.</p></div><div><b>03 — Check and launch</b><p>We check the site, make the final changes and get it online. I walk you through what you need to manage it.</p></div></div>
      </section>
      <TechStack/>
      <EngineeringHighlights/>
      <HiringPaths/>
      <Playroom onProject={setProject}/>
      <section className="contact-section section-space" id="contact">
        <div className="contact-intro"><span className="eyebrow">05 / Get in touch</span><h2>What are you<br /><em>working on?</em><span>↗</span></h2><p>A rough idea is fine.<br />If you already have a site, send me the link and tell me what’s bothering you.</p><a className="email-link" data-track="contact_email" href="mailto:blaiseidoko@gmail.com">blaiseidoko@gmail.com ↗</a><a className="text-link" data-track="contact_whatsapp" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">Or start on WhatsApp <Arrow /></a></div>
        <ProjectBrief savedProjects={projects.filter(p=>saved.includes(p.id))}/>
      </section>
      <section className="faq-section"><span className="eyebrow">A few useful answers</span><div>{[
        ['Can you handle both design and development?', 'Yes. I can design the pages, build the features and get the site online. If you already have a designer or a development team, I can work with them too.'],
        ['How do you price a project?', 'Tell me what the site needs to do and when you need it. I’ll put together a price with the work included, so we both know what we’re agreeing to.'],
        ['What happens after launch?', 'I hand over the agreed files and access, and show you how to manage the site. We also agree on maintenance and any running costs, so there are no surprises later.']
      ].map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
    </main>
    <footer><div className="footer-top"><a href="#" className="footer-name" aria-label="Blaise home"><BrandLogo large/></a><p>Thanks for having a look.</p></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Blaise-Tech</span><div>{socials.map(s => <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a>)}</div><a href="/privacy">Visitor privacy</a><a href="#">Back to top ↑</a></div></footer>
    {project && <ProjectDialog key={`${project.id}-${project.initialScreen||0}`} project={project} onClose={() => setProject(null)} saved={saved.includes(project.id)} onSave={()=>toggleSave(project.id)} />}
    {commands && <CommandMenu onClose={()=>setCommands(false)} onProject={setProject}/>}
  </div>;
}
