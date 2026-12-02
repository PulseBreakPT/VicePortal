import {EditorialState} from './EditorialState';
import { useState,useEffect } from 'react';
import { Link,useLocation } from 'react-router-dom';
import { Search, Copy, Check } from 'lucide-react';
import { cheatCount,cheatPlatform,groupsForCheatRoute } from './cheatsData.mjs';
import {SaveButton} from '../AtlasUI';
import {inlineAnchor,inlineTarget,coalesceInlineItems} from '../../data/inlineCatalogue.mjs';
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
 useEffect(()=>{
  if(!target)return;
  setQuery('');setCategory('all');
  const frame=requestAnimationFrame(()=>document.getElementById(inlineAnchor(target))?.scrollIntoView?.({block:'start'}));
  return()=>cancelAnimationFrame(frame);
 },[target]);
 const visible=coalesceInlineItems(items.filter(item=>!hideSpoiler(item,atlas.spoilers)||item.id===target),target,atlas.saved);
 const rows=groups.flatMap(g=>g.records);
 const assigned=new Map(visible.map(e=>[e.id,rows.find(r=>e.source?.replace(/\/$/,'').split('/').pop()===r.id)||rows.find(r=>match(e,r))]));
 const matchedRows=new Map(rows.map(row=>[row.id,visible.filter(item=>assigned.get(item.id)===row)]));
 const unmatched=initial==='pc'?[]:visible.filter(item=>!assigned.get(item.id));
 const searchText=query.trim().toLowerCase();
 const prefix=platform==='xbox'?'LB + RB':'L1 + R1';
 const filtered=groups.filter(g=>category==='all'||category===g.id).map(g=>({...g,records:g.records.filter(r=>(r.name+' '+r.requirement+' '+r.effect+' '+matchedRows.get(r.id).map(e=>e.title).join(' ')).toLowerCase().includes(searchText))})).filter(g=>g.records.length);
 const total=filtered.reduce((n,g)=>n+g.records.length,0);
 const copy=async row=>{try{await navigator.clipboard.writeText(prefix+' · '+[...row.code].join(' '));setCopied(row.id);setCopyError(false);}catch{setCopyError(true);}};
 return <section className="cheats-index" data-testid="cheats-index">
  <header className="cheats-heading"><h1 data-testid="page-title">{initial==='pc'?'PC cheats':'GTA VI Cheats'}</h1><p>{initial==='pc'?'No verified PC cheat inputs are available.':'Story mode · '+cheatCount+' cheats · PS5 and Xbox Series X|S'}</p></header>
  {initial==='pc'?<p className="cheats-note">Console codes are not PC codes. <Link to="/guides/cheats">Browse the console list.</Link></p>:<>
  <div className="cheats-instructions"><h2>How to enter cheats</h2><p>Finish the main story, then unlock each cheat in Progress → Cheats. Open the in-game phone with D-pad Up, hold <strong>{prefix}</strong> and enter the D-pad sequence.</p><p><strong>Save first.</strong> Cheats disable saving and trophies or achievements during the session.</p></div>
  <div className="cheats-tools"><div className="cheats-platform" role="group" aria-label="Console">{[['ps5','PS5'],['xbox','Xbox Series X|S']].map(([id,label])=><button type="button" key={id} aria-pressed={platform===id} onClick={()=>{setPlatform(id);setCopied('');}} data-testid={'cheats-platform-'+id}>{label}</button>)}</div>
  <label className="cheats-search"><Search size={18}/><input aria-label="Search cheats" placeholder="Search cheats, effects or unlocks" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
  <nav className="cheats-categories" aria-label="Filter cheat category"><button type="button" aria-pressed={category==='all'} onClick={()=>setCategory('all')}>All</button>{groups.map(g=><button type="button" key={g.id} aria-pressed={category===g.id} onClick={()=>setCategory(g.id)}>{g.title} <span>{g.records.length}</span></button>)}</nav>
  <p className="cheats-count" aria-live="polite">{total} {total===1?'cheat':'cheats'} · Community reference. Reported inputs are not independently verified; use the in-game menu to check them.</p>
  {filtered.map(g=><section className="cheats-category" key={g.id} aria-labelledby={'cheats-'+g.id}><h2 id={'cheats-'+g.id}>{g.title} <span>{g.records.length}</span></h2><ul className="cheats-list">{g.records.map(row=><li key={row.id} data-testid="cheat-row" data-code-status={row.status}><div className="cheat-info">{matchedRows.get(row.id).map(e=><span key={e.id} id={inlineAnchor(e.id)} className="cheat-anchor"/>)}<h3>{row.name}</h3><p className="cheat-effect" data-testid="cheat-effect">{row.effect}</p><p><strong>How to unlock:</strong> {row.requirement}</p>{row.note&&<p className="cheat-note">{row.note}</p>}{matchedRows.get(row.id)[0]&&<SaveButton item={matchedRows.get(row.id)[0]} saved={atlas.saved} toggleSave={atlas.toggleSave} text compact prefix="cheat-save"/>}</div><div className="cheat-input"><div className="cheat-code-label"><span>{prefix}</span><span>{row.status==='source-listed'?'Source-listed input':'Reported · unverified'}</span></div><div className="cheat-code"><code aria-label={[...row.code].join(' ')}>{[...row.code].map((d,i)=><span key={i}>{d}</span>)}</code><button type="button" onClick={()=>copy(row)} aria-label={'Copy '+row.name+' code'} title="Copy code">{copied===row.id?<Check size={18}/>:<Copy size={18}/>}</button></div></div></li>)}</ul></section>)}
  {!total&&<EditorialState kind="search" title="No cheats match your search." description="Try another keyword or category."><button type="button" className="portal-button" onClick={()=>{setQuery('');setCategory('all');}}>Reset filters</button></EditorialState>}{copyError&&<p role="status" className="editorial-notice">Copy unavailable. Select the sequence manually.</p>}
  </>}
 {category==='all'&&unmatched.some(e=>[e.title,e.description].join(' ').toLowerCase().includes(searchText))&&<section className="inline-extra"><h2>Other documented cheats</h2><ul className="cheats-list">{unmatched.filter(e=>[e.title,e.description].join(' ').toLowerCase().includes(searchText)).map(e=><li key={e.id} id={inlineAnchor(e.id)}><div className="cheat-info">{hideSpoiler(e,atlas.spoilers)?<p>Story-sensitive information is hidden.</p>:<><h3>{e.title}</h3>{e.description&&<p className="cheat-effect">{e.description}</p>}{(e.attributes?.['Unlock requirement']||e.attributes?.Requirement)&&<p><strong>How to unlock:</strong> {e.attributes['Unlock requirement']||e.attributes.Requirement}</p>}<SaveButton item={e} saved={atlas.saved} toggleSave={atlas.toggleSave} text compact prefix="cheat-save"/></>}</div></li>)}</ul></section>}
 </section>;
}
