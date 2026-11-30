import { useState } from 'react';
import { Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription } from '../ui/sheet';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Compass, Map, Users, CircleCheck, CarFront, Crosshair, BookOpen, Radio, Newspaper, Images, Gamepad2, Film } from 'lucide-react';
import { sectionById } from '../../data/sections';
import { navigationGroups,navigationTitle } from '../../data/canonicalNavigation.mjs';
import { entries } from '../../data/portal';

export const areaIcons={experience:Film,explore:Map,story:Users,progress:CircleCheck,garage:CarFront,weapons:Crosshair,guides:BookOpen,universe:Radio,news:Newspaper,media:Images,game:Gamepad2};
export const currentSection = pathname => sectionById[pathname.slice(1)] || sectionById[entries.find(e=>e.path===pathname)?.collections[0]];
export const rootOf = section => {let root=section;while(root?.parent)root=sectionById[root.parent];return root;};
const testId=id=>id.replaceAll('/','-');
export const AtlasTree=({prefix})=>{
 const {pathname}=useLocation();
 return <nav className="atlas-tree" aria-label="Atlas categories">{navigationGroups.slice(1).map(([title,paths])=><details key={title+pathname} open={paths.includes(pathname)}><summary><Compass size={16}/><span>{title}</span><ChevronDown size={13}/></summary><div className="atlas-tree-children">{paths.map(path=><Link key={path} to={path} data-testid={prefix+'-'+testId(path.slice(1))} aria-current={pathname===path?'page':undefined}>{navigationTitle(path,sectionById)}<ArrowUpRight size={13}/></Link>)}</div></details>)}</nav>;
};

export const MobileAtlasNavigation = () => {
 const {pathname}=useLocation();const active=currentSection(pathname);
 return <MobileNavigationSheet key={pathname} active={active}/>;
};
const MobileNavigationSheet=({active})=>{
 const [open,setOpen]=useState(false);
 return <div className="mobile-atlas-navigation site-mobile-navigation va-context-browse" data-testid="mobile-atlas-navigation"><Sheet open={open} onOpenChange={setOpen}>
 <SheetTrigger asChild><button type="button" className="site-mobile-trigger" data-testid="mobile-atlas-toggle"><Compass size={17}/><span>{active?.title||'Explore the atlas'}</span><span className="mobile-browse-label">Browse</span><ChevronDown size={15}/></button></SheetTrigger>
 <SheetContent side="right" className="site-ui-surface site-navigation-sheet va-editorial-sheet" data-lenis-prevent><SheetTitle>Find your next stop</SheetTitle><SheetDescription>Pick a category or jump to the full index.</SheetDescription><div className="site-navigation-scroll" data-lenis-prevent onClick={event=>{if(event.target.closest('a'))setOpen(false);}}><Link className="mobile-all-pages" to="/directory" data-testid="mobile-all-pages">Full index <ArrowUpRight size={16}/></Link><AtlasTree prefix="mobile-nav"/></div></SheetContent>
 </Sheet></div>;
};
