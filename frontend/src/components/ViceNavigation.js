import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu } from 'lucide-react';
import { Popover,PopoverTrigger,PopoverContent } from './ui/popover';
import { Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription } from './ui/sheet';
import { childrenOf,sectionById } from '../data/sections';
import { AtlasTree } from './portal/AtlasNavigation';

// Original navigation, derived from existing routes; never hard-code catalogue counts.
export function ViceMegaMenu({area,title,path}){
 const [open,setOpen]=useState(false);
 const section=sectionById[area];
 const children=childrenOf(area);
 if(!section||!children.length)return null;
 return <Popover open={open} onOpenChange={setOpen}><PopoverTrigger asChild><button type="button" className="vice-mega-trigger" aria-label={'Explore '+title+' destinations'} data-testid={'vice-mega-'+area}><ChevronDown size={14}/></button></PopoverTrigger>
 <PopoverContent align="center" sideOffset={18} collisionPadding={16} className="site-ui-surface vice-mega-menu" data-lenis-prevent><div className="vice-mega-feature"><img src={section.image} alt=""/><div><span>VICE ATLAS</span><h2>{section.title}</h2><Link to={path} onClick={()=>setOpen(false)}>Explore all <ArrowUpRight size={17}/></Link></div></div>
 <nav className="vice-mega-links" aria-label={title+' destinations'}>{children.map(s=><Link key={s.id} to={s.path} onClick={()=>setOpen(false)}><span><strong>{s.title}</strong><small>{childrenOf(s.id).length?childrenOf(s.id).length+' collections':'Explore'}</small></span><ArrowUpRight size={16}/></Link>)}</nav></PopoverContent></Popover>;
}
export function ViceMobileMenu(){
 const [open,setOpen]=useState(false);
 return <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><button type="button" className="town-icon vice-mobile-menu" aria-label="Browse all destinations" data-testid="vice-mobile-menu"><Menu size={21}/></button></SheetTrigger><SheetContent side="right" className="site-ui-surface site-navigation-sheet vice-fullscreen-sheet" data-lenis-prevent><SheetTitle>Explore Leonida</SheetTitle><SheetDescription>Choose your next destination.</SheetDescription><div className="site-navigation-scroll" data-lenis-prevent onClick={e=>{if(e.target.closest('a'))setOpen(false);}}><Link className="mobile-all-pages" to="/directory">Full index <ArrowUpRight size={18}/></Link><AtlasTree prefix="header-mobile"/></div></SheetContent></Sheet>;
}
