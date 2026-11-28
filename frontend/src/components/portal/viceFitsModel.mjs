// Vice Fits references canonical entries; it never creates duplicate dossiers.
const norm=v=>String(v??'').normalize('NFKC').trim().toLowerCase();
export const fashionKinds=['Clothing','Outfit','Hairstyle','Hair color','Makeup','Tattoo','Accessory','Jewelry'];
const memberships=e=>e.collections||[];
export const isFashion=e=>fashionKinds.includes(e.kind)||memberships(e).some(c=>c.startsWith('archive/fashion/')&&!['Guide','Location','Store chain','Brand'].includes(e.kind));
export const isStyleStore=e=>memberships(e).some(c=>['archive/stores-services/clothing-stores','archive/stores-services/footwear-stores','archive/stores-services/beauty-salons','archive/stores-services/tattoo-studios'].includes(c));
export const uniqueEntries=items=>[...new Map(items.filter(e=>e.id&&e.path).map(e=>[e.id,e])).values()];
export const classification=e=>e.attributes?.['Source classification']||e.category||e.kind;
export const priceRange=e=>{
 const raw=String(e.attributes?.['Source-listed price']??e.attributes?.Price??'').trim();
 const m=raw.match(/^\$([\d,]+(?:\.\d{1,2})?)(?:\s*(?:to|–|-)\s*\$([\d,]+(?:\.\d{1,2})?))?$/i);
 if(!m)return null;
 const min=Number(m[1].replace(/,/g,'')),max=m[2]?Number(m[2].replace(/,/g,'')):min;
 return Number.isFinite(min)&&Number.isFinite(max)&&max>=min?{min,max}:null;
};
export function buildFashionIndex(entries){
 const stores=uniqueEntries(entries.filter(isStyleStore)),items=uniqueEntries(entries.filter(isFashion));
 const names=new Map();
 for(const s of stores){const k=norm(s.title);if(!names.has(k))names.set(k,[]);names.get(k).push(s);}
 const matches=new Map();
 for(const e of items){
  // The source lists brand and shop names as separate middle-dot fields.
  // Match exact complete tokens against known stores, never fuzzy geography.
  const a=e.attributes||{};
  const tokens=[a['Source-listed details'],a.Store,a.Stores,a.Shop,a.Shops].filter(v=>typeof v==='string').flatMap(v=>v.split(/ · |, /)).map(norm);
  matches.set(e.id,uniqueEntries([...new Set(tokens)].flatMap(t=>names.get(t)||[])));
 }
 return {items,stores,matches};
}
export function normalizeSelection(ids,allowed){
 if(!Array.isArray(ids))return [];
 return [...new Set(ids.filter(id=>typeof id==='string'&&allowed.has(id)))].slice(0,30);
}
export function estimate(items){
 const total={min:0,max:0,unknown:0};
 for(const e of items){const p=priceRange(e);if(!p)total.unknown++;else{total.min+=p.min;total.max+=p.max;}}
 return total;
}
export function filterFashion(index,{query='',category='All',store='All'}={}){
 const q=norm(query);
 return index.items.filter(e=>(category==='All'||classification(e)===category)&&(store==='All'||index.matches.get(e.id)?.some(s=>s.id===store))&&(!q||norm([e.title,classification(e),e.attributes?.['Source-listed details'],...(index.matches.get(e.id)||[]).map(s=>s.title)].filter(Boolean).join(' ')).includes(q)));
}
export function parseShared(search,allowed){
 try{const p=new URLSearchParams(search);const character=p.get('character');return {name:(p.get('look')||'Shared look').slice(0,80),character:['Jason','Lucia','Unspecified'].includes(character)?character:'Unspecified',ids:normalizeSelection((p.get('pieces')||'').split(','),allowed)};}catch{return {name:'Shared look',character:'Unspecified',ids:[]};}
}
export function shareQuery(look){return new URLSearchParams({look:look.name.slice(0,80),character:look.character,pieces:look.ids.join(',')}).toString();}
