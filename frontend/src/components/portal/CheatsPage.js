import {EditorialState} from './EditorialState';
import { useState,useEffect } from 'react';
import { Link,useLocation } from 'react-router-dom';
import { Search, Copy, Check } from 'lucide-react';
import { cheatCount,cheatPlatform,groupsForCheatRoute } from './cheatsData.mjs';
import {InlineRecord} from './InlineRecord';
import {inlineTarget,coalesceInlineItems} from '../../data/inlineCatalogue.mjs';
import {hideSpoiler} from '../../data/creatorRecords';
import './CheatsPage.css';
const normalize=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const match=(item,row)=>normalize(item.title)===normalize(row.name)||item.source?.replace(/\/$/,'').split('/').pop()===row.id;
export default function CheatsPage({section,items=[],atlas}){
 const initial=cheatPlatform(section.id);
 const [platform,setPlatform]=useState(initial);
 const [query,setQuery]=useState('');
 const [category,setCategory]=useState('all');
 const [copied,setCopied]=useState('');
 const [copyError,setCopyError]=useState(false);
 const groups=groupsForCheatRoute(section.id);
 const {hash}=useLocation();const target=inlineTarget(hash);
 useEffect(()=>{if(target){setQuery('');setCategory('all');}},[target]);
 const visible=coalesceInlineItems(items.filter(item=>!hideSpoiler(item,atlas.spoilers)||item.id===target),target,atlas.saved);
 const rows=groups.flatMap(g=>g.records);
 const assigned=new Map(visible.map(e=>[e.id,rows.find(r=>e.source?.replace(/\/$/,'').split('/').pop()===r.id)||rows.find(r=>match(e,r))]));
 const unmatched=visible.filter(item=>!assigned.get(item.id)||initial==='pc');
 const prefix=platform==='xbox'?'LB + RB':'L1 + R1';
 const filtered=groups.filter(g=>category==='all'||category===g.id).map(g=>({...g,records:g.records.filter(r=>(r.name+' '+r.requirement+' '+visible.filter(e=>assigned.get(e.id)===r).map(e=>e.title).join(' ')).toLowerCase().includes(query.trim().toLowerCase()))})).filter(g=>g.records.length);
 const total=filtered.reduce((n,g)=>n+g.records.length,0);
 const copy=async row=>{try{await navigator.clipboard.writeText(prefix+' · '+[...row.code].join(' '));setCopied(row.id);setCopyError(false);}catch{setCopyError(true);}};
 return <section className="cheats-index" data-testid="cheats-index">
  <header className="cheats-heading"><h1 data-testid="page-title">{initial==='pc'?'PC cheats':'GTA VI Cheats'}</h1><p>{initial==='pc'?'No verified PC cheat inputs are available.':'Story mode · '+cheatCount+' cheats · PS5 and Xbox Series X|S'}</p></header>
  {initial==='pc'?<p className="cheats-note">Console codes are not PC codes. <Link to="/guides/cheats">Browse the console list.</Link></p>:<>
  <div className="cheats-instructions"><h2>How to enter cheats</h2><p>Finish the main story, then unlock each cheat in Progress → Cheats. Open the in-game phone with D-pad Up, hold <strong>{prefix}</strong> and enter the D-pad sequence.</p><p><strong>Save first.</strong> Cheats disable saving and trophies or achievements during the session.</p></div>
  <div className="cheats-tools"><div className="cheats-platform" role="group" aria-label="Console">{[['ps5','PS5'],['xbox','Xbox Series X|S']].map(([id,label])=><button type="button" key={id} aria-pressed={platform===id} onClick={()=>{setPlatform(id);setCopied('');}} data-testid={'cheats-platform-'+id}>{label}</button>)}</div>
  <label className="cheats-search"><Search size={18}/><input aria-label="Search cheats" placeholder="Search cheats or requirements" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
  <nav className="cheats-categories" aria-label="Filter cheat category"><button type="button" aria-pressed={category==='all'} onClick={()=>setCategory('all')}>All</button>{groups.map(g=><button type="button" key={g.id} aria-pressed={category===g.id} onClick={()=>setCategory(g.id)}>{g.title} <span>{g.records.length}</span></button>)}</nav>
  <p className="cheats-count" aria-live="polite">{total} {total===1?'cheat':'cheats'} · Community reference. Reported inputs are not independently verified; use the in-game menu to check them.</p>
  {filtered.map(g=><section className="cheats-category" key={g.id} aria-labelledby={'cheats-'+g.id}><h2 id={'cheats-'+g.id}>{g.title} <span>{g.records.length}</span></h2><ul className="cheats-list">{g.records.map(row=><li key={row.id} data-testid="cheat-row" data-code-status={row.status}><div className="cheat-info"><h3>{row.name}</h3><p><strong>Unlock:</strong> {row.requirement}</p>{row.note&&<p className="cheat-note">{row.note}</p>}<details className="record-provenance"><summary>Reference</summary><a href={row.source} target="_blank" rel="noreferrer">GTA Town reference</a></details>{visible.filter(e=>assigned.get(e.id)===row).map(e=><InlineRecord key={e.id} item={e} atlas={atlas} prefix="cheat" label="Details"/>)}</div><div className="cheat-input"><div className="cheat-code-label"><span>{prefix}</span><span>{row.status==='source-listed'?'Source-listed input':'Reported · unverified'}</span></div><div className="cheat-code"><code aria-label={[...row.code].join(' ')}>{[...row.code].map((d,i)=><span key={i}>{d}</span>)}</code><button type="button" onClick={()=>copy(row)} aria-label={'Copy '+row.name+' code'} title="Copy code">{copied===row.id?<Check size={18}/>:<Copy size={18}/>}</button></div></div></li>)}</ul></section>)}
  {!total&&<EditorialState kind="search" title="No cheats match your search." description="Try another keyword or category."><button type="button" className="portal-button" onClick={()=>{setQuery('');setCategory('all');}}>Reset filters</button></EditorialState>}{copyError&&<p role="status" className="editorial-notice">Copy unavailable. Select the sequence manually.</p>}
  <footer className="cheats-sources"><details><summary>References & verification</summary><p>Unlocks and source-listed codes: <a href="https://gtatown.com/cheats" target="_blank" rel="noreferrer">GTA Town</a> (unofficial). Reported codes are retained separately pending verification. <a href="https://gtamap.io/gta-6-cheats/" target="_blank" rel="noreferrer">Additional community guide</a>.</p></details></footer>
  </>}
 {category==='all'&&unmatched.some(e=>e.title.toLowerCase().includes(query.trim().toLowerCase()))&&<section className="inline-extra"><h2>Additional source records</h2>{unmatched.filter(e=>e.title.toLowerCase().includes(query.trim().toLowerCase())).map(e=><InlineRecord key={e.id} item={e} atlas={atlas} prefix="cheat"/>)}</section>}
 </section>;
}
