"use client";
import { ProjectFacts } from "./ProjectEvidence";
import { useState } from 'react';
const notes = {
  "505-state-street": "I split the gallery into apartments and shared spaces. That roof terrace belongs to the whole building.",
  "dbi": "I put the link to submit an assignment in the header so returning clients can skip the company introduction.",
  "fruche": "The campaign photos fill the screen. Once you find a look you like, you can browse the individual pieces.",
  "elalan": "I used the buildings as the index to the firm’s work. Pick a project to see the rest of its photographs.",
  "fyn": "I wanted you to see a dish up close before you saw the room it’s served in. The reservation link stays within reach.",
  "delborough": "I grouped the photos by room and suite so you can compare where you’d be staying before you book.",
  "aurelia-hotel": "Pick your dates and a room. The booking screen shows the total for the stay, the deposit and the balance you’ll owe later.",
  "idoko-valuation": "A surveyor needs to see the property details before quoting a fee. I put the document upload first. Clients come back to the same portal to pay and pick up their report.",
  "lumina": "I put the close-ups beside the purchase options so you can check the details without leaving the product page.",
  "aurora-nft": "I split publishing into steps so artists can check their artwork and its details before opening their wallet.",
  "horizon-finance": "In this banking concept, the last screen before a transfer puts the recipient and amount together for a final check.",
  "novatrade": "I kept the chart visible beside the order ticket. This is a trading interface concept with no live orders.",
  "evermore-hospital": "Patients pick a department, then a doctor and an appointment time. The hospital directory is there if they’re unsure where to start.",
  "globaledge": "Most people arriving with a tracking number need one field. I gave it the first spot on the page and kept the longer booking form separate."
};
export default function ProjectChapter({project:p,number,category,onOpen,saved,onSave}) {
 const [screen,setScreen]=useState(Math.max(0,p.screens.findIndex(s=>s.file===p.hero)));
 const s=p.screens[screen];
 return <article className="project-chapter" id={`project-${p.id}`} aria-labelledby={`title-${p.id}`}>
  <header className="chapter-header"><span className="eyebrow">{String(number).padStart(2,'0')} / {category} / {p.year}</span><h3 id={`title-${p.id}`}>{p.title}</h3><ProjectFacts project={p} compact/></header>
  <div className="chapter-layout">
   <div className="chapter-writing"><section><p>{notes[p.id]}</p></section><div className="chapter-actions"><a href={`/work/${p.id}`}>Read the full case study ↗</a><button onClick={onSave} aria-pressed={saved}>{saved?'Saved ✓':'Save as a reference +'}</button></div></div>
   <div className="chapter-visuals"><figure><button className="chapter-image" onClick={()=>onOpen({...p,initialScreen:screen})} aria-label={`Enlarge ${p.title}: ${s.name}`}><img src={`/images/${s.file}`} width={s.width} height={s.height} alt={`${p.title}: ${s.name}`} loading="lazy"/><span>Open image ↗</span></button><figcaption><strong>{s.name}</strong><p>{s.desc}</p></figcaption></figure><div className="chapter-controls"><button disabled={p.screens.length<2} onClick={()=>setScreen(n=>(n-1+p.screens.length)%p.screens.length)} aria-label={`Previous ${p.title} screenshot`}>←</button><span aria-live="polite">{screen+1} / {p.screens.length} — {p.title}</span><button disabled={p.screens.length<2} onClick={()=>setScreen(n=>(n+1)%p.screens.length)} aria-label={`Next ${p.title} screenshot`}>→</button></div><div className="chapter-thumbs" aria-label={`${p.title} screenshots`}>{p.screens.map((shot,i)=><button key={shot.file} onClick={()=>setScreen(i)} aria-pressed={screen===i} aria-label={`${p.title}: ${shot.name}`}><img src={`/images/${shot.file}`} width={shot.width} height={shot.height} alt="" loading="lazy"/></button>)}</div></div>
  </div>
 </article>;
}
