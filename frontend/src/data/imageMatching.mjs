import {curatedSection,curatedRecord} from './curatedPhotography.mjs';
// Image evidence is independent of factual record data. Never present
// illustrative artwork as an entity screenshot.
const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const photos={
 experience:'rs-launch',explore:'vice_city_11',map:'vice_city_11',regions:'rs-leonida',locations:'vice_city_11',activities:'vice_city_05',
 story:'jason_and_lucia_01',characters:'jason_and_lucia_02','characters/protagonists':'jason_and_lucia_01','characters/supporting':'cal_hampton_01',
 missions:'story-preview','missions/main':'jason_and_lucia_01','story/timeline':'jason_and_lucia_01',
 // Navigation covers are editorial GTA VI scenes, not evidence of achievements,
 // guides or news events. Keep photographic covers on all six main destinations.
 progress:'vice_city_12',guides:'guides-preview',news:'news-preview',
 garage:'garage-preview',vehicles:'vice_city_24','vehicles/off-road':'garage-preview','vehicles/super':'car-thrax','vehicles/sports':'car-comet','vehicles/muscle':'car-gauntlet','vehicles/motorcycles':'bike-carbon',
 weapons:'weapon-556','weapons/handguns':'weapon-38','weapons/assault-rifles':'weapon-556','weapons/shotguns':'weapon-az1200','weapons/melee':'weapon-bat',
 'guides/fits':'lucia_caminos_01','guides/clothing':'lucia_caminos_01','mechanics/driving':'vice_city_24',
 nightlife:'vice_city_06',media:'rs-media',screenshots:'rs-screens',videos:'rs-trailer2',artwork:'rs-poster-2',wallpapers:'rs-poster-2',covers:'rs-poster-2',game:'rs-poster-2','game/editions':'rs-poster-2','news/announcements':'rs-trailer2','game/development':'rs-trailer2',
 'archive/world/regions':'rs-leonida','archive/world/cities':'vice_city_11','archive/world/islands':'leonida_keys_01','archive/world/wetlands':'grassrivers_03','archive/world/beaches':'vice_city_05','archive/world/mountains':'mount_kalaga_national_park_postcard',
 'archive/characters/protagonists':'jason_and_lucia_01','archive/characters/supporting-characters':'cal_hampton_01','archive/weapons/pistols':'weapon-1922','archive/weapons/revolvers':'weapon-38','archive/weapons/assault-rifles':'weapon-556','archive/weapons/shotguns':'weapon-az1200','archive/weapons/melee':'weapon-bat'
};
const icons={
 vehicle:'M-70 15h140l-12-38-25-15h-66l-25 15z M-48 15v20m96-20v20 M-45-4h90',
 cycle:'M-52 28a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M52 28a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M-52 3l29-48 30 48h-59l25-38 79 38-23-50h18',
 place:'M-64 12L0-44 64 12 M-44-2v56h88V-2 M-13 54V17h26v37',
 person:'M0-12a25 25 0 1 0 0-50a25 25 0 1 0 0 50 M-55 59v-10a55 55 0 0 1 110 0v10',
 media:'M-64-42h128v84H-64z M-16-22l38 22-38 22z',
 audio:'M-64 14v-28 M-42 34v-68 M-21 52v-104 M0 20v-40 M21 52v-104 M42 34v-68 M64 14v-28',
 progress:'M-58-42h116v84H-58z M-35-16l12 12 20-23 M-35 16l12 12 20-23 M15-12h25 M15 20h25',
 trophy:'M-32-48h64v34a32 32 0 0 1-64 0z M-32-36h-28v12a28 28 0 0 0 28 28 M32-36h28v12A28 28 0 0 1 32 4 M0 18v34 M-30 52h60',
 code:'M-27-36L-66 0l39 36 M27-36L66 0 27 36 M10-54L-10 54',
 money:'M-62-35h124v70H-62z M0-24a24 24 0 1 0 0 48a24 24 0 1 0 0-48 M-46 0h8 M38 0h8',
 fashion:'M-25-43l25 15 25-15 45 29-20 27-22-12v57h-56V1l-22 12-20-27z',
 world:'M-70 42l42-69 26 40 33-61 39 90z M-70 42h140',
 archive:'M-58-45h116v94H-58z M-58-20h116 M-31 6h62 M-31 26h45'
};
function iconFor(p){
 if(/bicycl|cycling/.test(p))return 'cycle';
 if(/vehicle|garage|racing|transport|driving/.test(p))return 'vehicle';
 if(/properties|real-estate|architecture|stores-services/.test(p))return 'place';
 if(/characters|organizations|gangs|appearance/.test(p))return 'person';
 if(/radio|music|podcast/.test(p))return 'audio';
 if(/television|culture|video|media|screenshots/.test(p))return 'media';
 if(/troph|achievement/.test(p))return 'trophy';
 if(/progress|saved|collection|challenge/.test(p))return 'progress';
 if(/cheat|controls|digital/.test(p))return 'code';
 if(/economy|money|price/.test(p))return 'money';
 if(/fashion|clothing|fits/.test(p))return 'fashion';
 if(/world|region|wildlife|environment|explore|location|map/.test(p))return 'world';
 return 'archive';
}
export function neutralArtwork(id){
 const key=norm(id)||'archive';let h=2166136261;
 for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
 const hue=215+(h>>>0)%75,accent=320+(h>>>8)%30;
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="hsl('+hue+',33%,24%)"/><stop offset="1" stop-color="#111222"/></linearGradient><radialGradient id="g"><stop stop-color="hsl('+accent+',60%,55%)" stop-opacity=".22"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="750" fill="url(#b)"/><ellipse cx="820" cy="210" rx="520" ry="420" fill="url(#g)"/><g transform="translate(600 330)" fill="none" stroke="#fff0d6" stroke-linecap="round" stroke-linejoin="round"><circle r="145" stroke-opacity=".13" stroke-width="2"/><circle r="115" stroke-opacity=".13" stroke-width="2"/><path d="'+icons[iconFor(key)]+'" stroke-width="5" stroke-opacity=".8"/></g><path d="M0 620 Q600 450 1200 620V750H0Z" fill="#111222" opacity=".22"/><!-- '+key+' --></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
const isPlaceholder=e=>!e?.image||e.placeholderImage||/placeholder\.svg(?:$|\?)/i.test(e.image)||e.image.startsWith('data:');
const exactRef=e=>!isPlaceholder(e)&&!e.spoiler&&!e.contextualImage&&!e.sharedPortrait&&Boolean(e.imageSource)&&(/^https:\/\//.test(e.image)||e.image.startsWith('/images/'));
const aliases={'supercars':'super','sports-cars':'sports','muscle-cars':'muscle','coupes':'coupes','sedans':'sedans','suvs':'suvs','off-road':'off-road','motorcycles':'motorcycles','bicycles':'bicycles','aircraft':'aircraft','watercraft':'boats','military':'military','emergency':'service','standout-vehicles':'standout'};
function vehicleMatches(e,id){
 const parts=id.split('/'),name=parts.at(-1),category=norm(e.category),type=norm(e.type);
 if(name==='bicycles')return type==='bicycle';
 if(name==='motorcycles')return type==='motorcycle';
 if(name==='military')return type==='military'||category==='military';
 if(name==='aircraft')return ['plane','helicopter','aircraft'].includes(type);
 if(['boats','watercraft'].includes(name))return type==='boat';
 if(name==='commercial')return e.collections?.includes('vehicles/commercial');
 if(parts[0]==='archive'){
  if(name==='cars')return type==='car';
  if(name==='pickups')return category==='pickups';
  if(name==='vans')return category==='vans';
  if(name==='trucks')return type==='truck'||category==='trucks';
  if(['industrial','utility'].includes(name))return category===name||category===name+'-vehicles';
  if(!aliases[name])return false;
 }
 return e.collections?.includes('vehicles/'+(aliases[name]||name));
}
export function sectionMedia(section,vehicles=[],used=new Set()){
 const id=section.id;
 const curated=curatedSection(id);
 if(curated){const [image,imageSubject,imageSourceUrl,local]=curated;return {image,imageFallback:local?'/images/'+local+'.webp':neutralArtwork(id),imageEvidence:'representative',imageSource:'Rockstar Games · curated GTA VI imagery',imageSourceUrl,imageSubject};}
 if(/^(?:archive\/)?vehicles\/[^/]+$/.test(id)){
  const candidate=vehicles.filter(e=>e.kind==='Vehicle'&&exactRef(e)&&vehicleMatches(e,id)&&!used.has(e.image)).sort((a,b)=>a.id.localeCompare(b.id))[0];
  if(candidate){used.add(candidate.image);return {image:candidate.image,imageFallback:neutralArtwork(id),imageEvidence:'representative',imageSource:candidate.imageSource,imageSourceUrl:candidate.relatedSources?.find(r=>r.label==='Vehicle image reference')?.url||candidate.source,imageSubject:candidate.title};}
 }
 const photo=photos[id];
 return photo?{image:'/images/'+photo+'.webp',imageFallback:neutralArtwork(id),imageEvidence:'representative',imageSource:'Existing credited GTA VI imagery'}:{image:neutralArtwork(id),imageFallback:neutralArtwork(id),imageEvidence:'illustration',imageSource:'Vice Atlas · illustrative artwork, not a game screenshot'};
}
export function resolveSectionImages(sections,vehicles=[]){
 const used=new Set();
 return sections.map(section=>({...section,...sectionMedia(section,vehicles,used)}));
}
const recordPlaceholder=e=>e.kind==='Vehicle'?'/images/vehicle-placeholder.svg':e.kind==='Character'?'/images/character-placeholder.svg':'/images/creator-data-placeholder.svg';
function safeRecord(e,reason){
 const fallback=recordPlaceholder(e);
 return {...e,image:fallback,imageFallback:fallback,placeholderImage:true,imageEvidence:'placeholder',imageMatchReason:reason,imageSource:undefined,imageSourceUrl:undefined};
}
export function resolveRecordImages(entries){
 const groups=new Map();
 for(const e of entries){
  if(isPlaceholder(e)||!['Vehicle','Weapon','Character'].includes(e.kind)||e.sharedPortrait||e.contextualImage)continue;
  const key=e.image.split('?')[0];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(e);
 }
 const duplicates=new Set();
 for(const group of groups.values())if(new Set(group.map(e=>e.kind+'|'+norm(e.title))).size>1)for(const e of group)duplicates.add(e.id);
 return entries.map(e=>{
  if(isPlaceholder(e)){const curated=curatedRecord(e);if(curated){const [image,imageSubject,imageSourceUrl]=curated;return {...e,image,imageFallback:recordPlaceholder(e),placeholderImage:false,imageEvidence:'reference',imageSource:'Rockstar Games · curated GTA VI imagery',imageSourceUrl,imageSubject};}return safeRecord(e,'No verified individual image');}
  if(duplicates.has(e.id))return safeRecord(e,'Conflicting image identity; review required');
  if(['source-guide','atlas-privacy','trailer-1'].includes(e.id))return safeRecord(e,'Unrelated or wrong-trailer illustration removed');
  return {...e,imageFallback:recordPlaceholder(e),imageEvidence:e.sharedPortrait||e.contextualImage?'contextual':'reference'};
 });
}
export function imageAudit(sections,entries){
 const summarize=rows=>rows.reduce((m,r)=>(m[r.imageEvidence||'unclassified']=(m[r.imageEvidence||'unclassified']||0)+1,m),{});
 return {sections:sections.length,archiveSections:sections.filter(s=>s.id.startsWith('archive/')).length,sectionEvidence:summarize(sections),records:entries.length,recordEvidence:summarize(entries),unverifiedRecords:entries.filter(e=>e.placeholderImage).map(e=>({id:e.id,title:e.title,kind:e.kind,reason:e.imageMatchReason})),representatives:sections.filter(s=>s.imageSubject).map(s=>({id:s.id,subject:s.imageSubject,image:s.image,source:s.imageSourceUrl}))};
}
