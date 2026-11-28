import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu } from 'lucide-react';
import { Popover,PopoverTrigger,PopoverContent } from './ui/popover';
import { Sheet,SheetTrigger,SheetContent,SheetTitle,SheetDescription } from './ui/sheet';
import { childrenOf,sectionById } from '../data/sections';
import { AtlasTree } from './portal/AtlasNavigation';
import { image,characters,regions } from '../data/catalog';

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
const menuGroups=[
 {id:'people',label:'People',image:'jason_and_lucia_01',links:[...characters.map(c=>[c.title,'/characters/'+c.id]),['All characters','/characters'],['Story & missions','/story']]},
 {id:'places',label:'Places',image:'vice_city_11',links:[['Map','/map'],...regions.map(r=>[r.title,'/regions/'+r.id]),['All locations','/locations']]},
 {id:'media',label:'Media',image:'rs-screens',links:[['Trailers','/videos'],['Screenshots','/screenshots'],['Artwork','/artwork'],['The experience','/experience'],['News & features','/news']]},
 {id:'atlas',label:'Atlas',image:'leonida-night',links:[['Garage','/garage'],['Weapons','/weapons'],['Guides','/guides'],['Your progress','/progress'],['Life in Leonida','/universe'],['Game information','/game']]},
 {id:'all',label:'All pages',image:'rs-launch',links:[]}
];
export function ViceMobileMenu(){
 const [open,setOpen]=useState(false);
 const [active,setActive]=useState('people');
 const group=menuGroups.find(g=>g.id===active)||menuGroups[0];
 return <Sheet open={open} onOpenChange={setOpen}><SheetTrigger asChild><button type="button" className="town-icon vice-mobile-menu" aria-label="Browse all destinations" data-testid="vice-mobile-menu"><Menu size={23}/></button></SheetTrigger><SheetContent side="right" className="site-ui-surface site-navigation-sheet vice-fullscreen-sheet vice-editorial-menu" data-lenis-prevent><SheetTitle>Explore Leonida</SheetTitle><SheetDescription>Choose your next destination.</SheetDescription><div className="vice-editorial-menu-art" aria-hidden="true"><img src={image(group.image)} alt=""/><span>VICE ATLAS / FIELD GUIDE</span></div><div className="vice-editorial-menu-panel"><div className="vice-editorial-menu-tabs" role="group" aria-label="Navigation themes">{menuGroups.map(g=><button type="button" key={g.id} aria-pressed={g.id===active} onClick={()=>setActive(g.id)} data-testid={'editorial-menu-'+g.id}>{g.label}</button>)}</div><div className="site-navigation-scroll" data-lenis-prevent onClick={e=>{if(e.target.closest('a'))setOpen(false);}}>{active==='all'?<><Link className="mobile-all-pages" to="/directory">Full index <ArrowUpRight size={18}/></Link><AtlasTree prefix="header-mobile"/></>:<nav className="vice-editorial-menu-links" aria-label={group.label+' destinations'}>{group.links.map(([label,path])=><Link key={path} to={path}>{label}<ArrowUpRight size={20}/></Link>)}</nav>}</div><div className="vice-editorial-menu-footer"><span>Independent GTA VI companion</span><Link to="/directory" onClick={()=>setOpen(false)}>Full index <ArrowUpRight size={15}/></Link></div></div></SheetContent></Sheet>;
}
