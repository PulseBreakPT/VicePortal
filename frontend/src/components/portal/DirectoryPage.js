import { SiteSelect } from '../ui/site-select';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { sectionById } from '../../data/sections';
import { navigationGroups,navigationTitle } from '../../data/canonicalNavigation.mjs';
import { image } from '../../data/catalog';
import { PageHero, Breadcrumbs } from './PortalLayout';
import { Reveal } from '../AtlasUI';

export default function DirectoryPage(){
  const [query,setQuery]=useState('');const [area,setArea]=useState('all');
  const section={id:'directory',title:'Full index',description:'Browse every collection and category.',image:image('vice_city_09')};
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups=navigationGroups.map(([title,paths])=>({title,paths:paths.filter(path=>path!=='/directory'&&(area==='all'||area===title)&&words.every(word=>navigationTitle(path,sectionById).toLowerCase().includes(word)))})).filter(g=>g.paths.length);
  const filtered=groups.flatMap(g=>g.paths);
  return <><Breadcrumbs/><PageHero section={section}/><div className="directory-toolbar"><label className="portal-input directory-search"><Search size={18}/><input data-testid="directory-filter" aria-label="Find a section" placeholder="Find a section" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear page search" data-testid="directory-clear-query"><X size={16}/></button>}</label><div className="directory-site-select"><SiteSelect value={area} onChange={setArea} label="Filter atlas area" testId="directory-area" options={[['all','All categories'],...navigationGroups.map(([title])=>[title,title])]}/></div><span data-testid="directory-count" aria-live="polite">{filtered.length} pages</span></div><div className="directory-grid">{groups.map((group,i)=>{const first=group.paths[0];const root=sectionById[first.slice(1)];return <Reveal data-card="directory" data-card-action className="directory-area-card" key={group.title} delay={(i%3)*.04}><Link className="directory-group" to={first}><img src={root?.image||section.image} alt="" loading="lazy" referrerPolicy="no-referrer"/><span><small>{group.paths.length} PAGES</small><h2>{group.title}</h2></span><ArrowUpRight size={22}/></Link><div className="directory-area-links">{group.paths.map(path=><Link to={path} key={path} data-testid={`directory-${path.slice(1).replaceAll('/','-')||'home'}`}>{navigationTitle(path,sectionById)}<ArrowUpRight size={13}/></Link>)}</div></Reveal>;})}</div>{!filtered.length&&<div className="portal-empty" data-testid="directory-empty"><Search size={28}/><h2>No matching sections.</h2><p>Try a different name or category.</p><button className="portal-button" data-testid="directory-clear" onClick={()=>{setQuery('');setArea('all');}}>Reset filters</button></div>}</>;
}