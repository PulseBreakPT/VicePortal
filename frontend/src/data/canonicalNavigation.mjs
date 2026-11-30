// Navigation presentation only. Taxonomy IDs, data and record paths remain unchanged.
export const navigationGroups=[
 ['General',['/','/directory']],
 ['Explore Leonida',['/map','/locations','/properties','/animals','/activities','/archive/secrets']],
 ['Story & Characters',['/characters','/gangs','/missions','/story/timeline']],
 ['Vehicles',['/vehicles','/compare','/vehicles/rankings']],
 ['Weapons & Equipment',['/weapons','/weapons/compare','/archive/equipment','/archive/items']],
 ['Life in Leonida',['/guides/clothing','/guides/fits','/brands','/archive/stores-services','/nightlife','/radio','/television','/archive/digital-world']],
 ['Guides',['/guides','/guides/money','/guides/cheats','/mechanics']],
 ['Your Progress',['/progress','/collectibles','/trophies','/challenges']],
 ['News & Media',['/news','/media']],
 ['Game Information',['/game','/game/prices','/online','/about']]
];
export const canonicalPaths=navigationGroups.flatMap(([,paths])=>paths);
const canonical=new Set(canonicalPaths);
const overview={experience:'media',explore:'locations',story:'missions',garage:'vehicles',universe:'directory',archive:'directory'};
const tabs={regions:'locations','progress/checklist':'progress','progress/100-percent':'progress',saved:'progress','vehicles/customisation':'vehicles','weapons/customisation':'weapons','guides/getting-started':'guides','guides/controls':'guides','guides/faq':'guides','mechanics/wanted':'mechanics','mechanics/combat':'mechanics','mechanics/driving':'mechanics','news/announcements':'news','news/updates':'news','news/features':'news',screenshots:'media',videos:'media',artwork:'media',wallpapers:'media',covers:'media','game/editions':'game','game/development':'game','game/reception':'game','game/trivia':'game'};
const groups={vehicles:'vehicles',weapons:'weapons',characters:'characters',organizations:'gangs',story:'missions',world:'locations',architecture:'locations','real-estate':'properties',corporations:'brands','stores-services':'archive/stores-services','nightlife-food':'nightlife',wildlife:'animals',environment:'locations',equipment:'archive/equipment',collections:'collectibles',activities:'activities',racing:'activities',stunts:'activities','criminal-underworld':'gangs',economy:'guides/money',fashion:'guides/clothing',appearance:'guides/clothing',music:'radio','digital-world':'archive/digital-world',culture:'television',secrets:'archive/secrets',transportation:'locations',items:'archive/items',gameplay:'mechanics',progression:'progress',cheats:'guides/cheats',multiplayer:'online'};
const exceptions={'archive/story/timeline':'story/timeline','archive/environment/weather':'mechanics','archive/environment/storms':'mechanics','archive/environment/day-night-cycle':'mechanics','archive/criminal-underworld/safes':'archive/secrets','archive/gameplay/economy':'guides/money','archive/progression/challenges':'challenges'};
export function routePlan(id){
 const path='/'+id;
 if(canonical.has(path))return {path,view:null};
 if(Object.hasOwn(overview,id))return {path:'/'+overview[id],view:'overview'};
 if(Object.hasOwn(tabs,id))return {path:'/'+tabs[id],view:'tab'};
 if(id.startsWith('archive/')){
  const group=id.split('/')[1];const destination=exceptions[id]||groups[group];
  return destination?{path:'/'+destination,view:'catalogue'}:null;
 }
 const prefix=['characters','missions','vehicles','weapons','guides/cheats'].find(x=>id.startsWith(x+'/'));
 return prefix?{path:'/'+prefix,view:'catalogue'}:null;
}
export function legacyDestination(id,search='',hash=''){
 const plan=routePlan(id);if(!plan?.view)return null;
 const params=new URLSearchParams(search);params.set('view',plan.view);params.set('scope',id);
 return plan.path+'?'+params.toString()+hash;
}
export function scopeFor(path,search,sections){
 const id=new URLSearchParams(search).get('scope');if(!id)return null;
 return routePlan(id)?.path===path&&routePlan(id)?.view?sections.find(s=>s.id===id)||null:null;
}
export function scopesFor(path,sections){
 return sections.filter(s=>{const p=routePlan(s.id);return p?.view&&p.path===path;});
}
export function navigationTitle(path,sectionById){
 return path==='/'?'Home':path==='/directory'?'Full index':sectionById[path.slice(1)]?.title||path;
}
