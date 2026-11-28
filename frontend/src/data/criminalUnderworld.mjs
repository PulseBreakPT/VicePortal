export const gangGroups = [
  [
    "final-chapter-mc",
    "Final Chapter MC",
    "Outlaw motorcycle club",
    "Ambrosia",
    "The club maintains a charitable public image while operating criminal rackets.",
    "Farm Fix Meth Lab|Biker Hideout|Hog Stars Garage|Irons Building Supply",
    "https://www.gtabase.com/gangs/gta-6/final-chapter-mc",
    {
      "Colors": "Black",
      "Founding year (patch evidence)": "1982",
      "Associated vehicles": "Avarus; Sovereign 107",
      "Reported inspiration": "Bandidos MC; Warlocks MC"
    },
    [
      "Final Chapter"
    ]
  ],
  [
    "kingfishers",
    "Kingfishers",
    "Smuggling network",
    "Grassrivers, South Leonida",
    "A local outfit moving contraband through the wetlands.",
    "Fishing Shacks|Sunrise RV Park|Manatee Motel",
    "https://www.gtabase.com/gta-6/gangs/kingfishers",
    {},
    []
  ],
  [
    "kolt-associates",
    "Kolt & Associates",
    "Crime family",
    "Port Gellhorn, Kelly County",
    "A family-run outfit associated with illicit painkiller sales.",
    "Kingpin Bowling|June Warehouse|La Cascara Motel|Brooks Boatworks|Stash House",
    "https://www.gtabase.com/gta-6/gangs/kolt-associates",
    {},
    [
      "Kolts & Associates",
      "Kolts and Associates",
      "Kolt and Associates"
    ]
  ],
  [
    "la-polilla-negra",
    "La Polilla Negra",
    "Drug cartel",
    "Watson Bay, Mariana County",
    "A Colombian cartel with operations in the Watson Bay area.",
    "Palmer Fishing Warehouse|Watson Bay Safehouse",
    "https://www.gtabase.com/gta-6/gangs/la-polilla-negra",
    {},
    []
  ],
  [
    "m7",
    "M7",
    "Street gang",
    "Hamlet, South Leonida",
    "A Salvadoran gang linked to narcotics and extortion.",
    "M7 Compound|Weed Grow",
    "https://www.gtabase.com/gta-6/gangs/m7",
    {
      "Colors": "Blue",
      "Reported inspiration": "MS-13"
    },
    []
  ],
  [
    "ptt-youngin",
    "PTT Youngin$",
    "Street gang",
    "Southside, Vice City",
    "A younger Southside outfit with a prominent social-media presence.",
    "Southside Trap House|Kamar Devon Community Center",
    "https://www.gtabase.com/gangs/gta-6/ptt-youngin",
    {
      "Colors": "Neon green; cyan; magenta",
      "Bonus operation": "Illegal Goods Store (Ultimate Edition only)"
    },
    [
      "PTT Youngins"
    ]
  ],
  [
    "san4san",
    "San4San",
    "Street gang",
    "La Perle, Vice City",
    "A Haitian gang with longstanding ties to the local music scene.",
    "Sound4Sond Studio|La Perle Trap House|Illegal Sneaker Trade|JanJak’s Garage|Parlor Apartments",
    "https://www.gtabase.com/gangs/gta-6/san4san",
    {
      "Also known as": "S4S; San 4 San"
    },
    [
      "San 4 San",
      "S4S"
    ]
  ],
  [
    "guardia-brothers",
    "The Guardia Brothers",
    "Crime family",
    "Little Cuba, Vice City",
    "A Cuban criminal family involved in racketeering and political corruption.",
    "Saber Shipping Yard|Casa Guardia|Saber Shipping Facility",
    "https://www.gtabase.com/gta-6/gangs/the-guardia-brothers",
    {},
    [
      "Guardia Brothers"
    ]
  ],
  [
    "other-criminals",
    "Other Criminals",
    "Independent operations",
    "Leonida",
    "The tracker groups unaffiliated criminal operations here; it is not one gang.",
    "Exotic Animals Front|Mill Station Radar Base|Industrial Weed Grow|Slator Towing Inc|Leonida Carrier Warehouse|Cigar Import Front|Chatfield Storage & Logistics|Ocean Beach Lab|Vespucci Mansion|Gas Station Meth Front|Walker Farm|Backroom Weed Front|Carter Mining Boathouse",
    "https://www.gtabase.com/gta-6/gangs/other-criminals",
    {},
    []
  ]
];
const extras = [
  [
    "albanian-mob",
    "Albanian Mob",
    "Crime family",
    "A criminal organization encountered in the story.",
    true,
    "mafia"
  ],
  [
    "devils-dozen",
    "Devil’s Dozen",
    "Criminal group",
    "An organization connected to a story contact.",
    true,
    "factions"
  ],
  [
    "thrillbilly-mud-club",
    "Thrillbilly Mud Club",
    "Motorcycle club",
    "A dirt-bike club based in Kelly County.",
    true,
    "clubs"
  ],
  [
    "brian-heder-crew",
    "Brian Heder’s Crew",
    "Smuggling network",
    "Brian Heder is associated with a smuggling business in the Keys.",
    false,
    "factions"
  ],
  [
    "raul-bautista-crew",
    "Raul Bautista’s Crew",
    "Heist crew",
    "A group assembled around Raul Bautista for robberies.",
    true,
    "factions"
  ],
  [
    "kordell-grant-crew",
    "Kordell Grant’s Crew",
    "Criminal group",
    "A crew linked to the Ajax Gym bodybuilding scene.",
    true,
    "factions"
  ],
  [
    "fap",
    "FAP",
    "Revolutionary group",
    "A revolutionary faction appearing in the story.",
    true,
    "factions"
  ],
  [
    "cellerica",
    "Cellerica",
    "Cult / business",
    "A fictional business depicted with cult-like characteristics.",
    true,
    "factions"
  ],
  [
    "the-dodos",
    "The Dodos",
    "Activist group",
    "An animal-rights organization encountered in side content.",
    true,
    "associations"
  ],
  [
    "only-raw-records",
    "Only Raw Records",
    "Record label",
    "A Vice City music label associated with Dre’Quan Priest and Real Dimez.",
    false,
    "record-labels"
  ]
];

const GUIDE='https://www.powerpyx.com/gta-6-all-illegal-gang-operations-locations/';
const MAP='https://www.gtabase.com/gta-6/map/?feature=gang-operation';
const STORY='https://gta6walk.com/guides/gta-6-gangs-and-factions/';
const OFFICIAL='https://www.rockstargames.com/VI/only-in-leonida';
const IMAGE='/images/creator-data-placeholder.svg';
const normalize=s=>String(s??'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
const slug=s=>String(s).toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const uniq=a=>[...new Set(a)];
const links=a=>[...new Map(a.filter(x=>x?.url).map(x=>[x.url,x])).values()];
const ref=(label,url)=>({label,url});
const unknown=v=>v==null||v===''||/^(not verified|unknown|unverified|not documented)/i.test(String(v));
const base=(id,title,kind,category,section,source,description,attributes,collections,relatedSources,spoiler=false)=>({id,title,kind,category,path:'/'+section+'/'+id,collections:uniq([section,...collections]),source,description,attributes,relatedSources,status:'Community reference',creatorDataset:'criminal-underworld',verifiedOn:'2026-11-28',spoiler,image:IMAGE,imageFallback:IMAGE,placeholderImage:true});
export const operationCount=gangGroups.reduce((n,g)=>n+g[5].split('|').length,0);
export const bonusOperationCount=1;
export function mergeCriminalUnderworld(existing){
 const entries=existing.slice(),review=[],counts={added:0,enriched:0,review:0};
 const nameIndex=new Map();
 function index(e,i){const key=normalize(e.title);if(!nameIndex.has(key))nameIndex.set(key,[]);nameIndex.get(key).push(i);}
 entries.forEach(index);
 function apply(candidate,aliases=[],isOperation=false){
  const keys=uniq([candidate.title,...aliases].map(normalize));
  const matches=uniq(keys.flatMap(k=>nameIndex.get(k)||[]));
  const direct=entries.findIndex(e=>e.id===candidate.id);
  const compatible=matches.filter(i=>{
   const e=entries[i];
   if(isOperation)return ['Location','Property','Collectible','Activity','Gang operation','Business','Store'].includes(e.kind);
   return ['Faction','Gang','Organization','Organisation','Group','Club','Brand','Criminal organization','Record label','Company'].includes(e.kind)||e.collections?.includes('gangs')||e.collections?.some(c=>c.startsWith('archive/organizations/'));
  });
  const selected=direct>=0?[direct]:compatible;
  const generic=isOperation&&/^(stash house|weed grow|biker hideout|fishing shacks)$/i.test(candidate.title);
  if((matches.length>1&&direct<0)||(matches.length&&selected.length!==1)||(generic&&direct<0&&selected.length===1&&normalize(entries[selected[0]].attributes?.Faction)!==normalize(candidate.attributes.Faction))){
   review.push({title:candidate.title,reason:'Existing identity requires review',candidateIds:matches.map(i=>entries[i].id)});counts.review++;return;
  }
  if(selected.length===1){
   const i=selected[0],old=entries[i],attributes={...old.attributes};
   Object.entries(candidate.attributes).forEach(([k,v])=>{if(unknown(attributes[k]))attributes[k]=v;});
   entries[i]={...old,attributes,collections:uniq([...(old.collections||[]),...candidate.collections]),relatedSources:links([...(old.relatedSources||[]),ref('Original record',old.source),...candidate.relatedSources,ref('Underworld reference',candidate.source)])};counts.enriched++;return;
  }
  if(entries.some(e=>e.path===candidate.path)){review.push({title:candidate.title,reason:'Existing route collision'});counts.review++;return;}
  index(candidate,entries.length);entries.push(candidate);counts.added++;
 }
 for(const [id,title,type,area,description,raw,source,attributes,aliases] of gangGroups){
  const operations=raw.split('|');
  const section=type==='Street gang'?'street-gangs':type==='Outlaw motorcycle club'?'motorcycle-clubs':type==='Crime family'?'crime-families':type==='Drug cartel'?'cartels':type==='Smuggling network'?'smuggling':'independent';
  const archive=type==='Crime family'?'mafia':type==='Drug cartel'?'cartels':type==='Outlaw motorcycle club'?'clubs':'factions';
  apply(base('faction-'+id,title,'Faction',type,'gangs',source,description,{Territory:area,'Tracked operations':operations.length,'Operation names':operations.join(' · '),...attributes},['gangs/'+section,'archive/organizations/'+archive,...(id==='other-criminals'?[]:['archive/organizations/gangs'])],[ref('GTABase faction profile',source),ref('PowerPyx operation index',GUIDE),ref('GTABase operation map',MAP)]),aliases);
  const list=id==='ptt-youngin'?[...operations,'Illegal Goods Store']:operations;
  for(const name of list){
   const bonus=id==='ptt-youngin'&&name==='Illegal Goods Store';
   const label=bonus?'PTT Youngin$ Illegal Goods Store':name;
   const alias=bonus?['Illegal Goods Store']:name==='Sound4Sond Studio'?['Sound4Sound Studio']:[];
   apply(base('gang-op-'+id+'-'+slug(name),label,'Gang operation','Illegal operation','gangs/operations',GUIDE,'An in-game illegal operation indexed in the credited location guide.',{Faction:title,'Edition availability':bonus?'Ultimate Edition only':'Standard and Ultimate','Counts toward 100%':bonus?'No':'Yes'},['locations'],[ref('PowerPyx operation index',GUIDE),ref('GTABase interactive map',MAP),ref('Faction profile',source)]),alias,true);
  }
 }
 for(const [id,title,type,description,spoiler,archive] of extras){
  const source=['brian-heder-crew','only-raw-records'].includes(id)?OFFICIAL:STORY;
  apply(base('faction-'+id,title,'Faction',type,'gangs',source,description,{'Tracker group':'Not a separate row in the nine-group tracker'},['gangs/story-factions','archive/organizations/'+archive],[ref('Reference',source),ref('Story faction guide',STORY)],spoiler));
 }
 apply(base('gang-operations-guide','Illegal operations & Pest Control','Guide','Gameplay guide','gangs',GUIDE,'Use the in-game Gangs tracker to follow completion across Leonida.',{'Named gangs':8,'Tracker groups':9,'Standard operations':operationCount,'Ultimate Edition bonus':bonusOperationCount,'Pest Control':'Complete an operation for each tracker group','Completion':'All 39 standard operations'},['guides','progress/100-percent'],[ref('PowerPyx location guide',GUIDE),ref('GTABase map',MAP)]));
 return {entries,counts,review};
}
