import {useEffect,useMemo,useRef,useState} from 'react';
import {Search,ArrowUpRight,Compass,X,ArrowDown,ArrowUp,CornerDownLeft,Map as MapIcon,Users,CarFront,Film,Crosshair,Radio,FileText} from 'lucide-react';
import {Dialog,DialogContent,DialogDescription,DialogTitle} from './ui/dialog';
import {entries} from '../data/portal';
import {hideSpoiler} from '../data/creatorRecords';
import {sections,sectionById} from '../data/sections';
import {legacyDestination,routePlan} from '../data/canonicalNavigation.mjs';
import {indexSearch,rankSearch} from './searchModel.mjs';

const destinations=[['map',MapIcon],['characters',Users],['vehicles',CarFront],['missions',Film],['weapons',Crosshair],['radio',Radio]];
const scopes=['All','Pages','Dossiers'];
const PAGE_SIZE=24;
let cachedIndex;
const searchIndex=()=>cachedIndex??=(indexSearch([...sections.filter(s=>routePlan(s.id)?.path!=='/'),...entries]));
function SearchImage({item}){
 const [failed,setFailed]=useState(false);
 const [fallback,setFallback]=useState(false);
 const src=fallback?item.imageFallback:item.image;
 return <span className="search-art" aria-hidden="true">{src&&!failed?<img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>{if(item.imageFallback&&!fallback)setFallback(true);else setFailed(true);}}/>:<Compass size={23}/>}</span>;
}
export const Overlays=({modal,setModal,query,setQuery,open,triggerRef,spoilers})=>{
 const visible=modal?.type==='search';
 const [scope,setScope]=useState('All');
 const [limit,setLimit]=useState(PAGE_SIZE);
 const inputRef=useRef(null),resultsRef=useRef(null);
 const filtered=useMemo(()=>visible?rankSearch(searchIndex(),query,scope,spoilers,hideSpoiler):[],[visible,query,scope,spoilers]);
 const quick=scope==='All'&&!query.trim();
 const featured=quick?destinations.map(([id,Icon])=>({item:sectionById[id],Icon})).filter(x=>x.item):[];
 const results=quick?filtered.filter(e=>e.kind==='Region'):filtered;
 const shown=results.slice(0,limit);
 const reset=()=>{setScope('All');setLimit(PAGE_SIZE);};
 const changeQuery=value=>{setQuery(value);setLimit(PAGE_SIZE);};
 const choose=item=>{reset();open({type:'detail',item:item.kind==='Section'?{...item,path:legacyDestination(item.id)||item.path}:item});};
 useEffect(()=>{if(visible)resultsRef.current?.scrollTo({top:0});},[query,scope,visible]);
 const resultButtons=()=>Array.from(resultsRef.current?.querySelectorAll('button[data-search-result]')||[]);
 const keyboard=event=>{
  if(event.nativeEvent.isComposing)return;
  const buttons=resultButtons(),at=buttons.indexOf(event.target);
  if(event.target===inputRef.current){
   if(event.key==='ArrowDown'&&buttons.length){event.preventDefault();buttons[0].focus();}
   if(event.key==='ArrowUp'&&buttons.length){event.preventDefault();buttons.at(-1).focus();}
   if(event.key==='Enter'&&buttons.length){event.preventDefault();buttons[0].click();}
  }else if(at>=0&&['ArrowDown','ArrowUp'].includes(event.key)){
   event.preventDefault();const next=at+(event.key==='ArrowDown'?1:-1);
   if(next<0||next>=buttons.length)inputRef.current?.focus();else buttons[next].focus();
  }
 };
 return <Dialog open={visible} onOpenChange={v=>{if(!v){setModal(null);reset();}}}><DialogContent className="atlas-modal modal-search va-editorial-search vice-search-editorial" overlayClassName="vice-search-backdrop" data-testid="atlas-modal" data-lenis-prevent onKeyDown={keyboard} onCloseAutoFocus={event=>{event.preventDefault();const target=triggerRef.current?.isConnected?triggerRef.current:document.querySelector('[data-testid="open-search"]');target?.focus({preventScroll:true});}}>
 <div className="search-command-shell">
  <header className="search-command-header">
   <div className="search-command-brand"><span className="search-brand-mark"><Compass size={18}/></span><span>VICE ATLAS <i/> FIELD GUIDE</span></div>
   <DialogTitle className="search-command-title" data-testid="list-title">Search the atlas<span>.</span></DialogTitle>
   <DialogDescription className="search-command-description" data-testid="list-description">Every corner of Leonida, at your fingertips.</DialogDescription>
   <div className="search-field"><Search size={22} aria-hidden="true"/><input ref={inputRef} autoFocus data-testid="catalog-search-input" aria-label="Search the atlas" value={query} onChange={e=>changeQuery(e.target.value)} placeholder="Characters, vehicles, locations…" autoComplete="off" spellCheck={false} enterKeyHint="search"/>{query?<button type="button" data-testid="search-clear-query" aria-label="Clear search" onClick={()=>{changeQuery('');inputRef.current?.focus();}}><X size={18}/></button>:<span className="search-input-key" aria-hidden="true">⌘ K</span>}</div>
   <div className="search-command-controls"><div className="search-scope-tabs" role="group" aria-label="Search scope">{scopes.map(s=><button type="button" key={s} aria-pressed={scope===s} data-testid={'search-scope-'+s.toLowerCase()} onClick={()=>{setScope(s);setLimit(PAGE_SIZE);}}>{s==='Dossiers'?'Records':s}</button>)}</div><span className="search-count" data-testid="search-result-count" aria-live="polite">{quick?'Explore Leonida':results.length.toLocaleString('en-US')+' '+(results.length===1?'match':'matches')}</span></div>
  </header>
  <div ref={resultsRef} className="search-command-results editorial-search-results" data-testid="search-results" data-lenis-prevent>
   {quick&&<section aria-label="Quick destinations"><h3 className="search-section-label">Quick destinations</h3><div className="search-quick-grid">{featured.map(({item,Icon})=><button type="button" data-search-result="" data-testid={'search-open-'+item.id.replaceAll('/','-')} key={item.id} className="search-quick-card" onClick={()=>choose(item)}><SearchImage item={item}/><span className="search-quick-shade"/><span className="search-quick-copy"><Icon size={16}/><strong>{item.title}</strong></span><ArrowUpRight className="search-quick-arrow" size={16}/></button>)}</div></section>}
   {shown.length>0&&<section aria-label={quick?'Regions':'Search matches'}><h3 className="search-section-label">{quick?'Explore the regions':query.trim()?'Best matches':scope==='Pages'?'Atlas destinations':'Archive records'}</h3><div className="search-match-list">{shown.map(item=><button type="button" className="portal-search-result search-match" data-search-result="" key={item.kind+'-'+item.id} data-testid={'search-open-'+item.id.replaceAll('/','-')} onClick={()=>choose(item)}><SearchImage item={item}/><span className="search-match-copy"><small>{item.kind==='Section'?'Destination':item.kind}</small><strong>{item.title}</strong>{item.category&&!item.spoiler&&item.category!==item.kind&&<span className="search-match-subtitle">{item.category}</span>}</span><ArrowUpRight size={19} aria-hidden="true"/></button>)}</div></section>}
   {shown.length<results.length&&<button type="button" className="search-load-more" data-testid="search-load-more" onClick={()=>setLimit(n=>n+PAGE_SIZE)}>Show more results <span>{shown.length} / {results.length.toLocaleString('en-US')}</span></button>}
   {!quick&&!results.length&&<div className="search-no-results" data-testid="catalog-empty-state"><span><FileText size={28}/></span><h3>Nothing on file.</h3><p>Try a different name, keyword or search scope.</p><button type="button" data-testid="search-clear" onClick={()=>{changeQuery('');reset();inputRef.current?.focus();}}>Reset search</button></div>}
  </div>
  <footer className="search-command-footer"><span><Compass size={14}/> LEONIDA / FIELD GUIDE</span><div className="search-key-guide" aria-hidden="true"><kbd><ArrowUp size={12}/><ArrowDown size={12}/></kbd> Navigate <kbd><CornerDownLeft size={13}/></kbd> Open <kbd>Esc</kbd> Close</div><span className="search-touch-guide">Tap a result to explore</span></footer>
 </div></DialogContent></Dialog>;
};
