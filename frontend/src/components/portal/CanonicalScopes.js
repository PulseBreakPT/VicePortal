import {useMemo} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
import {sections,sectionById} from '../../data/sections';
import {catalogueIndex} from '../../data/catalogueIndex';
import {scopesFor,routePlan,legacyDestination} from '../../data/canonicalNavigation.mjs';
import {SiteSelect} from '../ui/site-select';

export default function CanonicalScopes({path,selected}){
 const {search}=useLocation();const navigate=useNavigate();
 const options=useMemo(()=>scopesFor(path,sections).filter(s=>catalogueIndex.scope(path,s.id).length>0||s.id===selected?.id||routePlan(s.id)?.view!=='catalogue'||s.id.startsWith('guides/cheats/')||s.id.startsWith('archive/cheats/')), [path,selected?.id]);
 if(!options.length)return null;
 const choices=[['','Overview / all entries'],...options.map(s=>[s.id,s.title+(s.id.startsWith('archive/')?' · '+(sectionById[s.parent]?.title||'Archive'):'')])];
 const update=id=>{
  const params=new URLSearchParams(search);params.delete('view');params.delete('scope');
  const rest=params.toString();navigate(id?legacyDestination(id,rest):path+(rest?'?'+rest:''));
 };
 return <div className="catalogue-destinations" data-testid="canonical-scopes"><div className="catalogue-field"><span>Filter this collection</span><SiteSelect searchable={options.length>12} label="Collection filter" testId="canonical-scope-select" value={selected?.id||'__all__'} options={choices.map(([id,label])=>[id||'__all__',label])} onChange={id=>update(id==='__all__'?'':id)}/></div></div>;
}
