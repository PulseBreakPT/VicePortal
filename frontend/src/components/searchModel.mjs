// Search is a presentation index: no record IDs, paths, or data are mutated.
export const normalizeSearch=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function indexSearch(items){
 return items.map((item,order)=>({item,order,title:normalizeSearch(item.title),metadata:normalizeSearch([item.kind,item.category,item.attributes?.Manufacturer,item.attributes?.['Base model']].filter(Boolean).join(' ')),description:normalizeSearch(item.description)}));
}
export function rankSearch(index,query,scope,spoilers,hidden){
 const phrase=normalizeSearch(query),words=phrase.split(' ').filter(Boolean);
 const result=[];
 for(const row of index){
  const {item,title,metadata,description}=row;
  if(hidden(item,spoilers)||(scope==='Pages'&&item.kind!=='Section')||(scope==='Dossiers'&&item.kind==='Section'))continue;
  const meta=item.spoiler&&!spoilers?normalizeSearch(item.kind):metadata;
  const body=item.spoiler&&!spoilers?'':description;
  if(!words.every(word=>title.includes(word)||meta.includes(word)||body.includes(word)))continue;
  const score=!phrase?0:title===phrase?1000:title.startsWith(phrase)?700:title.includes(phrase)?500:words.every(word=>title.includes(word))?300:words.every(word=>title.includes(word)||meta.includes(word))?180:60;
  result.push({...row,score});
 }
 return result.sort((a,b)=>b.score-a.score||a.order-b.order).map(r=>r.item);
}
