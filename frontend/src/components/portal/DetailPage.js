import {TownSectionTabs} from '../TownMasthead';
import { NeonCipher } from '../NeonCipher';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Share2 } from 'lucide-react';
import { toast } from 'sonner';
import { SaveButton, Reveal } from '../AtlasUI';
import { entries, checklist } from '../../data/portal';
import {hideSpoiler} from '../../data/creatorRecords';
import { sectionById } from '../../data/sections';
import { Breadcrumbs } from './PortalLayout';
import { CatalogCard } from './CatalogGrid';
import { DossierMedia } from './dossier/DossierMedia';
import { DossierMeta, typeLabel } from './dossier/DossierMeta';
import { DossierContent } from './dossier/DossierContent';
import { DossierPager } from './dossier/DossierPager';
import { buildDossier } from './dossier/universalDossier.mjs';
import { entryThemeFor, entryThemeStyle } from '../../data/locationThemes';
import {createConnectionIndex,dossierConnections,dossierMapLink} from './dossier/entityConnections.mjs';
import {DossierConnections,DossierMapAction} from './dossier/DossierConnections';
import './dossier/AdaptiveDossier.css';
import './dossier/DossierFieldGuide.css';
import { detailTemplate } from './dossier/detailPresentation.mjs';
const connectionIndexes=new Map();
function connectionIndex(spoilers){const key=Boolean(spoilers);if(!connectionIndexes.has(key))connectionIndexes.set(key,createConnectionIndex(entries.filter(e=>!hideSpoiler(e,key)),key));return connectionIndexes.get(key);}

export default function DetailPage({item,atlas}) {
  const [expanded,setExpanded]=useState(false);
  const [dimensions,setDimensions]=useState(null);
  const section=sectionById[item.collections[0]]||sectionById.archive;
  const peers=entries.filter(e=>e.kind===item.kind&&!hideSpoiler(e,atlas.spoilers));
  const relationshipIds=atlas.spoilers?(item.relatedCharacterIds||[]):[];
  const peerIndex=peers.findIndex(e=>e.id===item.id);
  const adjacent=new Set(peers.length>1&&peerIndex>=0?[peers[(peerIndex-1+peers.length)%peers.length].id,peers[(peerIndex+1)%peers.length].id]:[]);
  const related=peers.filter(e=>e.id!==item.id&&(!adjacent.has(e.id)||relationshipIds.includes(e.id))).sort((a,b)=>Number(relationshipIds.includes(b.id))-Number(relationshipIds.includes(a.id))||Number(b.collections.some(c=>item.collections.includes(c)))-Number(a.collections.some(c=>item.collections.includes(c)))).slice(0,Math.max(3,relationshipIds.length));
  const task=checklist.find(t=>t.path===item.path);
  const share=async()=>{try{await navigator.clipboard.writeText(new URL(window.location.pathname,window.location.origin).href);toast.success('Page link copied.');}catch{toast.error('Could not copy. You can share the page address instead.');}};
  const view=useMemo(()=>buildDossier(item,atlas.spoilers),[item,atlas.spoilers]);
  const template=detailTemplate(item);
  const {subtitle}=view;
  const connections=useMemo(()=>dossierConnections(item,view,connectionIndex(atlas.spoilers)),[item,view,atlas.spoilers]);
  const mapReference=dossierMapLink(item,view);
  const meta={...item,attributes:Object.fromEntries(view.facts.map(({name,value})=>[name,value])),description:'',paragraphs:view.sections.flatMap(s=>s.paragraphs||[])};
  const mode=item.kind==='Radio station'?'radio':item.kind==='Character'?'person':item.kind==='Weapon'?'weapon':item.kind==='Vehicle'?'object':['Image','Artwork'].includes(item.kind)?'gallery':item.kind==='Video'?'video':'landscape';
  const entryTheme=entryThemeFor(item);
  return <article data-dossier-layout={mode} data-detail-template={template} data-adaptive-profile={view.profile.id} className={`dossier-v2 record-${mode} ${entryTheme?`${entryTheme.kind}-detail-theme`:''}`} data-entry-theme={entryTheme?.label} data-record-kind={item.kind} style={entryThemeStyle(item)} data-testid="dossier-page"><Breadcrumbs section={section} item={item}/>
    <div className={`va-dossier-opening ${['Vehicle','Weapon','Radio station'].includes(item.kind)&&!expanded?'va-technical-scene ':''}${['Character','Region'].includes(item.kind)&&!item.placeholderImage&&item.image&&!expanded?'va-profile-scene':''}`}><header className="record-heading"><div className="record-heading-copy"><div className="record-heading-kicker"><span data-testid="detail-kind">{typeLabel(item)}</span><span className={`record-status-label ${item.status==='Official source'?'is-official':''}`} data-testid="detail-status">{item.status}</span></div><h1 data-testid="detail-title"><NeonCipher value={item.title} block/></h1>{subtitle&&<p data-testid="detail-subtitle">{subtitle}</p>}</div><div className="record-heading-actions"><SaveButton item={item} saved={atlas.saved} toggleSave={atlas.toggleSave} prefix="detail-save" text compact/><button type="button" className="record-share" title="Copy page link" aria-label="Copy page link" onClick={share} data-testid="detail-share"><Share2 size={17}/></button></div></header>
    <div className={`record-stage ${expanded?'is-expanded':''}`} data-testid="detail-stage"><DossierMedia key={item.id} item={item} expanded={expanded} setExpanded={setExpanded} onDimensions={setDimensions}/><DossierMeta item={meta} section={section} atlas={atlas} task={task} dimensions={dimensions} profile={view.profile}/></div></div>
    <TownSectionTabs parent={section.path}/>
    <DossierMapAction map={mapReference}/>
    <DossierContent item={item} atlas={atlas} view={view} related={related} connections={connections}/>
    <DossierConnections key={item.id} connections={connections} template={template}/>
    {related.length>0&&<section id="record-related" className="record-related"><div className="record-related-heading"><div><span className="portal-kicker">{section.title}</span><h2 data-testid="detail-related-heading">{item.kind==='Weapon'?'Related weapons':item.kind==='Character'&&relationshipIds.length?'Connections and related profiles':'Connected files'}</h2></div><Link to={section.path} data-testid="detail-back-to-collection">Back to the collection<ArrowUpRight size={18}/></Link></div><div className="portal-grid">{related.map((entry,i)=><Reveal key={entry.id} delay={i*.05}><CatalogCard item={entry} atlas={atlas} prefix="related"/></Reveal>)}</div></section>}
    {peers.length<2&&!related.length&&<Link className="record-return" to={section.path} data-testid="detail-back-to-collection">Back to {section.title.toLowerCase()}<ArrowRight size={17}/></Link>}
    <DossierPager item={item} peers={peers} section={section}/>
  </article>;
}
