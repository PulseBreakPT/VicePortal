// Canonical presentation policy. Record IDs and legacy paths remain immutable.
const exactKinds={
 Cheat:'guides/cheats',Trophy:'trophies',Achievement:'trophies',Challenge:'challenges',
 Collectible:'collectibles','Collectible set':'collectibles',Song:'archive/music/songs',
 'Completion requirement':'progress/100-percent','Stunt jump':'archive/stunts/stunt-jumps',
 'Weapon attachment':'archive/weapons/attachments',Ammunition:'archive/weapons/ammunition',
 'Weapon skin':'archive/weapons/weapon-skins','Vehicle part':'archive/vehicles/vehicle-parts',
 Livery:'archive/vehicles/liveries',Clothing:'guides/clothing','Clothing item':'guides/clothing',
 Outfit:'archive/fashion/outfits',Tattoo:'archive/appearance/tattoos',Hairstyle:'archive/appearance/hairstyles',
 Makeup:'archive/appearance/makeup',Consumable:'archive/items/consumables',Item:'archive/items',
 'Easter egg':'archive/secrets/easter-eggs',Safe:'archive/criminal-underworld/safes',
 Unlockable:'archive/progression/unlockables','Price reference':'game/prices'
};
const protectedKinds=new Set(['Vehicle','Weapon','Character','Mission','Region','Radio station','Animal','Property','Brand','Equipment','Video','Image','Artwork','Race programme','Store chain','Organization','Faction','Gang']);
const targets=[
 'archive/weapons/attachments','archive/weapons/ammunition','archive/weapons/weapon-skins',
 'archive/vehicles/vehicle-parts','archive/vehicles/liveries','archive/vehicles/spawn-points','archive/weapons/weapon-pickups',
 'archive/stunts/stunt-jumps','archive/stunts/under-the-bridge','archive/stunts/knife-flights',
 'archive/appearance/tattoos','archive/appearance/hairstyles','archive/appearance/hair-colors','archive/appearance/beards','archive/appearance/mustaches','archive/appearance/makeup',
 'archive/fashion/outfits','archive/nightlife-food/menus','archive/nightlife-food/meals','archive/nightlife-food/snacks','archive/nightlife-food/drinks',
 'archive/items/consumables','archive/items/food','archive/items/drinks','archive/items/goods','archive/items/interactive-objects',
 'archive/secrets/easter-eggs','archive/secrets/codes','archive/secrets/safes','archive/criminal-underworld/safes',
 'archive/progression/unlockables','archive/progression/medals','archive/progression/objectives',
 'archive/transportation/routes','archive/transportation/schedules','archive/culture/advertisements','archive/culture/billboards',
 'archive/environment/weather','archive/environment/storms','archive/environment/day-night-cycle',
 'guides/controls','guides/faq','progress/100-percent','archive/music/songs','guides/clothing','archive/fashion','archive/collections','archive/stunts','archive/items'
];
const aliases={'archive/progression/trophies':'trophies','archive/progression/achievements':'trophies','archive/progression/challenges':'challenges','archive/cheats':'guides/cheats'};
export function inlineSection(item){
 if(!item)return null;
 if(Object.hasOwn(exactKinds,item.kind))return exactKinds[item.kind];
 const memberships=item.collections||[];
 const explicit=targets.find(s=>memberships.includes(s));
 if(protectedKinds.has(item.kind)&&!(item.kind==='Equipment'&&explicit?.startsWith('archive/weapons/')))return null;
 if(explicit)return explicit;
 for(const s of memberships)if(aliases[s])return aliases[s];
 return null;
}
export const inlineAnchor=id=>'entry-'+encodeURIComponent(id);
export function inlinePath(item){const section=inlineSection(item);return section?'/'+section+'#'+inlineAnchor(item.id):null;}
export function inlineTarget(hash){try{return hash.startsWith('#entry-')?decodeURIComponent(hash.slice(7)):null;}catch{return null;}}
export function prioritizeInline(groups,id){
 if(!id)return groups;
 const index=groups.findIndex(g=>g.items.some(e=>e.id===id));
 if(index<0)return groups;
 const selected=groups[index];
 return [{...selected,items:[...selected.items.filter(e=>e.id===id),...selected.items.filter(e=>e.id!==id)]},...groups.filter((_,i)=>i!==index)];
}

// Coalesce only byte-equivalent source records, never same-name map pins or variants.
// Exclude route identity and membership, but retain every other field as evidence.
const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])])):value;
export function inlineDuplicateKey(item){
 if(!inlineSection(item))return null;
 const {id,path,collections,...evidence}=item;
 return JSON.stringify(stable(evidence));
}
export function coalesceInlineItems(items,target,saved=[]){
 const seen=new Map(),out=[];
 for(const item of items){
  const key=inlineDuplicateKey(item);
  if(!key){out.push(item);continue;}
  if(!seen.has(key)){seen.set(key,out.length);out.push(item);continue;}
  const index=seen.get(key),previous=out[index];
  // Keep the requested or bookmarked record reachable, without deleting any stored IDs.
  if(item.id===target||(previous.id!==target&&saved.includes(item.id)&&!saved.includes(previous.id)))out[index]=item;
 }
 return out;
}
