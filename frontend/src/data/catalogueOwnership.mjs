// Presentation ownership is separate from original records, paths and source memberships.
import {canonicalPaths,routePlan} from './canonicalNavigation.mjs';
import {inlineSection} from './inlineCatalogue.mjs';
const destinations=new Set(canonicalPaths);
const kinds={
 Region:'/locations',Character:'/characters',Vehicle:'/vehicles','Vehicle spotlight':'/vehicles',Weapon:'/weapons',
 Mission:'/missions',Challenge:'/challenges',Collectible:'/collectibles','Collectible set':'/collectibles',Animal:'/animals',
 'Radio station':'/radio',Song:'/radio',Cheat:'/guides/cheats',Trophy:'/trophies',Achievement:'/trophies',
 Image:'/media',Video:'/media',Artwork:'/media','Price reference':'/game/prices',Equipment:'/archive/equipment',
 'Completion requirement':'/progress','Game edition':'/game','Phone app':'/archive/digital-world','Phone plugin':'/archive/digital-world',
 'In-game video game':'/activities','Race programme':'/activities','Appearance catalogue':'/guides/clothing',
 Mechanic:'/mechanics',Item:'/archive/items',Brand:'/brands',Clothing:'/guides/clothing',Outfit:'/guides/clothing',
 'Store chain':'/archive/stores-services',Property:'/properties',Faction:'/gangs',Gang:'/gangs'
};
const scopePath=id=>id?routePlan(id)?.path:null;
const normalized=value=>String(value??'').trim().toLowerCase();
const groupMembership=(e,id)=>(e.collections||[]).includes(id);
export function criminalOrganization(e){
 if(['Faction','Gang'].includes(e.kind))return true;
 if(e.kind!=='Organization')return false;
 const type=normalized(e.attributes?.Type||e.category);
 // These dossiers describe activity or a commercial entity, rather than a criminal group.
 if(/independent criminal activity|record label|police|military|emergency service|public institution|sports team|noncriminal|non-criminal/.test(type))return false;
 return /gang|cartel|mafia|criminal organization|criminal group|criminal network|heist crew|smuggling network|outlaw motorcycle club|cuban mob|reported mention/.test(type)||
  ['gangs','cartels','mafia','factions'].some(s=>groupMembership(e,'archive/organizations/'+s))||
  groupMembership(e,'gangs');
}
function organizationOwner(e){
 if(criminalOrganization(e))return '/gangs';
 const type=normalized(e.attributes?.Type||e.category);
 if(type.includes('record label')||groupMembership(e,'archive/organizations/record-labels'))return '/radio';
 if(type.includes('independent criminal activity'))return '/activities';
 for(const id of ['police-departments','military','emergency-services','public-institutions','companies','associations','sports-teams','clubs']){
  if(groupMembership(e,'archive/organizations/'+id))return id==='clubs'?'/activities':scopePath('archive/organizations/'+id);
 }
 return '/brands';
}
function originalSection(e){return String(e.path||'').replace(/^\//,'').split('/').slice(0,-1).join('/');}
const placeDestinations=new Set(['/locations','/properties','/activities','/archive/stores-services','/nightlife','/archive/secrets']);
function locationOwner(e){
 const memberships=e.collections||[];
 const specific=memberships.filter(id=>id.startsWith('archive/')&&id.split('/').length>=3);
 // Explicit specialist classifications take precedence over a generic world or building label.
 for(const path of ['/archive/secrets','/archive/stores-services','/nightlife','/activities','/properties']){
  if(specific.some(id=>scopePath(id)===path))return path;
 }
 const source=scopePath(originalSection(e));
 if(source&&placeDestinations.has(source)&&source!=='/locations')return source;
 for(const id of memberships){const path=scopePath(id);if(placeDestinations.has(path)&&path!=='/locations')return path;}
 return '/locations';
}
export function recordOwner(e){
 // A legacy inline anchor must always land in the catalogue that actually renders it.
 const inline=inlineSection(e),inlineOwner=scopePath(inline);
 if(inlineOwner&&inlineOwner!=='/'&&inlineOwner!=='/gangs')return inlineOwner;
 if(e.kind==='Organization'||e.kind==='Faction'||e.kind==='Gang')return organizationOwner(e);
 if(e.kind==='Location')return locationOwner(e);
 if(kinds[e.kind])return kinds[e.kind];
 // Editorial guides and stories have intentional source sections, not entity-type guesses.
 const source=scopePath(originalSection(e));
 if(source&&source!=='/'&&source!=='/gangs')return source;
 const candidates=(e.collections||[]).filter(id=>routePlan(id)?.view!=='overview').sort((a,b)=>b.split('/').length-a.split('/').length);
 for(const id of candidates){const path=scopePath(id);if(path&&path!=='/'&&path!=='/gangs')return path;}
 return null;
}
export function createCatalogueIndex(entries,sections){
 const byPath=new Map(canonicalPaths.map(path=>[path,[]])),owners=new Map(),unresolved=[],scopeCache=new Map();
 const parents=new Map(sections.map(s=>[s.id,s.parent]));
 const ancestorCache=new Map();
 function ancestors(id){
  if(ancestorCache.has(id))return ancestorCache.get(id);
  const out=new Set();let current=id;
  while(current&&!out.has(current)){out.add(current);current=parents.get(current);}
  ancestorCache.set(id,out);return out;
 }
 for(const e of entries){const owner=recordOwner(e);if(!destinations.has(owner)||owner==='/'){unresolved.push(e);continue;}owners.set(e.id,owner);byPath.get(owner).push(e);}
 const root=path=>byPath.get(path)||[];
 function scope(path,id){
  const key=path+'|'+id;if(scopeCache.has(key))return scopeCache.get(key);
  const list=root(path).filter(e=>[...(e.collections||[]),inlineSection(e),originalSection(e)].filter(Boolean).some(member=>ancestors(member).has(id)));
  scopeCache.set(key,list);return list;
 }
 return {root,scope,owner:id=>owners.get(id),unresolved};
}
