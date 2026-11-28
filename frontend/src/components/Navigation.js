import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Grid2X2, Search, Bookmark, ArrowUpRight, Map as MapIcon, BookOpen, ListChecks, CarFront, Ellipsis, Newspaper, Compass } from 'lucide-react';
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
const bottomNavItems = [
  { title:'Map', path:'/map', area:'explore', Icon:MapIcon },
  { title:'Story', path:'/story', area:'story', Icon:BookOpen },
  { title:'Progress', path:'/progress', area:'progress', Icon:ListChecks },
  { title:'Garage', path:'/garage', area:'garage', Icon:CarFront },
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
  const floatingRef=useRef(null);
  const moreButtonRef=useRef(null);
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
  useEffect(()=>{if(!floatingOpen)return;const keydown=event=>{if(event.key==='Escape'){setFloatingOpen(false);requestAnimationFrame(()=>moreButtonRef.current?.focus());}};const outside=event=>{if(!floatingRef.current?.contains(event.target))setFloatingOpen(false);};document.addEventListener('keydown',keydown);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',keydown);document.removeEventListener('pointerdown',outside);};},[floatingOpen]);
  const activeMenu=navItems.find(item=>item.title===openMenu);
  const moreActive=['guides','news'].includes(root)||['/directory','/saved'].includes(pathname);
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
  </header><div ref={floatingRef} className={`town-floating-nav ${scrolled&&!scrolling?'is-visible':''} ${floatingOpen?'is-open':''}`} data-testid="floating-navigation">
    <div className="town-floating-panel" aria-hidden={!floatingOpen}>
      <header><span>More</span><small>VICE ATLAS / QUICK ACCESS</small></header>
      <nav aria-label="More destinations">
        <Link to="/guides" tabIndex={floatingOpen?0:-1} className={root==='guides'?'nav-active':''}><BookOpen size={17}/><span><strong>Guides</strong><small>Tips and field notes</small></span><ArrowUpRight size={14}/></Link>
        <Link to="/news" tabIndex={floatingOpen?0:-1} className={root==='news'?'nav-active':''}><Newspaper size={17}/><span><strong>News</strong><small>Latest from Leonida</small></span><ArrowUpRight size={14}/></Link>
        <Link to="/saved" tabIndex={floatingOpen?0:-1} className={pathname==='/saved'?'nav-active':''}><Bookmark size={17}/><span><strong>Saved</strong><small>{saved.length} saved {saved.length===1?'file':'files'}</small></span><ArrowUpRight size={14}/></Link>
        <Link to="/directory" tabIndex={floatingOpen?0:-1} className={pathname==='/directory'?'nav-active':''}><Compass size={17}/><span><strong>Full index</strong><small>Every section</small></span><ArrowUpRight size={14}/></Link>
      </nav>
      <button className="town-floating-search" type="button" tabIndex={floatingOpen?0:-1} onClick={()=>{setFloatingOpen(false);open({type:'search'});}}><Search size={17}/><span>Search Vice Atlas</span><small>⌘ K</small></button>
    </div>
    <nav className="town-bottom-bar" aria-label="Primary bottom navigation">
      {bottomNavItems.map(({title,path,area,Icon})=><Link key={path} to={path} className={`town-bottom-item ${root===area?'nav-active':''}`} aria-current={root===area?'page':undefined}><Icon size={20}/><span>{title}</span></Link>)}
      <button ref={moreButtonRef} className={`town-bottom-item ${moreActive||floatingOpen?'nav-active':''}`} type="button" aria-label={floatingOpen?'Close more destinations':'Open more destinations'} aria-expanded={floatingOpen} onClick={()=>setFloatingOpen(value=>!value)}><Ellipsis size={21}/><span>More</span></button>
    </nav>
  </div></>;
};

const AnimateMegaMenu = ({item,reduced}) => <motion.div className="town-mega-menu" aria-hidden={!item} initial={false} animate={{opacity:item?1:0,y:item?0:-8,pointerEvents:item?'auto':'none'}} transition={{duration:reduced?0:.18}}>
  {item&&<><Link to={item.path} className="town-mega-feature"><img src={image(item.image)} alt=""/><span><small>{item.stat}</small><strong>{item.title}</strong><em>Explore all <ArrowUpRight size={15}/></em></span></Link><nav aria-label={`${item.title} sections`}>{item.links.map(([label,path],index)=><Link to={path} key={path}><small>{String(index+1).padStart(2,'0')}</small><span>{label}</span><ArrowUpRight size={15}/></Link>)}</nav></>}
</motion.div>;
