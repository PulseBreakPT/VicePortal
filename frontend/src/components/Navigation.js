import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Eye, EyeOff, Search, Bookmark, ArrowUpRight, ArrowLeft, ChevronRight, X, Map as MapIcon, BookOpen, ListChecks, CarFront, Ellipsis, Shirt } from 'lucide-react';
import { sectionById } from '../data/sections';
import { navigationGroups,navigationTitle } from '../data/canonicalNavigation.mjs';
import { entries } from '../data/portal';
import { pauseDestinations } from './pauseNav.mjs';
import '../RockstarNavigation.css';


const bottomIcons={Map:MapIcon,ListChecks,Shirt,CarFront,BookOpen};
const bottomNavItems=pauseDestinations.slice(0,5).map(({label,path,icon})=>({title:label,path,Icon:bottomIcons[icon]}));

export const TownMark = () => <svg width="30" height="34" viewBox="0 0 38 44" fill="currentColor" aria-hidden="true"><path d="M0 1h7l5 12L17 1h7l-9 21H9L0 1Zm26 0h7v21h-7V1ZM1 27l5-3h10v6H8l-1 1v6l1 1h8v6H6l-5-3V27Zm19-3h15v6h-8v2h7v5h-7v2h8v5H20V24Z"/></svg>;


export const Navigation = ({open,saved,spoilers,setSpoilers}) => {
  const {pathname}=useLocation();
  const [scrolled,setScrolled]=useState(false);
  const [scrolling,setScrolling]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [group,setGroup]=useState(null);
  const scrollTimer=useRef(null);
  const headerTrigger=useRef(null);
  const moreButtonRef=useRef(null);
  const pendingSearch=useRef(false);
  const groupHeading=useRef(null);
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:170,damping:35});
  let current=sectionById[pathname.slice(1)] || sectionById[entries.find(e=>e.path===pathname)?.collections[0]];
  while(current?.parent)current=sectionById[current.parent];
  const root=current?.id;
  const moreActive=['news'].includes(root)||pathname==='/saved';
  const currentTab=pathname.startsWith('/progress')||['progress','collectibles','trophies','challenges'].includes(root)?'/progress'
    :pathname.startsWith('/guides/clothing')||pathname.startsWith('/guides/fits')||pathname.startsWith('/brands')||pathname.startsWith('/archive/stores-services')?'/guides/clothing'
    :/^(\/vehicles|\/weapons|\/compare)/.test(pathname)||['garage','vehicles','weapons'].includes(root)?'/vehicles'
    :/^(\/map|\/locations|\/properties)/.test(pathname)?'/map'
    :pathname==='/'?null:'/guides';
  const groups=navigationGroups.slice(1).map(([title,paths])=>({title,path:paths[0],area:sectionById[paths[0].slice(1)]?.id,links:paths.slice(1).map(path=>[navigationTitle(path,sectionById),path])}));
  useEffect(()=>{
    const handler=()=>{setScrolled(window.scrollY>40);setScrolling(true);window.clearTimeout(scrollTimer.current);scrollTimer.current=window.setTimeout(()=>setScrolling(false),220);};
    setScrolled(window.scrollY>40);window.addEventListener('scroll',handler,{passive:true});
    return()=>{window.removeEventListener('scroll',handler);window.clearTimeout(scrollTimer.current);};
  },[]);
  useEffect(()=>{setMenuOpen(false);setGroup(null);},[pathname]);
  useEffect(()=>{if(group)groupHeading.current?.focus();},[group]);
  const showMenu=()=>{setGroup(null);setMenuOpen(true);};
  const closeMenu=()=>setMenuOpen(false);
  const searchFromMenu=()=>{pendingSearch.current=true;closeMenu();};
  const afterClose=event=>{
    event.preventDefault();
    if(pendingSearch.current){pendingSearch.current=false;open({type:'search'});return;}
    const target=window.scrollY>40&&!window.matchMedia('(max-width:760px)').matches?moreButtonRef.current:headerTrigger.current;
    target?.focus({preventScroll:true});
  };
  return <>
    <header className={`town-header vice-rs-header ${scrolled?'is-stuck':''} ${pathname!=='/'?'portal-header':''}`} data-testid="site-header">
      <Link to="/" className="town-brand" aria-label="Vice Atlas home" data-testid="header-logo"><TownMark/><span className="town-wordmark">Vice Atlas</span></Link>
      <nav className="vp-masthead-nav" aria-label="Primary navigation" data-testid="masthead-navigation">
        {pauseDestinations.slice(0,5).map(({label,path})=><Link key={path} to={path} aria-current={currentTab===path?'page':undefined}>{label}</Link>)}
      </nav>
      <div className="town-header-actions">
        <button type="button" className="vice-rs-spoilers" aria-label="Toggle story spoilers" aria-pressed={spoilers} onClick={()=>setSpoilers(!spoilers)}>{spoilers?<Eye size={19}/>:<EyeOff size={19}/>}<span>Spoilers {spoilers?'on':'off'}</span></button>
        <button type="button" className="vice-rs-search" data-testid="open-search" aria-label="Search Vice Atlas" onClick={()=>open({type:'search'})}><Search size={20}/></button>
        <Link className="vice-rs-search vp-masthead-saved" to="/progress?view=tab&scope=saved" aria-label="Saved atlas"><Bookmark size={18} aria-hidden="true"/></Link>
        <button ref={headerTrigger} type="button" className="vice-rs-trigger" data-testid="open-menu" aria-label="Expand navigation menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={()=>showMenu()}><span className="vice-rs-lines" aria-hidden="true"><i/><i/></span></button>
      </div>
      <motion.div className="reading-progress" style={{scaleX:progress}} aria-hidden="true"/>
    </header>
    <div className={`town-floating-nav ${scrolled&&!scrolling&&!menuOpen?'is-visible':''} ${menuOpen?'vp-menu-is-open':''}`} data-testid="floating-navigation">
      <nav className="town-bottom-bar" aria-label="Primary bottom navigation">
        {bottomNavItems.map(({title,path,Icon})=>{const active=currentTab===path;return <Link key={path} to={path} className={`town-bottom-item ${active?'nav-active':''}`} aria-current={active?'page':undefined}><Icon size={20}/><span>{title}</span></Link>;})}
        <button ref={moreButtonRef} className={`town-bottom-item vp-bottom-more ${moreActive||menuOpen?'nav-active':''}`} type="button" aria-label="Open more destinations" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={()=>showMenu()}><Ellipsis size={21}/><span>More</span></button>
      </nav>
    </div>
    <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="vice-rs-overlay"/>
        <Dialog.Content className="vice-rs-drawer" data-testid="rockstar-navigation-drawer" data-lenis-prevent onCloseAutoFocus={afterClose}>
          <div className="vice-rs-drawer-head">
            <Dialog.Title className="vice-rs-drawer-title"><TownMark/> Vice Atlas</Dialog.Title>
            <Dialog.Close asChild><button type="button" className="vice-rs-close" aria-label="Close navigation menu"><X size={24}/></button></Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Explore Leonida, browse the catalogue or open your atlas tools.</Dialog.Description>
          <div className="vice-rs-drawer-body" data-lenis-prevent>
            {group?<><button ref={groupHeading} type="button" className="vice-rs-back" onClick={()=>setGroup(null)}><ArrowLeft size={17}/>Back<span>{group.title}</span></button>
              <nav className="vice-rs-nav-list" aria-label={group.title+' sections'}>
                <Link to={group.path} onClick={closeMenu}>{navigationTitle(group.path,sectionById)}<ArrowUpRight/></Link>
                {group.links.map(([label,path])=><Link key={path} to={path} aria-current={pathname===path?'page':undefined} onClick={closeMenu}>{label}<ChevronRight/></Link>)}
              </nav></>:<nav className="vice-rs-nav-list" aria-label="Main navigation">
              <Link to="/" onClick={closeMenu} aria-current={pathname==='/'?'page':undefined}>Home</Link>
              {groups.map(item=>item.links.length?<button type="button" key={item.path} data-testid={`nav-${item.title.toLowerCase()}`} aria-current={root===item.area?'page':undefined} onClick={()=>setGroup(item)}>{item.title}<ChevronRight/></button>:<Link key={item.path} to={item.path} onClick={closeMenu}>{item.title}<ArrowUpRight/></Link>)}
            </nav>}
          </div>
          <div className="vice-rs-utilities">
            <button type="button" onClick={searchFromMenu}><Search size={17}/>Search</button>
            <Link to="/progress?view=tab&scope=saved" data-testid="open-saved" onClick={closeMenu}><Bookmark size={17}/>Saved {saved.length>0&&<span data-testid="saved-count">({saved.length})</span>}</Link>
            <button type="button" data-testid="spoiler-toggle" aria-pressed={spoilers} onClick={()=>setSpoilers(!spoilers)}>{spoilers?<Eye size={17}/>:<EyeOff size={17}/>}Spoilers {spoilers?'on':'off'}</button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  </>;
};
