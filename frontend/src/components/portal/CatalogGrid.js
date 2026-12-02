import {EditorialState} from './EditorialState';
import { captureCardFlight } from '../../hooks/useCardFlight';
import { NeonCipher } from '../NeonCipher';
import { useEffect,useMemo,useState } from 'react';
import { Link,useLocation } from 'react-router-dom';
import { ArrowUpRight, Search, SlidersHorizontal, X, LayoutGrid, List, Rows3, ChevronDown, Play } from 'lucide-react';
import { SaveButton } from '../AtlasUI';
import { SiteSelect } from '../ui/site-select';
import { Popover,PopoverTrigger,PopoverContent } from '../ui/popover';
import { Checkbox } from '../ui/checkbox';
import { PAGE_SIZE,collectionDefaults,visibleItems,layoutFor,groupFor,filterItems,makeGroups,takeGroups,cardSubtitle } from './catalogueModel.mjs';
import { entryThemeFor, entryThemeStyle } from '../../data/locationThemes';
import {inlineSection,inlineTarget,prioritizeInline,coalesceInlineItems} from '../../data/inlineCatalogue.mjs';
import {InlineRecord,InlineRecordBody} from './InlineRecord';
import {catalogueFacts} from './cataloguePresentation.mjs';
import './AdaptiveCatalogue.css';

export const CatalogCard = ({item,atlas,prefix='catalog',order=0,groupLabel='',showKind=true,collectionCredit=false}) => {
  const [mediaState,setMediaState]=useState('pending');
  const subtitle=cardSubtitle(item,groupLabel,atlas.spoilers);
  const entryTheme=entryThemeFor(item);
  return <article data-card="catalog" data-card-action data-media-evidence={item.placeholderImage?"placeholder":"reference"} data-record-kind={item.kind} data-cinema-order={order} data-entry-theme={entryTheme?.label} style={{'--cinema-order':Math.min(order,11),...entryThemeStyle(item)}} className={`portal-card ${entryTheme?`${entryTheme.kind}-card-theme`:''} ${['Vehicle','Weapon','Radio station'].includes(item.kind)?'object-card':''} ${item.kind==='Character'?'person-card':''} ${['Image','Artwork'].includes(item.kind)?'media-card':''}`} data-testid={`${prefix}-card-${item.id}`}><Link to={item.path} onClick={event=>captureCardFlight(event,item)} className={`portal-card-image cinema-media-${mediaState}`} data-testid={`${prefix}-image-${item.id}`} tabIndex={-1} aria-hidden="true"><img src={item.image} alt="" loading="lazy" referrerPolicy={item.imageSource?'no-referrer':undefined}  decoding="async" onLoad={()=>setMediaState('ready')} onError={e=>{if(item.imageFallback&&!e.currentTarget.src.endsWith(item.imageFallback)){e.currentTarget.src=item.imageFallback;}else setMediaState('failed');}}/>{showKind&&<span>{item.kind}</span>}{item.kind==='Video'&&<i className="rs-video-play-mark" aria-hidden="true"><Play size={22} fill="currentColor"/></i>}</Link><SaveButton item={item} saved={atlas.saved} toggleSave={atlas.toggleSave} prefix={`${prefix}-save`}/><div className="portal-card-copy"><small className={`record-status ${item.status==='Official source'?'official':''}`} data-testid={`${prefix}-status-${item.id}`}>{item.status}</small><Link to={item.path} onClick={event=>captureCardFlight(event,item)} data-testid={`${prefix}-open-${item.id}`}><h3><NeonCipher value={item.title} variant="card" block/></h3><ArrowUpRight size={19}/></Link>{subtitle&&<p data-testid={`${prefix}-description-${item.id}`}>{subtitle}</p>}</div></article>;
};


const CatalogueRow=({item,atlas,prefix,mode,groupLabel,staticRow=false})=>{
 const facts=catalogueFacts(item,atlas.spoilers);const subtitle=cardSubtitle(item,groupLabel,atlas.spoilers);
 const [failed,setFailed]=useState(false);
 const safeImage=mode==='hybrid'&&!item.placeholderImage&&item.image&&!failed;
 return <article className={'adaptive-catalogue-row adaptive-'+mode+'-row'} data-testid={prefix+'-row-'+item.id} data-record-kind={item.kind}>
 {!staticRow&&safeImage&&<Link className="adaptive-row-media" to={item.path} tabIndex={-1} aria-hidden="true"><img src={item.image} alt="" loading="lazy" decoding="async" referrerPolicy={item.imageSource?'no-referrer':undefined} onError={()=>setFailed(true)}/></Link>}
 <div className="adaptive-row-copy">{staticRow?<div className="adaptive-row-title"><h3>{item.title}</h3></div>:<Link className="adaptive-row-title" to={item.path} data-testid={prefix+'-open-'+item.id}><h3>{item.title}</h3><ArrowUpRight size={17}/></Link>}{subtitle&&<p>{subtitle}</p>}{facts.length>0&&<dl className="adaptive-row-facts">{facts.map(f=><div key={f.name}><dt>{f.name}</dt><dd>{f.value}</dd></div>)}</dl>}</div>
 </article>;
};
function EditionRow({item,atlas,prefix}){
 const [expanded,setExpanded]=useState(false);
 return <details className="rs-edition-record inline-record" data-testid={prefix+'-edition-'+item.id} onToggle={event=>setExpanded(event.currentTarget.open)}>
  <summary><span><strong>{item.title}</strong><small>{item.status}</small></span><ChevronDown size={18} aria-hidden="true"/></summary>
  {expanded&&<div><InlineRecordBody item={item} atlas={atlas}/><Link className="rs-edition-open" to={item.path}>Open full record <ArrowUpRight size={16}/></Link></div>}
 </details>;
}
const garagePresets=[['All','All entries'],['Supercars','Supercars'],['Sports cars','Sports'],['Muscle cars','Muscle'],['Motorcycles','Motorcycles'],['Off-road','Off-road']];
const unique=values=>[...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b));
const FilterSelect=({label,value,onChange,options,testId})=><div className="catalogue-field"><span>{label}</span><SiteSelect label={label} value={value} onChange={onChange} options={options} testId={testId}/></div>;

export const CatalogGrid = ({items,atlas,section,prefix='catalog',title='On file',hideCount=false,headingId}) => {
 const defaults=collectionDefaults(section);
 const {hash,pathname}=useLocation();const target=inlineTarget(hash);
 const missionIndex=pathname.replace(/\/+$/,'')==='/missions';
 const [filters,setFilters]=useState(()=>defaults.filters);
 const [limit,setLimit]=useState(()=>defaults.limit);
 const view=missionIndex?'list':filters.view;
 useEffect(()=>{if(target){setFilters(collectionDefaults(section).filters);setLimit(collectionDefaults(section).limit);}},[target,section]);
 const layout=layoutFor(section);
 const visible=useMemo(()=>coalesceInlineItems(visibleItems(items,atlas.spoilers),target,atlas.saved),[items,atlas.spoilers,target,atlas.saved]);
 const lockedTarget=target&&items.find(e=>e.id===target&&!visible.includes(e)&&inlineSection(e));
 const vehicleCollection=visible.some(e=>e.kind==='Vehicle');
 const isCharacterCollection=visible.length>0&&visible.every(e=>e.kind==='Character');
 const kinds=unique(visible.map(e=>e.kind));
 const makers=unique(visible.filter(e=>e.kind==='Vehicle').map(e=>e.attributes?.Manufacturer));
 const vehicleClasses=unique(visible.filter(e=>e.kind==='Vehicle').map(e=>e.category));
 const groups=unique(visible.map(e=>groupFor(e,layout)));
 const found=useMemo(()=>filterItems(visible,filters,layout),[visible,filters,layout]);
 const grouped=filters.grouped&&filters.sort==='featured'&&filters.group==='All';
 const ordered=useMemo(()=>makeGroups(found,layout,grouped),[found,layout,grouped]);
 const shown=takeGroups(prioritizeInline(ordered,target),limit);
 const active=['kind','maker','vehicleClass','coverage','group','sort','grouped'].filter(key=>filters[key]!==defaults.filters[key]).length;
 const update=(key,value)=>{setFilters(old=>({...old,[key]:value}));setLimit(defaults.limit);};
 const reset=()=>{setFilters(defaults.filters);setLimit(defaults.limit);};
 return <section className={'catalog-section cinematic-catalogue catalogue-'+layout+' adaptive-catalogue'} data-catalogue-mode={view} data-testid={prefix+'-section'}>
   <div className="portal-section-heading"><h2 id={headingId} tabIndex={headingId?-1:undefined} data-testid={prefix+'-heading'}>{title}</h2>{(!hideCount||found.length!==visible.length)&&<span data-testid={prefix+'-count'} aria-live="polite"><NeonCipher value={String(found.length).padStart(2,'0')} variant="number"/> {found.length===1?'entry':'entries'}</span>}</div>
   <div className="catalogue-toolbar">
     <label className="portal-input catalogue-search"><Search size={18}/><input value={filters.query} onChange={e=>update('query',e.target.value)} placeholder="Find an entry..." aria-label="Search this collection" data-testid={prefix+'-filter'}/>{filters.query&&<button type="button" onClick={()=>update('query','')} aria-label="Clear filter" data-testid={prefix+'-clear'}><X size={16}/></button>}</label>
     <Popover><div className="catalogue-filter-panel" data-testid={prefix+'-filter-panel'}>
       <PopoverTrigger asChild><button type="button" className="site-filter-trigger"><SlidersHorizontal size={17}/><span>Filters{active?' ('+active+')':''}</span><ChevronDown size={14}/></button></PopoverTrigger>
       <PopoverContent className="site-ui-surface site-filter-popover" align="end" sideOffset={6} collisionPadding={12} data-lenis-prevent onOpenAutoFocus={event=>event.preventDefault()}><div className="catalogue-filter-fields">
         {groups.length>1&&<FilterSelect label="Category" value={filters.group} onChange={value=>update('group',value)} options={['All',...groups]} testId={prefix+'-group'}/>}
         {kinds.length>1&&<FilterSelect label="Filter by type" value={filters.kind} onChange={value=>update('kind',value)} options={['All',...kinds]} testId={prefix+'-type'}/>}
         {vehicleCollection&&<><FilterSelect label="Vehicle manufacturer" value={filters.maker} onChange={value=>update('maker',value)} options={['All',...makers]} testId={prefix+'-manufacturer'}/><FilterSelect label="Vehicle class" value={filters.vehicleClass} onChange={value=>update('vehicleClass',value)} options={['All',...vehicleClasses]} testId={prefix+'-class'}/></>}
         {isCharacterCollection?<FilterSelect label="Filter by visual evidence" value={filters.coverage} onChange={value=>update('coverage',value)} options={ [['all','All image statuses'],['portrait','Image reference'],['context','Contextual image only'],['missing','No sourced image']]} testId={prefix+'-coverage'}/>:vehicleCollection&&<FilterSelect label="Image status" value={filters.coverage} onChange={value=>update('coverage',value)} options={ [['all','All image statuses'],['sourced','Image reference'],['placeholder','No sourced image']]} testId={prefix+'-coverage'}/>}
         <FilterSelect label="Sort entries" value={filters.sort} onChange={value=>update('sort',value)} options={ [['featured','Featured first'],['az','Name: A–Z'],['za','Name: Z–A'],...(vehicleCollection?[['speed','Speed rating'],['acceleration','Acceleration rating'],['handling','Handling rating']]:[])]} testId={prefix+'-sort'}/>
         <label className="catalogue-group-toggle"><Checkbox checked={filters.grouped} onCheckedChange={value=>update('grouped',value===true)} aria-label="Group by category" className="site-checkbox"/> Group by category</label>
         <div className="catalogue-filter-actions"><button type="button" className="catalogue-reset" onClick={reset} data-testid={prefix+'-reset-filters'}>Reset filters</button></div>
       </div></PopoverContent>
     </div></Popover>
     {!missionIndex&&<div className="catalog-view-toggle" role="group" aria-label="Collection layout">{[['grid',LayoutGrid],['list',List],['hybrid',Rows3]].map(([mode,Icon])=><button type="button" key={mode} aria-label={mode+' view'} title={mode+' view'} aria-pressed={view===mode} onClick={()=>update('view',mode)} data-testid={prefix+'-view-'+mode}><Icon size={17}/></button>)}</div>}
   </div>
   {headingId==='vehicle-catalogue-heading'&&<div className="va-garage-presets" role="group" aria-label="Quick vehicle categories" data-testid="garage-quick-categories">
     {garagePresets.filter(([value])=>value==='All'||groups.includes(value)).map(([value,label])=><button type="button" key={value} aria-pressed={filters.group===value} onClick={()=>update('group',value)}>{label}</button>)}
   </div>}
   <div className="catalogue-result-meta"><span aria-live="polite">Showing {Math.min(limit,found.length)} of {found.length}</span>{(active>0||filters.query)&&<button type="button" onClick={reset}>Clear all <X size={13}/></button>}</div>
   {lockedTarget&&<InlineRecord item={lockedTarget} atlas={atlas} prefix={prefix}/>}
   <div data-testid={prefix+'-results'} className="catalogue-results" data-catalogue-mode={view} data-result-count={found.length}>{shown.map((group,index)=><section className="catalogue-group" key={group.label} aria-labelledby={prefix+'-group-heading-'+index}>{grouped&&ordered.length>1&&<header className="catalogue-group-heading"><h3 id={prefix+'-group-heading-'+index}>{group.label}</h3><span>{group.total}</span></header>} {(!grouped||ordered.length===1)&&<h3 className="catalogue-sr-only" id={prefix+'-group-heading-'+index}>{group.label}</h3>}<div className={'portal-grid '+(view==='grid'?'':view==='list'?'is-list adaptive-list':'adaptive-hybrid')}>{group.items.map((item,order)=>missionIndex&&item.kind==='Mission'?<CatalogueRow key={item.id} item={item} atlas={atlas} prefix={prefix} mode={view} groupLabel={grouped?group.label:''} staticRow/>:section?.id==='game/editions'&&view!=='grid'&&!inlineSection(item)?<EditionRow key={item.id} item={item} atlas={atlas} prefix={prefix}/>:inlineSection(item)?<InlineRecord key={item.id} item={item} atlas={atlas} prefix={prefix}/>:view!=='grid'?<CatalogueRow key={item.id} item={item} atlas={atlas} prefix={prefix} mode={view} groupLabel={grouped?group.label:''}/>:<CatalogCard order={order} item={item} atlas={atlas} key={item.id} prefix={prefix} groupLabel={grouped&&ordered.length>1?group.label:''} showKind={kinds.length>1&&group.label!==item.kind} collectionCredit={Boolean(section&&(section.id==='garage'||section.id==='vehicles'||section.id.startsWith('vehicles/'))&&item.kind==='Vehicle')}/>)}</div></section>)}</div>
   {!found.length&&<EditorialState kind="search" title="No matches on file." description="Try a different name or clear the collection filters." testId={prefix+'-empty'} className="portal-empty"><button className="portal-button" onClick={reset}>Reset filters</button></EditorialState>}
   {found.length>limit&&<div className="catalogue-more"><button type="button" className="portal-button" data-testid={prefix+'-load-more'} onClick={()=>setLimit(old=>old+PAGE_SIZE)}>Load {Math.min(PAGE_SIZE,found.length-limit)} more <ChevronDown size={17}/></button></div>}
 </section>;
};
