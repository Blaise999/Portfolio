"use client";
import { ProjectFacts } from "./ProjectEvidence";
import { useState } from 'react';
import { projectStories } from '@/data/projectStories';
export default function ProjectChapter({project:p,number,category,onOpen,saved,onSave}) {
 const [screen,setScreen]=useState(Math.max(0,p.screens.findIndex(s=>s.file===p.hero)));
 const s=p.screens[screen], story=projectStories[p.id];
 return <article className="project-chapter" id={`project-${p.id}`} aria-labelledby={`title-${p.id}`}>
  <header className="chapter-header"><span className="eyebrow">{String(number).padStart(2,'0')} / {category} / {p.year}</span><h3 id={`title-${p.id}`}>{p.title}</h3><p>{p.subtitle}</p><ProjectFacts project={p} compact/></header>
  <div className="chapter-layout">
   <div className="chapter-writing"><section><h4>The brief</h4><p>{story.brief}</p></section><section><h4>Design decisions</h4><p>{story.approach}</p></section><section className="chapter-value"><h4>{p.id==='novatrade'||p.id==='horizon-finance'?'What this demonstrates':'What changed for the client'}</h4><p>{story.value}</p></section><div className="chapter-actions"><a href={`/work/${p.id}`}>Read the full case study ↗</a><button onClick={onSave} aria-pressed={saved}>{saved?'Saved ✓':'Save as a reference +'}</button></div></div>
   <div className="chapter-visuals"><figure><button className="chapter-image" onClick={()=>onOpen({...p,initialScreen:screen})} aria-label={`Enlarge ${p.title}: ${s.name}`}><img src={`/images/${s.file}`} width={s.width} height={s.height} alt={`${p.title}: ${s.name}`} loading="lazy"/><span>Open image ↗</span></button><figcaption><strong>{s.name}</strong><p>{s.desc}</p></figcaption></figure><div className="chapter-controls"><button disabled={p.screens.length<2} onClick={()=>setScreen(n=>(n-1+p.screens.length)%p.screens.length)} aria-label={`Previous ${p.title} screenshot`}>←</button><span aria-live="polite">{screen+1} / {p.screens.length} — {p.title}</span><button disabled={p.screens.length<2} onClick={()=>setScreen(n=>(n+1)%p.screens.length)} aria-label={`Next ${p.title} screenshot`}>→</button></div><div className="chapter-thumbs" aria-label={`${p.title} screenshots`}>{p.screens.map((shot,i)=><button key={shot.file} onClick={()=>setScreen(i)} aria-pressed={screen===i} aria-label={`${p.title}: ${shot.name}`}><img src={`/images/${shot.file}`} width={shot.width} height={shot.height} alt="" loading="lazy"/></button>)}</div></div>
  </div>
 </article>;
}
