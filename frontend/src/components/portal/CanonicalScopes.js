import {useMemo} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {sections,sectionById} from '../../data/sections';
import {entries} from '../../data/portal';
import {inlineSection} from '../../data/inlineCatalogue.mjs';
import {scopesFor,routePlan,legacyDestination} from '../../data/canonicalNavigation.mjs';
import {SiteSelect} from '../ui/site-select';

// Build coverage from immutable record membership once. Counts include descendants.
const covered=new Set();
for(const entry of entries){
 for(const id of [...(entry.collections||[]),inlineSection(entry)].filter(Boolean)){
  let section=sectionById[id];
  while(section&&!covered.has(section.id)){covered.add(section.id);section=sectionById[section.parent];}
 }
}
export default function CanonicalScopes({path,selected}){
 const {search}=useLocation();const navigate=useNavigate();
 const options=useMemo(()=>scopesFor(path,sections).filter(s=>covered.has(s.id)||s.id===selected?.id||routePlan(s.id)?.view!=='catalogue'||s.id.startsWith('guides/cheats/')||s.id.startsWith('archive/cheats/')), [path,selected?.id]);
 if(!options.length)return null;
 const choices=[['','Overview / all entries'],...options.map(s=>[s.id,s.title+(s.id.startsWith('archive/')?' · '+(sectionById[s.parent]?.title||'Archive'):'')])];
 const update=id=>{
  const params=new URLSearchParams(search);params.delete('view');params.delete('scope');
  const rest=params.toString();navigate(id?legacyDestination(id,rest):path+(rest?'?'+rest:''));
 };
 return <div className="catalogue-destinations" data-testid="canonical-scopes"><div className="catalogue-field"><span>Browse this collection</span><SiteSelect searchable={options.length>12} label="Collection filter" testId="canonical-scope-select" value={selected?.id||'__all__'} options={choices.map(([id,label])=>[id||'__all__',label])} onChange={id=>update(id==='__all__'?'':id)}/></div></div>;
}
