import {buildGeographicCrosswalk} from './githubGeography.mjs';
// Pinned, explicitly licensed input files. No third-party media or game dumps.
export const githubSources={
 map:{repo:'fbritoferreira/gta6',sha:'77cd5024140f8ff857363998a210750191d9c777',credit:'Open GTA 6 Map (fbritoferreira and contributors)',license:'CC BY 4.0',notice:'LICENSE',files:{locations:'public/data/locations.json',places:'public/data/places.json',categories:'public/data/categories.json',removed:'public/data/removed.json'}},
 landmarks:{repo:'rolux/gtadb.org',sha:'55904430bd0aea5837c5501b4c4be8f12cd87a3c',credit:'GTA VI Landmarks Data — gtadb.org and contributors',license:'CC BY 4.0',notice:'LICENSE-DATA',files:{landmarks:'map/data/6/landmarks.json'}},
 guide:{repo:'teekamsuthar/awesome-gta-6',sha:'91f0783525a86c87072ba48de131477ba3a198f5',credit:'Awesome GTA 6 (teekamsuthar and contributors)',license:'CC0-1.0',notice:'LICENSE',files:{cheats:'data/cheats.json',missions:'data/missions.json'}},
 radio:{repo:'NotHGM/gta6-hash-database',sha:'6e1feaca0a79446dc0e32e1247e9af717f1ea5cb',credit:'NotHGM and HolyRoses/gta6-explorer',license:'MIT',notice:'LICENSE',files:{tracks:'data/radio/tracklist.tsv',stations:'data/radio/stations.tsv'}}
};
export const githubFile=(p,k)=>'https://github.com/'+githubSources[p].repo+'/blob/'+githubSources[p].sha+'/'+githubSources[p].files[k];
export const rawFile=(p,path)=>'https://raw.githubusercontent.com/'+githubSources[p].repo+'/'+githubSources[p].sha+'/'+path;
export const licenseFile=p=>'https://github.com/'+githubSources[p].repo+'/blob/'+githubSources[p].sha+'/'+githubSources[p].notice;
const norm=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const compact=v=>norm(v).replace(/ /g,'');
const known=v=>v!=null&&String(v).trim()!==''&&!/^(?:not verified|unknown|unverified|not (?:known|confirmed|available|documented)|pending|n\/a\b|tbd\b|—$)/i.test(String(v).trim());
const safe=v=>typeof v==='string'||typeof v==='number'||typeof v==='boolean'?v:'';
const named=v=>known(v)&&!/^\?|^\[|^unnamed\b|^unknown\b/i.test(String(v).trim());
const unique=v=>[...new Set(v)];
const slug=v=>norm(v).replace(/ /g,'-');
const hash=v=>{let h=2166136261;for(const c of String(v)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
function add(map,key,v){if(!key)return;if(!map.has(key))map.set(key,[]);map.get(key).push(v);}
function terms(v){return String(v??'').split(/[,;·]/).map(norm).filter(Boolean);}
const areas=e=>[e.attributes?.Area,e.attributes?.Region,e.attributes?.District,e.attributes?.Neighbourhood,e.attributes?.Neighborhood,e.attributes?.County].flatMap(terms);
const locName=e=>String(e.title??'').split(' · ').at(-1);
const urlKey=v=>String(v??'').replace(/\/$/,'');
const songKey=(title,artist)=>norm(title)+'|'+norm(artist);
const artist=e=>e.attributes?.['Recording artist']||e.attributes?.Artist;
const refs=(p,k)=>[{label:githubSources[p].credit+' · '+githubSources[p].license+' · adapted data',url:githubFile(p,k)},{label:'Source licence',url:licenseFile(p)}];
function indexRows(entries){
 const title=new Map(),places=new Map(),allNames=new Map(),links=new Map(),songs=new Map();
 entries.forEach((e,i)=>{
  add(title,e.kind+'|'+norm(e.title),i);
  if(e.kind==='Song')add(songs,songKey(e.title,artist(e)),i);
  if(['Location','Collectible','Region'].includes(e.kind)){
   for(const n of unique([norm(e.title),norm(locName(e))])){add(places,n,i);add(allNames,compact(n),i);}
   for(const u of unique([e.source,...(e.relatedSources||[]).map(r=>r.url)]))if(String(u).startsWith('https://gtatown.com/locations/'))add(links,urlKey(u),i);
  }
 });return {title,places,allNames,links,songs};
}
const fields=(r)=>Object.fromEntries(Object.entries(r).filter(([,v])=>known(v)));
function adaptMap(r,k,categories){
 if(!r||!named(r.id))throw Error('Missing map ID');
 const cat=categories.get(r.kind);
 const title=r.name||r.title||r.type||cat?.name||'';
 const attributes=fields({'Open GTA 6 Map ID':String(r.id),'Open map X':Number.isFinite(r.x)?r.x:'','Open map Y':Number.isFinite(r.y)?r.y:'','Map category':safe(r.kind),'Real-life reference':safe(r.real_life),'Available services':safe(r.service),'Map source confidence':safe(r.confidence)});
 return {id:String(r.id),title,kind:cat?.group==='Collectibles'?'Collectible':'Location',category:cat?.name||r.kind||'Map location',area:safe(r.area),attributes,refs:(Array.isArray(r.source_urls)?r.source_urls:[]).filter(u=>typeof u==='string'&&u.startsWith('https://gtatown.com/locations/')),alias:safe(r.same_as),sourceKey:k,spoiler:r.spoiler===true||r.hidden===true};
}
function rawLandmarks(data){
 return Object.entries(data).map(([id,v])=>{
  if(!Array.isArray(v)||typeof v[0]!=='string')throw Error('Malformed GTADB row '+id);
  const [title,...area]=v[0].split(',').map(s=>s.trim());
  return {id,title,area:area.join(', '),attributes:fields({'GTADB landmark ID':id,'GTADB game X':Number.isFinite(v[1]?.[0])?v[1][0]:'','GTADB game Y':Number.isFinite(v[1]?.[1])?v[1][1]:'','Real-life reference':safe(v[3])}),sourceKey:'landmarks'};
 });
}
function parseTSV(s){const [header,...lines]=String(s).trim().split(/\r?\n/);const keys=header.split('\t');return lines.filter(Boolean).map(l=>{const cells=l.split('\t');if(cells.length!==keys.length)throw Error('TSV width mismatch');return Object.fromEntries(keys.map((k,i)=>[k,cells[i]]));});}
export function normalizeGitHubData(raw){
 const cat=new Map(raw.categories.kinds.map(c=>[c.key,c]));
 const removed=new Set(Array.isArray(raw.removed)?raw.removed.map(x=>typeof x==='string'?x:x.id):Object.keys(raw.removed||{}));
 const locations=raw.locations.map(r=>adaptMap(r,'locations',cat)).filter(r=>!removed.has(r.id));
 const places=raw.places.map(r=>adaptMap(r,'places',cat)).filter(r=>!removed.has(r.id));
 const all=[...locations,...places];if(new Set(all.map(r=>r.id)).size!==all.length)throw Error('Duplicate open map IDs');
 const tracks=parseTSV(raw.tracks).filter(r=>named(r.title)&&named(r.artist)&&named(r.station));
 const stations=parseTSV(raw.stations).filter(r=>named(r.name));
 const cheats=raw.cheats.cheats.map(r=>({title:r.name,attributes:fields({'Unlock requirement':safe(r.unlock),'Button sequence':Array.isArray(r.input)?r.input.join(' · '):'','Guide verification':safe(r.status)}),spoiler:r.spoiler===true||!named(r.name),status:r.status}));
 const missions=raw.missions.chapters.flatMap(c=>c.missions.map(r=>({title:r.name,attributes:fields({'Story order':safe(r.number),'Chapter order':safe(r.chapter_order),'Chapter':typeof c.chapter==='number'?'Chapter '+c.chapter+': '+c.title:''}),spoiler:r.spoiler!==false||!named(r.name)})));
 return {schema:1,locations,places,landmarks:rawLandmarks(raw.landmarks),tracks,stations,cheats,missions};
}
export function mergeGitHubData(entries,data,creator){
 const out=entries.slice(),idx=indexRows(out),review=[],conflicts=[],changed=new Set(),counts={rows:0,matched:0,enriched:0,fields:0,added:0,review:0,skipped:0},byDataset={};
 const stats=k=>byDataset[k]||=( {rows:0,matched:0,enriched:0,fields:0,added:0,review:0,skipped:0});
 function tick(k,m,n=1){counts[m]+=n;stats(k)[m]+=n;}
 function hold(k,r,reason){tick(k,'review');review.push({dataset:k,id:r.id||r.title,title:r.title,reason});}
 function fill(i,r,p,k,extra=[]){
  const key=p+'/'+k;tick(key,'matched');
  const old=out[i],a={...old.attributes};let n=0;
  for(const [f,v] of Object.entries(r.attributes||{})){if(!known(v))continue;const aliases={'real life reference':['real life','real counterpart','real life inspiration'],'available services':['services'],'unlock requirement':['unlock','requirement'],'chapter order':['order within chapter']};const equivalent=Object.keys(a).filter(x=>norm(x)===norm(f)||(aliases[norm(f)]||[]).includes(norm(x)));const existing=equivalent.find(x=>known(a[x]))||equivalent[0]||f;if(!known(a[existing])){a[existing]=v;n++;}else if(norm(a[existing])!==norm(v))conflicts.push({dataset:key,id:r.id||r.title,entryId:old.id,field:existing,retained:a[existing],candidate:v});}
  if(!n)return;
  out[i]={...old,attributes:a,relatedSources:[...new Map([...(old.relatedSources||[]),...refs(p,k),...extra].map(x=>[x.url,x])).values()]};changed.add(old.id);tick(key,'enriched');tick(key,'fields',n);
 }
 function create(r,p,k,collection,id,kind,extra=[]){
  const key=p+'/'+k;
  if(out.some(e=>e.id===id||e.path==='/'+collection+'/'+id))throw Error('Duplicate V3 ID '+id);
  const item={id,title:r.title,kind,category:r.category,source:githubFile(p,k),path:'/'+collection+'/'+id,collections:[collection],status:'Community reference',spoiler:false,creatorDataset:'github-v3',dataCredit:githubSources[p].credit+' · '+githubSources[p].license,attributes:r.attributes,description:'Source-listed GTA VI record. Identity and factual metadata are attributed to the credited community dataset.',relatedSources:[...refs(p,k),...extra],image:'/images/creator-data-placeholder.svg',imageFallback:'/images/creator-data-placeholder.svg',placeholderImage:true};
  out.push(item);tick(key,'added');return out.length-1;
 }
 const geo=buildGeographicCrosswalk(entries,data,creator);
 let geographicMatches=0;
 const lm=new Map((data.landmarks||[]).map(r=>[r.id,r]));
 const mapToEntry=new Map(),claimedEntries=new Set();
 const sorted=[...(data.locations||[]),...(data.places||[])];
 const names=new Map(),mapNamesByArea=new Map();for(const r of sorted)if(named(r.title)){add(names,compact(r.title),r);for(const a of terms(r.area))add(mapNamesByArea,compact(r.title)+'|'+a,r);}
 for(const r of sorted){
  const k='map/'+r.sourceKey;tick(k,'rows');
  if(r.spoiler||!named(r.title)){tick(k,'skipped');continue;}
  if(r.alias){const i=mapToEntry.get(r.alias);if(i!==undefined){const {['Open GTA 6 Map ID']:omit,['Open map X']:omitX,['Open map Y']:omitY,...attributes}=r.attributes;fill(i,{...r,attributes},'map',r.sourceKey);mapToEntry.set(r.id,i);}else hold(k,r,'Explicit same_as target unresolved');continue;}
  if(geo.blockedSourceIds.has(r.id)){hold(k,r,'Shared source ID has conflicting or ambiguous coordinates');continue;}
  const spatial=geo.bySourceId.get(r.id);
  if(spatial){
   const i=spatial.index;
   if(claimedEntries.has(i)){hold(k,r,'Spatial identity already claimed');continue;}
   fill(i,r,'map',r.sourceKey,[{label:'GTA Town pin · '+spatial.method,url:spatial.url}]);
   mapToEntry.set(r.id,i);claimedEntries.add(i);geographicMatches++;continue;
  }
  let exact=unique(r.refs.flatMap(u=>idx.links.get(urlKey(u))||[])).filter(i=>out[i].kind===r.kind);
  const candidates=unique(idx.places.get(norm(r.title))||[]);
  const a=terms(r.area);
  if(!exact.length)exact=candidates.filter(i=>out[i].kind===r.kind&&!geo.byEntry.has(i)&&(!geo.calibration.enabled||!geo.rawByEntry.has(i)||!Number.isFinite(r.attributes?.['Open map X'])||!Number.isFinite(r.attributes?.['Open map Y']))&&a.length&&areas(out[i]).some(x=>a.includes(x)&&(mapNamesByArea.get(compact(r.title)+'|'+x)||[]).length===1));
  if(exact.length===1&&out[exact[0]].kind===r.kind){
   const i=exact[0];if(claimedEntries.has(i)){hold(k,r,'Multiple map IDs for canonical record');continue;}fill(i,r,'map',r.sourceKey);mapToEntry.set(r.id,i);claimedEntries.add(i);continue;
  }
  if(exact.length||candidates.length||idx.allNames.has(compact(r.title))){hold(k,r,'Existing name or ambiguous identity');continue;}
  // New named places only: shared upstream landmark ID, matching name, no existing name,
  // no duplicate source name, and no anonymous/generic marker. No invented collectible IDs.
  const l=lm.get(r.id),name=norm(r.title);
  const generic=/^(?:location|building|hotel|restaurant|garage|house|shop|store|parking|unknown|apartment|residential|road|bridge|park|beach|gas station|warehouse)(?: \d+)?$/i.test(name);
  if(r.sourceKey==='places'&&r.kind==='Location'&&l&&norm(l.title)===name&&a.length&&terms(l.area).some(x=>a.includes(x))&&!generic&&name.length>=5&&names.get(compact(r.title))?.length===1){
   const attrs={...r.attributes,...fields({Area:r.area})};
   const i=create({...r,attributes:attrs},'map','places','locations','github-v3-place-'+slug(r.id),'Location');
   mapToEntry.set(r.id,i);claimedEntries.add(i);add(idx.places,name,i);add(idx.allNames,compact(r.title),i);
  }else hold(k,r,'No independently resolvable canonical identity');
 }
 for(const r of data.landmarks||[]){
  const k='landmarks/landmarks';tick(k,'rows');const shared=mapToEntry.get(r.id),spatial=geo.landmarkById.get(r.id);const i=shared!==undefined?shared:spatial?.index;
  if(i!==undefined&&named(r.title)&&(norm(locName(out[i]))===norm(r.title)||spatial?.index===i)&&(!spatial||spatial.index===i)){
   fill(i,r,'landmarks','landmarks',spatial?[{label:'GTA Town pin · '+spatial.method,url:spatial.url}]:[]);
  }else {if(!named(r.title))tick(k,'skipped');else hold(k,r,'No shared matched map ID and name');}
 }
 for(const [key,kind] of [['cheats','Cheat'],['missions','Mission']])for(const r of data[key]||[]){
  const k='guide/'+key;tick(k,'rows');
  if(r.spoiler||(key==='cheats'&&r.status!=='verified')){tick(k,'skipped');continue;}
  const aliases={'South Leonida Estate':'South Leonida Real Estate','Car Services':'Car Service','Steal the Zorruso for Randy':'Steal the Zorrusso for Randy'};
  let matches=idx.title.get(kind+'|'+norm(r.title))||[];
  if(!matches.length&&key==='missions'&&aliases[r.title])matches=(idx.title.get(kind+'|'+norm(aliases[r.title]))||[]).filter(i=>norm(out[i].attributes?.Chapter)===norm(r.attributes.Chapter));
  if(matches.length!==1){hold(k,r,'No unique canonical title');continue;}
  // Avoid duplicating an existing input or mission order under another label.
  const e=out[matches[0]],a={...r.attributes};
  if(key==='cheats'&&Object.keys(e.attributes||{}).some(x=>/^(inputs?|button sequence|ps5 input|xbox input)$/i.test(x)&&known(e.attributes[x])))delete a['Button sequence'];
  if(key==='missions'&&Object.keys(e.attributes||{}).some(x=>/^(order|story order|mission order)$/i.test(x)&&known(e.attributes[x])))delete a['Story order'];
  fill(matches[0],{...r,attributes:a},'guide',key);
 }
 const trackGroups=new Map();
 for(const r of data.tracks||[]){tick('radio/tracks','rows');const k=songKey(r.title,r.artist);if(!trackGroups.has(k))trackGroups.set(k,{title:r.title,artist:r.artist,stations:new Set()});trackGroups.get(k).stations.add(r.station);}
 const songNames=new Set(out.filter(e=>e.kind==='Song').map(e=>compact(e.title)));
 const sourceSongNames=new Map();for(const [k,r] of trackGroups)add(sourceSongNames,compact(r.title),k);
 const stationNames=new Set((data.stations||[]).map(r=>norm(r.name)));
 for(const [k,r] of trackGroups){const matches=idx.songs.get(k)||[],attrs={'Recording artist':r.artist,'Radio tracklist stations':[...r.stations].sort().join(' · ')};
  if(matches.length===1){const e=out[matches[0]];if(known(e.attributes?.['Source listing']))delete attrs['Radio tracklist stations'];fill(matches[0],{...r,attributes:attrs},'radio','tracks');}
  else if(matches.length)hold('radio/tracks',r,'Ambiguous recording identity');
  else if(!songNames.has(compact(r.title))&&sourceSongNames.get(compact(r.title))?.length===1&&named(r.artist)&&norm(r.title).length>=3&&[...r.stations].every(s=>stationNames.has(norm(s)))){
   const id='github-v3-song-'+slug(r.title+' '+r.artist).slice(0,100)+'-'+hash(k);
   create({...r,category:'Songs',attributes:attrs},'radio','tracks','archive/music/songs',id,'Song');songNames.add(compact(r.title));
  }else hold('radio/tracks',r,'New recording or artist alias requires review');
 }
 for(const r of data.stations||[]){tick('radio/stations','rows');const matches=idx.title.get('Radio station|'+norm(r.name))||[];
  if(matches.length===1){fill(matches[0],{title:r.name,attributes:fields({'Radio catalogue key':r.key,'Recording count (source index)':/^\d+$/.test(r.recordings)?Number(r.recordings):'', 'Broadcast format':r.kind})},'radio','stations');}
  else hold('radio/stations',{title:r.name},'Station or broadcast identity not unique');
 }
 counts.enriched=changed.size;return {entries:out,counts,byDataset,review,conflicts,geography:{...geo.calibration,matched:geographicMatches}};
}
