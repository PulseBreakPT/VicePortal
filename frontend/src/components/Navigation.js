import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Grid2X2, Search, Bookmark, ArrowUpRight, Menu, ChevronUp } from 'lucide-react';
import { sectionById } from '../data/sections';
import { entries } from '../data/portal';
import { image } from '../data/catalog';

const navItems = [
  { title:'Map', path:'/map', area:'explore', image:'vice_city_09', stat:'Leonida, pinned down', links:[['Regions','/regions'],['Locations','/locations'],['Activities','/activities'],['Properties','/properties']] },
  { title:'Story', path:'/story', area:'story', image:'story-preview', stat:'People, jobs and trouble', links:[['Characters','/characters'],['Missions','/missions'],['Gangs','/gangs'],['Timeline','/story/timeline']] },
  { title:'Progress', path:'/progress', area:'progress', image:'vice_city_12', stat:'Make every stop count', links:[['Checklist','/progress/checklist'],['100% completion','/progress/100-percent'],['Collectibles','/collectibles'],['Trophies','/trophies']] },
  { title:'Garage', path:'/garage', area:'garage', image:'garage-preview', stat:'Rides, hardware and stats', links:[['Vehicles','/vehicles'],['Compare vehicles','/compare'],['Weapons','/weapons'],['Rankings','/vehicles/rankings']] },
  { title:'Guides', path:'/guides', area:'guides', image:'guides-preview', stat:'Know the territory', links:[['Getting started','/guides/getting-started'],['Cheats','/guides/cheats'],['Controls','/guides/controls'],['Vice Fits','/guides/fits']] },
  { title:'News', path:'/news', area:'news', image:'news-preview', stat:'The latest word from Leonida', links:[['Announcements','/news/announcements'],['Updates','/news/updates'],['Features','/news/features'],['Media','/media']] },
];

export const TownMark = () => <svg width="30" height="34" viewBox="0 0 38 44" fill="currentColor" aria-hidden="true"><path d="M0 1h7l5 12L17 1h7l-9 21H9L0 1Zm26 0h7v21h-7V1ZM1 27l5-3h10v6H8l-1 1v6l1 1h8v6H6l-5-3V27Zm19-3h15v6h-8v2h7v5h-7v2h8v5H20V24Z"/></svg>;

export const Navigation = ({open,saved,spoilers,setSpoilers}) => {
  const [scrolled,setScrolled]=useState(false);
  const navRef=useRef(null);
  const reduced=useReducedMotion();
  const [indicator,setIndicator]=useState(null);
  const [openMenu,setOpenMenu]=useState(null);
  const [scrolling,setScrolling]=useState(false);
  const [floatingOpen,setFloatingOpen]=useState(false);
  const scrollTimer=useRef(null);
  const {pathname}=useLocation();
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:170,damping:35});
  let current=sectionById[pathname.slice(1)] || sectionById[entries.find(e=>e.path===pathname)?.collections[0]];
  while(current?.parent)current=sectionById[current.parent];
  const root=current?.id;
  const currentLabel=navItems.find(item=>item.area===root)?.title||'Vice Atlas';
  useEffect(()=>{
    const nav=navRef.current;
    if(!nav)return;
    const measure=()=>{
      const active=nav.querySelector('.nav-active');
      if(!active||!nav.clientWidth){setIndicator(null);return;}
      setIndicator({x:active.offsetLeft,width:active.offsetWidth});
    };
    measure();
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;
    observer?.observe(nav);
    for(const link of nav.querySelectorAll('a'))observer?.observe(link);
    window.addEventListener('resize',measure,{passive:true});
    return()=>{observer?.disconnect();window.removeEventListener('resize',measure);};
  },[root]);
  useEffect(()=>{const handler=()=>{setScrolled(window.scrollY>40);setScrolling(true);setFloatingOpen(false);window.clearTimeout(scrollTimer.current);scrollTimer.current=window.setTimeout(()=>setScrolling(false),220);};setScrolled(window.scrollY>40);window.addEventListener('scroll',handler,{passive:true});return()=>{window.removeEventListener('scroll',handler);window.clearTimeout(scrollTimer.current);};},[]);
  useEffect(()=>{setFloatingOpen(false);},[pathname]);
  const activeMenu=navItems.find(item=>item.title===openMenu);
  return <><header className={`town-header ${scrolled?'is-stuck':''} ${pathname!=='/'?'portal-header':''} ${activeMenu?'has-mega-menu':''}`} data-testid="site-header" onMouseLeave={()=>setOpenMenu(null)}>
    <Link to="/" className="town-brand" aria-label="Vice Atlas home" data-testid="header-logo"><TownMark/><span className="town-wordmark">VICE<br/>ATLAS</span></Link>
    <span className="town-current-section" aria-hidden="true">{currentLabel}</span>
    <nav ref={navRef} className="town-nav smooth-nav" data-smooth-nav-ready={indicator?true:undefined} aria-label="Main navigation">{navItems.map(item=><Link key={item.path} to={item.path} data-testid={`nav-${item.title.toLowerCase()}`} className={root===item.area?'nav-active':''} aria-current={pathname===item.path?'page':undefined} onMouseEnter={()=>setOpenMenu(item.title)} onFocus={()=>setOpenMenu(item.title)} aria-expanded={openMenu===item.title}>{item.title}</Link>)}{indicator&&<motion.span className="smooth-nav-indicator" aria-hidden="true" initial={false} animate={{x:indicator.x,width:indicator.width}} transition={reduced?{duration:0}:{type:"spring",stiffness:340,damping:34,mass:.7}}/>}</nav>
    <div className="town-header-actions">
      <button className="spoiler-toggle" data-testid="spoiler-toggle" aria-label={`Spoilers ${spoilers?'on':'off'}`} title={`Spoilers ${spoilers?'on':'off'}`} aria-pressed={spoilers} onClick={()=>setSpoilers(!spoilers)}>{spoilers?<Eye size={17}/>:<EyeOff size={17}/>}<span>Spoilers {spoilers?'on':'off'}</span></button>
      <button className="town-icon" data-testid="open-search" aria-label="Search Vice Atlas" title="Search" onClick={()=>open({type:'search'})}><Search size={20}/></button>
      <Link to="/saved" className="town-icon your-atlas" data-testid="open-saved" title="Saved entries" aria-label={`Your atlas: ${saved.length} saved items`}><Bookmark size={18}/>{saved.length>0&&<span className="saved-count" data-testid="saved-count">{saved.length}</span>}</Link>
      <Link to="/directory" className="town-all-pages" data-testid="open-menu" aria-label="Full index"><Grid2X2 size={17}/><span>Full index</span></Link>
    </div>
    <AnimateMegaMenu item={activeMenu} reduced={reduced}/>
    <motion.div className="reading-progress" style={{scaleX:progress}} aria-hidden="true"/>
  </header><div className={`town-floating-nav ${scrolled&&!scrolling?'is-visible':''} ${floatingOpen?'is-open':''}`} data-testid="floating-navigation">
    <div className="town-floating-panel" aria-hidden={!floatingOpen}>
      <header><span>Jump to</span><small>VICE ATLAS / NAVIGATION</small></header>
      <nav aria-label="Floating navigation">{navItems.map((item,index)=><Link key={item.path} to={item.path} tabIndex={floatingOpen?0:-1} className={root===item.area?'nav-active':''}><small>{String(index+1).padStart(2,'0')}</small><strong>{item.title}</strong><ArrowUpRight size={14}/></Link>)}<Link to="/directory" tabIndex={floatingOpen?0:-1}><small>07</small><strong>Full index</strong><Grid2X2 size={14}/></Link></nav>
    </div>
    <button className="town-floating-trigger" type="button" aria-label={floatingOpen?'Close quick navigation':'Open quick navigation'} aria-expanded={floatingOpen} onClick={()=>setFloatingOpen(value=>!value)}><Menu size={18}/><span><small>VICE ATLAS</small><strong>{currentLabel}</strong></span><ChevronUp className="town-floating-chevron" size={17}/></button>
  </div></>;
};

const AnimateMegaMenu = ({item,reduced}) => <motion.div className="town-mega-menu" aria-hidden={!item} initial={false} animate={{opacity:item?1:0,y:item?0:-8,pointerEvents:item?'auto':'none'}} transition={{duration:reduced?0:.18}}>
  {item&&<><Link to={item.path} className="town-mega-feature"><img src={image(item.image)} alt=""/><span><small>{item.stat}</small><strong>{item.title}</strong><em>Explore all <ArrowUpRight size={15}/></em></span></Link><nav aria-label={`${item.title} sections`}>{item.links.map(([label,path],index)=><Link to={path} key={path}><small>{String(index+1).padStart(2,'0')}</small><span>{label}</span><ArrowUpRight size={15}/></Link>)}</nav></>}
</motion.div>;
