import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {ArrowUpRight,ChevronDown,ChevronRight} from 'lucide-react';
import {pauseDestinations} from './pauseNav.mjs';
import {townLinks,townPathGroup as townArea} from './townNavigation.mjs';

export function TownMasthead({activePath}){
 const [active,setActive]=useState(null);
 const pointerDriven=useRef(false);
 const root=useRef(null);
 const buttons=useRef({});
 const route=useLocation();
 useEffect(()=>setActive(null),[route.pathname,route.search]);
 useEffect(()=>{
  if(!active)return;
  const outside=e=>{if(!root.current?.contains(e.target))setActive(null);};
  document.addEventListener('pointerdown',outside);
  return()=>document.removeEventListener('pointerdown',outside);
 },[active]);
 const tab=pauseDestinations.find(item=>item.path===active);
 const close=()=>setActive(null);
 return <nav ref={root} className="vp-masthead-nav vp-masthead-dropdown" aria-label="Primary navigation" data-testid="masthead-navigation"
   onPointerLeave={e=>{if(e.pointerType==='mouse'&&pointerDriven.current)close();}}
   onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))close();}}
   onKeyDown={e=>{if(e.key==='Escape'&&active){e.preventDefault();e.stopPropagation();buttons.current[active]?.focus();close();}}}>
  {pauseDestinations.slice(0,5).map(({label,path})=><button type="button" key={path} ref={node=>{buttons.current[path]=node;}}
    data-selected={activePath===path} aria-expanded={active===path} aria-controls={active===path?'vp-masthead-panel':undefined}
    onPointerEnter={e=>{if(e.pointerType==='mouse'&&active&&active!==path){pointerDriven.current=true;setActive(path);}}}
    onClick={e=>{pointerDriven.current=false;setActive(value=>value===path?null:path);if(e.detail===0&&active!==path)requestAnimationFrame(()=>root.current?.querySelector('.vp-masthead-feature')?.focus());}}>
    {label}<ChevronDown size={13} aria-hidden="true"/>
  </button>)}
  {tab&&<div id="vp-masthead-panel" className="vp-masthead-panel" data-testid="masthead-panel">
    <Link className="vp-masthead-feature" to={tab.path} onClick={close}>
      <img src={process.env.PUBLIC_URL+'/images/'+tab.image+'.webp'} alt="" width="420" height="250"/>
      <span><strong>{tab.label}</strong><small>{tab.hint}</small></span><ArrowUpRight size={19} aria-hidden="true"/>
    </Link>
    <ul className="vp-masthead-links" aria-label={tab.label+' destinations'}>{townLinks[tab.path].filter(([,path])=>path!==tab.path).map(([label,path])=><li key={path}><Link to={path} onClick={close}>{label}<ChevronRight aria-hidden="true" size={16}/></Link></li>)}</ul>
  </div>}
 </nav>;
}

export function TownSectionTabs({parent}){
 const {pathname,search}=useLocation();
 const area=townArea(parent||pathname);
 if(!area)return null;
 const tab=pauseDestinations.find(item=>item.path===area);
 const entryLabel=townLinks[area].find(([,href])=>href===tab.path)?.[0]||tab.label;
 const links=[[entryLabel,tab.path],...townLinks[area].filter(([,path])=>path!==tab.path)];
 const selected=links.find(([,href])=>href===pathname+search)?.[0]||tab.label;
 const items=()=>links.map(([label,href])=><Link key={href} to={href} aria-current={href===pathname+search?'page':undefined}>{label}</Link>);
 return <div className="vp-section-switcher" data-testid="town-section-tabs">
  <nav className="vp-section-tabs" aria-label={tab.label+' sections'}>{items()}</nav>
  <details key={pathname+search} className="vp-section-collapse">
    <summary><strong>{selected}</strong><span>More in {tab.label}</span><ChevronDown size={16} aria-hidden="true"/></summary>
    <nav aria-label={tab.label+' sections'}>{items()}</nav>
  </details>
 </div>;
}
