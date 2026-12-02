import {inlinePath} from '../../../data/inlineCatalogue.mjs';
import {isUnknown} from './dossierModel.mjs';

const norm=v=>String(v??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const rule=(kinds,label)=>({kinds,label});
const rules={
 manufacturer:rule(['Brand'],'Manufacturer'),brand:rule(['Brand'],'Brand'),maker:rule(['Brand'],'Manufacturer'),
 store:rule(['Store chain','Business'],'Store'),stores:rule(['Store chain','Business'],'Store'),stockists:rule(['Store chain','Business'],'Stockist'),
 'compatible character':rule(['Character'],'Character'),character:rule(['Character'],'Character'),protagonist:rule(['Character'],'Protagonist'),'play as':rule(['Character'],'Protagonist'),
 'playable character':rule(['Character'],'Protagonist'),giver:rule(['Character'],'Mission contact'),contact:rule(['Character'],'Mission contact'),
 station:rule(['Radio station'],'Radio station'),stations:rule(['Radio station'],'Radio station'),'radio tracklist stations':rule(['Radio station'],'Radio station'),
 'base model':rule(['Vehicle'],'Base model'),'base weapon family':rule(['Weapon'],'Base weapon'),
 'previous mission':rule(['Mission'],'Previous mission'),'next mission':rule(['Mission'],'Next mission'),'required mission':rule(['Mission'],'Required mission'),
 'mission appearances':rule(['Mission'],'Mission appearance'),'documented mission':rule(['Mission'],'Mission appearance'),
 'first documented mission':rule(['Mission'],'Mission appearance'),members:rule(['Character'],'Member'),leader:rule(['Character'],'Leader'),
 gang:rule(['Organization'],'Organization'),organization:rule(['Organization'],'Organization'),affiliations:rule(['Organization'],'Affiliation'),
 location:rule(['Location','Region'],'Location'),locations:rule(['Location','Region'],'Location'),region:rule(['Region'],'Region'),
 'documented operation':rule(['Location'],'Operation location'),'documented compound area':rule(['Location','Region'],'Compound area'),
 'source-listed details':rule(['Brand','Store chain'],'Catalogue reference'),
};
const values=(name,v)=>Array.isArray(v)?v.filter(x=>typeof x==='string'):typeof v==='string'?(name==='source-listed details'?v.split(/\s+·\s+|,\s+/):['stores','stockists','stations','radio tracklist stations','locations','members'].includes(name)?v.split(/\s+·\s+|;\s*|,\s+/):[v]):[];
const canReverse=(entry,name)=>['Clothing','Outfit','Vehicle','Weapon','Song'].includes(entry.kind)&&['brand','manufacturer','maker','store','stores','stockists','station','stations','radio tracklist stations','source-listed details'].includes(name);
const applicable=(entry,name)=>name!=='source-listed details'||['Clothing','Outfit'].includes(entry.kind);
const visible=(e,spoilers)=>e&&(!e.spoiler||spoilers);
const route=e=>inlinePath(e)||e.path;
export function createConnectionIndex(entries,spoilers=false){
 const byName=new Map(),reverse=new Map();
 for(const e of entries){if(!visible(e,spoilers)||!e.id||!route(e))continue;const key=norm(e.title);if(!byName.has(key))byName.set(key,[]);byName.get(key).push(e);}
 const match=(name,value,entry)=>{
  const k=norm(name),r=rules[k];if(!r||!applicable(entry,k)||isUnknown(value))return [];
  return values(k,value).flatMap(v=>{
   const hits=(byName.get(norm(v))||[]).filter(e=>r.kinds.includes(e.kind)&&e.id!==entry.id);
   return hits.length===1?[{entry:hits[0],label:r.label}]:[];
  });
 };
 for(const e of entries){if(!visible(e,spoilers)||!e.id||!route(e))continue;
  for(const [name,value] of Object.entries(e.attributes||{})){const k=norm(name);if(!canReverse(e,k))continue;
   for(const hit of match(name,value,e)){if(!reverse.has(hit.entry.id))reverse.set(hit.entry.id,[]);reverse.get(hit.entry.id).push({entry:e,label:e.kind==='Song'?'Recording':e.kind==='Clothing'?'Clothing':e.kind==='Outfit'?'Outfit':e.kind});}
  }
 }
 return {match,reverse};
}
export function dossierConnections(item,view,index){
 if(view.locked)return [];
 const rows=[...view.facts,...view.sections.flatMap(s=>s.rows)];
 const seen=new Set([item.id]),out=[];
 for(const hit of [...rows.flatMap(r=>index.match(r.name,r.value,item)),...(index.reverse.get(item.id)||[])]){
  if(seen.has(hit.entry.id))continue;seen.add(hit.entry.id);
  out.push({id:hit.entry.id,title:hit.entry.title,kind:hit.entry.kind,label:hit.label,path:route(hit.entry),image:hit.entry.placeholderImage?null:hit.entry.image});
 }
 return out;
}
// Only explicit, credited map links; never infer coordinates or locations.
export function dossierMapReference(item,view){
 if(view.locked)return null;
 const links=[...view.sections.flatMap(s=>s.rows).filter(r=>/^(map url|map link)$/i.test(r.name)).map(r=>r.value),...(view.relatedSources||[]).map(s=>s.url)];
 for(const value of links){if(typeof value!=='string')continue;try{const u=new URL(value);if(u.protocol==='https:'&&u.hostname==='gtatown.com'&&u.pathname==='/map'&&u.searchParams.get('find'))return u.href;}catch{}}
 return null;
}

// Preserve an exact marker where available. GTA Base's garage/safehouse views
// are category filters, not individual pins, and are labelled accordingly.
export function dossierMapLink(item,view){
 if(view.locked)return null;
 const exact=dossierMapReference(item,view);
 if(exact)return {url:exact,provider:'GTA Town',scope:'record'};
 if(item.kind!=='Property')return null;
 const candidates=[item.source,...(view.relatedSources||[]).map(s=>s.url)];
 for(const href of candidates){
  try{
   const url=new URL(href);
   if(url.protocol==='https:'&&url.host==='www.gtabase.com'&&!url.username&&!url.password&&url.pathname==='/gta-6/map/'&&['garages','safehouses'].includes(url.searchParams.get('feature'))){
    return {url:url.href,provider:'GTA Base',scope:'category'};
   }
  }catch{}
 }
 return null;
}
