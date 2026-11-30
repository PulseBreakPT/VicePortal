import {EditorialState} from './EditorialState';
import {useMemo,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {Shirt,Search,Plus,Trash2,Bookmark,Share2,ArrowUpRight,MapPin} from 'lucide-react';
import {entries} from '../../data/portal';
import {hideSpoiler} from '../../data/creatorRecords';
import {SiteSelect} from '../ui/site-select';
import {buildFashionIndex,classification,priceRange,normalizeSelection,estimate,filterFashion,parseShared,shareQuery} from './viceFitsModel.mjs';
import './ViceFits.css';

const KEY='vice-fits-looks-v1';
const readLooks=()=>{try{const data=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(data)?data.filter(v=>v&&typeof v.name==='string'&&Array.isArray(v.ids)).slice(0,50):[];}catch{return [];}};
const currency=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:2});
const priceLabel=p=>p?p.min===p.max?currency(p.min):currency(p.min)+'–'+currency(p.max):'Price not verified';
const allIndex=buildFashionIndex(entries);
export default function ViceFitsPage({atlas}){
 const {search}=useLocation();
 const index=useMemo(()=>buildFashionIndex([...allIndex.items,...allIndex.stores].filter(e=>!hideSpoiler(e,atlas.spoilers))),[atlas.spoilers]);
 const byId=useMemo(()=>new Map(index.items.map(e=>[e.id,e])),[index]);
 const [look,setLook]=useState(()=>search.includes('pieces=')?parseShared(search,byId):{name:'My look',character:'Unspecified',ids:[]});
 const [saved,setSaved]=useState(readLooks);
 const [query,setQuery]=useState(''),[category,setCategory]=useState('All'),[store,setStore]=useState('All'),[limit,setLimit]=useState(24),[view,setView]=useState('Pieces'),[notice,setNotice]=useState(''),[shareLink,setShareLink]=useState('');
 const ids=normalizeSelection(look.ids,byId);
 const selected=ids.map(id=>byId.get(id)),total=estimate(selected);
 const visible=useMemo(()=>filterFashion(index,{query,category,store}).filter(e=>view==='Outfits'?e.kind==='Outfit':e.kind!=='Outfit'),[index,query,category,store,view]);
 const categories=['All',...new Set(index.items.filter(e=>view==='Outfits'?e.kind==='Outfit':e.kind!=='Outfit').map(classification))].sort((a,b)=>a==='All'?-1:b==='All'?1:a.localeCompare(b));
 const availableStores=['All',...index.stores.map(s=>[s.id,s.title])];
 const update=(k,v)=>{setLook(old=>({...old,[k]:v}));setShareLink('');};
 const add=id=>{if(ids.includes(id)||ids.length>=30)return;update('ids',[...ids,id]);};
 const persist=next=>{try{localStorage.setItem(KEY,JSON.stringify(next));setSaved(next);setNotice('Wardrobe updated on this device.');}catch{setNotice('Browser storage is unavailable.');}};
 const save=()=>{if(!ids.length)return;const next={name:look.name.trim().slice(0,80)||'My look',character:look.character,ids};persist([next,...saved.filter(s=>JSON.stringify(s)!==JSON.stringify(next))].slice(0,50));};
 const share=async()=>{const url=new URL(window.location.href);url.search=shareQuery({...look,ids});url.hash='';setShareLink(url.href);try{await navigator.clipboard.writeText(url.href);setNotice('Share link copied.');}catch{setNotice('Copy the link below to share this look.');}};
 const changeView=v=>{setView(v);setCategory('All');setLimit(24);};
 return <section className="vice-fits" data-testid="vice-fits">
  <div data-card="panel" className="fits-intro"><div><span className="portal-kicker">THE WARDROBE</span><h2>Make the city your runway.</h2><p>Browse source-listed clothes and looks, track down the shops, and build a wardrobe without leaving the atlas.</p></div><div className="fits-count"><Shirt size={24}/><strong>{index.items.length.toLocaleString('en-US')}</strong><span>catalog entries</span></div></div>
  <div className="fits-links"><Link to="/archive/fashion">Fashion archive <ArrowUpRight size={14}/></Link><Link to="/archive/stores-services/clothing-stores">Clothing stores <ArrowUpRight size={14}/></Link><Link to="/archive/stores-services/beauty-salons">Beauty salons <ArrowUpRight size={14}/></Link><Link to="/archive/stores-services/tattoo-studios">Tattoo studios <ArrowUpRight size={14}/></Link></div>
  <div className="fits-layout">
   <div className="fits-library">
    <div className="fits-tabs" role="group" aria-label="Catalog view">{['Pieces','Outfits','Stores'].map(v=><button type="button" key={v} aria-pressed={view===v} onClick={()=>changeView(v)}>{v}</button>)}</div>
    <label className="portal-input fits-search"><Search size={18}/><input aria-label="Search fashion" placeholder="Find your next piece..." value={query} onChange={e=>{setQuery(e.target.value);setLimit(24);}}/></label>
    {view!=='Stores'&&<div className="fits-filters"><SiteSelect label="Clothing category" value={category} options={categories} onChange={v=>{setCategory(v);setLimit(24);}}/><SiteSelect label="Store" value={store} options={availableStores} searchable onChange={v=>{setStore(v);setLimit(24);}}/></div>}
    {view==='Stores'?<div className="fits-grid">{index.stores.filter(s=>s.title.toLowerCase().includes(query.toLowerCase())).map(s=><article data-card="compact" data-card-action key={s.id} className="fits-card"><MapPin size={22}/><Link to={s.path}><h3>{s.title}</h3></Link><small>{s.category}</small><button type="button" className="portal-button" onClick={()=>{changeView('Pieces');setQuery('');setStore(s.id);}}>Browse linked pieces</button></article>)}</div>:<>
    <p className="portal-muted" aria-live="polite">{visible.length.toLocaleString('en-US')} results</p><div className="fits-grid">{visible.slice(0,limit).map(e=><article data-card="compact" data-card-action key={e.id} className="fits-card">
     <Link to={e.path} className="fits-media">{e.image&&!e.placeholderImage?<img src={e.image} alt="" loading="lazy"/>:<Shirt size={34} aria-hidden="true"/>}</Link>
     <small>{classification(e)}</small><Link to={e.path}><h3>{e.title}</h3></Link><strong>{priceLabel(priceRange(e))}</strong>
     {index.matches.get(e.id)?.length?<div className="fits-shops">{index.matches.get(e.id).map(s=><Link key={s.id} to={s.path}><MapPin size={13}/>{s.title}</Link>)}</div>:<small>Store match not verified</small>}
     <button className="portal-button" type="button" disabled={ids.includes(e.id)||ids.length>=30} onClick={()=>add(e.id)}><Plus size={16}/>{ids.includes(e.id)?'Added':'Add to look'}</button>
    </article>)}</div>{!visible.length&&<EditorialState kind="fashion" title="No matching entries" description="Try another search or clothing filter."><button type="button" className="portal-button" onClick={()=>{setQuery('');setCategory('All');setStore('All');setLimit(24);}}>Reset filters</button></EditorialState>}{visible.length>limit&&<button className="portal-button fits-more" type="button" onClick={()=>setLimit(n=>n+24)}>Load more</button>}</>}
   </div>
   <aside data-card="panel" className="fits-builder" aria-label="Outfit planner">
    <span className="portal-kicker">OUTFIT PLANNER</span><h2>Your look</h2>
    <label className="fits-field">Look name<input value={look.name} maxLength={80} onChange={e=>update('name',e.target.value)}/></label>
    <div className="fits-field"><span>Character</span><SiteSelect label="Character" value={look.character} options={['Unspecified','Jason','Lucia']} onChange={v=>update('character',v)}/></div>
    <small>Character is a planning label. Compatibility and layering are not verified.</small>
    <div className="fits-selected">{selected.map(e=><div key={e.id}><Link to={e.path}>{e.title}</Link><span>{priceLabel(priceRange(e))}</span><button type="button" aria-label={'Remove '+e.title} onClick={()=>update('ids',ids.filter(id=>id!==e.id))}><Trash2 size={16}/></button></div>)}{!ids.length&&<EditorialState compact kind="fashion" title="Start your look" description="Add a piece or a catalog outfit to get started."/>}</div>
    <div className="fits-total"><span>Known listed cost</span><strong>{priceLabel(total)}</strong>{total.unknown>0&&<small>Excludes {total.unknown} item(s) without verified prices.</small>}<small>Outfit bundles and individual pieces may overlap; estimate only.</small></div>
    <div className="fits-actions"><button type="button" className="portal-button" disabled={!ids.length} onClick={save}><Bookmark size={16}/> Save</button><button type="button" className="portal-button" disabled={!ids.length} onClick={share}><Share2 size={16}/> Share</button><button type="button" disabled={!ids.length} onClick={()=>update('ids',[])}>Clear</button></div>
    {shareLink&&<label className="fits-field">Share link<input value={shareLink} readOnly onFocus={e=>e.target.select()}/></label>}<p role="status">{notice}</p>
    <h3>Saved looks</h3><small>Private to this browser. Share a link to send a look to someone else.</small>
    {saved.map((s,i)=><div className="fits-saved" key={i}><button type="button" onClick={()=>{setLook({name:s.name.slice(0,80),character:['Jason','Lucia','Unspecified'].includes(s.character)?s.character:'Unspecified',ids:normalizeSelection(s.ids,byId)});setShareLink('');}}>{s.name} · {normalizeSelection(s.ids,byId).length} items</button><button type="button" aria-label={'Delete '+s.name} onClick={()=>persist(saved.filter((_,n)=>n!==i))}><Trash2 size={15}/></button></div>)}
   </aside>
  </div>
  <p className="portal-muted">Data: <a href="https://gtatown.com/style" target="_blank" rel="noreferrer">GTA Town</a> and the existing atlas dossiers. Community outfit-sharing concept inspired by <a href="https://gtafits.com/" target="_blank" rel="noreferrer">GTA Fits</a>. No public user accounts, live rankings or game-save integration.</p>
 </section>;
}
