import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Download, Eye, Info, Link2, Activity, BookOpen, ClipboardList, MapPin, Music2, Users, Images, ShoppingBag } from 'lucide-react';
import { sourceLabel } from '../../../data/sections';
import { PerformanceMeter } from './PerformanceMeter';
import { performanceScale } from './performanceModel.mjs';
import { sectionDisplay } from './detailPresentation.mjs';
import { fieldPresentation } from './adaptiveDossier.mjs';

const chapterIcons={performance:Activity,overview:BookOpen,fields:ClipboardList,map:MapPin,tracklist:Music2,relationships:Users,media:Images,acquisition:ShoppingBag};
const display=value=>typeof value==='object'&&value!==null?JSON.stringify(value):String(value??'');
const fieldId=name=>name.toLowerCase().replaceAll(' ','-');
const FactValue=({name,value})=>{
 const mode=fieldPresentation(name,value);
 if(mode==='list'||mode==='ordered'){const List=mode==='ordered'?'ol':'ul';return <List className="adaptive-fact-list">{value.map((v,i)=><li key={i}>{display(v)}</li>)}</List>;}
 if(mode==='object')return <dl className="adaptive-fact-object">{Object.entries(value).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{display(v)}</dd></div>)}</dl>;
 return <span className="adaptive-fact-text">{display(value)}</span>;
};
const FactRows=({rows})=><dl className="record-specifications">{rows.map(({name,value})=><div key={name}><dt>{name}</dt><dd data-testid={`detail-attribute-${fieldId(name)}`}><FactValue name={name} value={value}/></dd></div>)}</dl>;
const PerformanceRows=({rows})=>{
 const scaled=rows.filter(r=>performanceScale(r.value));const unscaled=rows.filter(r=>!performanceScale(r.value));
 return <>{scaled.length>0&&<div className="weapon-stat-grid performance-instruments">{scaled.map(r=>{const scale=performanceScale(r.value);return <PerformanceMeter key={r.name} label={r.name} value={scale.value} max={scale.max} displayValue={display(r.value)}/>;})}</div>}{unscaled.length>0&&<FactRows rows={unscaled}/>}</>;
};
const StatMeters=({meters})=><div className="weapon-stat-grid performance-instruments">{meters.map(({id,label,value,max})=><PerformanceMeter key={id} label={label} value={value} max={max}/>)}</div>;
const Overview=({section,item,atlas})=>section.locked?<div className="record-spoiler" data-testid="story-protection"><Eye size={24}/><div><h3 data-testid="spoiler-protection-heading">Story under wraps</h3><p>Backstories and plot details stay hidden while spoilers are off.</p><button className="portal-button" data-testid="reveal-character-story" onClick={()=>atlas.setSpoilers(true)}>Show story details<Eye size={16}/></button></div></div>:<><div className="record-prose">{section.paragraphs.map((text,i)=><p key={i} className={i===0?'record-lead':undefined} data-testid={i===0?'detail-description':`detail-paragraph-${i-1}`}>{text}</p>)}{section.tags.length>0&&<ul className="record-tags" data-testid="detail-facts">{section.tags.map((tag,i)=><li key={i}>{display(tag)}</li>)}</ul>}</div>{item.kind==='Video'&&<p className="record-footnote" data-testid="trailer-help">Playback is provided by YouTube. If unavailable, open the source video.</p>}</>;
const ContextGallery=({context})=><figure className="record-context-image" data-testid="detail-contextual-image"><img src={context.image} alt={context.caption||'Contextual image'} loading="lazy" referrerPolicy="no-referrer" style={{width:'100%',height:'auto',borderRadius:'8px'}} onError={e=>{e.currentTarget.hidden=true;}}/><figcaption>{context.caption}{context.source&&<a href={context.source} target="_blank" rel="noreferrer"> Source <ArrowUpRight size={14}/></a>}</figcaption></figure>;
const SourcePanel=({item,view})=>{
 const media=['Image','Artwork'].includes(item.kind);
 const note=item.creatorDataset==='universal'||item.creatorDataset==='github-v3'||item.creatorDataset==='master-music'||item.dataCredit&&item.dataCredit!=='GTA Town'?'Community reference from the credited dataset. Source units, historical dates and uncertainty are preserved.':item.creatorDataset?.startsWith('gtatown')||item.dataCredit==='GTA Town'?'Community data from the linked GTA Town reference. Unavailable fields are not inferred; consult the source for licensing.':item.status==='Community reference'?'Community research. Claims are attributed to the linked references.':item.status==='Fan editorial'?'Independent commentary on public material.':item.status==='Visual spotlight'?'Image reference only; appearance does not establish specifications or availability.':'Based on public source material. The linked reference takes precedence over this summary.';
 return <aside id="record-source" className="record-source">{item.gtaTownRecordUrl&&<a className="vp-exact-data-credit" href={item.gtaTownRecordUrl} target="_blank" rel="noopener noreferrer" data-testid="exact-data-credit">Data: GTA Town <ArrowUpRight size={14} aria-hidden="true"/></a>}<details className="record-provenance"><summary className="record-source-heading"><Link2 size={18}/><span>References & licensing</span></summary><h2 data-testid="detail-source-label">{sourceLabel(item.source)}</h2><p data-testid="detail-disclaimer">{note}</p>{item.source&&<a className="record-source-button" href={item.source} target="_blank" rel="noreferrer" data-testid="detail-official-source">{item.kind==='Video'?'Watch on YouTube':'Open data source'}<ArrowUpRight size={17}/></a>}{view.relatedSources.length>0&&<div className="record-related-sources"><h3>Follow the sources</h3>{view.relatedSources.map(s=><p key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label||s.url} <ArrowUpRight size={14}/></a></p>)}</div>}{view.sourceFacts.length>0&&<FactRows rows={view.sourceFacts}/>}
 {item.verifiedOn&&<p className="record-footnote">Sources checked: {item.verifiedOn}</p>}{media&&<a className="record-source-download" href={item.image} download data-testid="detail-download"><Download size={16}/>Download image</a>}<p className="record-rights-note" data-testid="detail-rights-note">Images belong to their respective rights holders.</p>{item.imageSource&&<p className="record-footnote">Image reference: {item.imageSource}</p>}{item.dataCredit&&<p className="record-footnote">Data: {item.dataCredit}</p>}</details></aside>;
};
const dossierGrouping=(kind,sections)=>{
 const label=kind==='Vehicle'?'Vehicle details':kind==='Character'?'Character details':null;
 const primary=label?sections.filter(s=>s.mode==='overview'||(kind==='Vehicle'&&s.mode==='performance')):sections;
 return {label,primary,grouped:label?sections.filter(s=>!primary.includes(s)):[]};
};
export function DossierContent({item,atlas,view,related=[],connections=[]}){
 const {hash}=useLocation();
 const disclosure=useRef(null);
 const {label,primary,grouped}=dossierGrouping(item.kind,view.sections);
 const ordered=[...primary,...grouped];
 const groupedIds=new Set(grouped.map(s=>s.id));
 useEffect(()=>{
  if(!disclosure.current||!hash||!grouped.some(s=>'#'+s.id===hash))return;
  disclosure.current.open=true;
 },[hash,grouped]);
 const chapter=s=>{const style=sectionDisplay(s);const Icon=chapterIcons[style];return <section id={s.id} key={s.id} className="record-reading-section" data-dossier-section={s.mode} data-adaptive-section={s.id} data-chapter-style={style}><div className="record-section-title"><span className="fieldguide-chapter-icon" aria-hidden="true"><Icon size={17}/></span><h2 data-testid={s.mode==='overview'?'detail-overview-heading':s.id==='record-specifications'?'detail-specifications-heading':undefined}>{s.title}</h2></div>
 {s.mode==='overview'?<Overview section={s} item={item} atlas={atlas}/>:s.mode==='gallery'?<ContextGallery context={s.context}/>:s.mode==='spoiler'?<details><summary>Reveal details</summary><FactRows rows={s.rows}/></details>:<>{s.meters.length>0&&<><StatMeters meters={s.meters}/><p className="record-footnote"><Info size={14}/>Community-reported 0–10 ratings, not measured speed or timings.</p></>}{s.rows.length>0&&(s.mode==='performance'?<PerformanceRows rows={s.rows}/>:<FactRows rows={s.rows}/>)}{s.mode==='performance'&&item.kind==='Weapon'&&<p className="record-footnote"><Info size={14}/>Values use the source's original units and scales; they are not independently measured ballistics.</p>}</>}
 </section>;};
 return <>
 <div className="editorial-chapter-nav adaptive-chapter-nav" data-testid="adaptive-section-nav"><span className="editorial-chapter-nav-label">On this page</span><nav className="record-section-nav universal-dossier-nav" aria-label="On this page">{ordered.map(s=><a key={s.id} onClick={()=>{if(groupedIds.has(s.id)&&disclosure.current)disclosure.current.open=true;}} href={'#'+s.id} data-testid={s.id==='record-overview'?'detail-jump-overview':undefined}>{s.title}</a>)}{connections.length>0&&<a href="#record-cross-references">Catalogue links</a>}{related.length>0&&<a href="#record-related" data-testid="detail-jump-connections">Related</a>}<a href="#record-source" data-testid="detail-jump-source">References</a></nav></div>
 <div className={`record-reading-grid ${item.kind==='Weapon'?'weapon-reading-grid':''}`}><div className="record-main-text">
  {primary.map(chapter)}
  {grouped.length>0&&<details ref={disclosure} className="vp-dossier-disclosure" data-testid="dossier-grouped-sections">
   <summary><span><strong>{label}</strong><small>{grouped.length} {grouped.length===1?'section':'sections'}</small></span><ChevronDown size={20} aria-hidden="true"/></summary>
   <div>{grouped.map(chapter)}</div>
  </details>}
 </div><SourcePanel item={item} view={view}/></div>
 </>;
}
