import {sectionMedia} from './imageMatching.mjs';
// Master archive is an alternate index of canonical dossiers, not a second database.
// Taxonomy entries are editorial navigation; an empty category is not evidence of gameplay.
export const MASTER = [
  {
    "id": "vehicles",
    "title": "Vehicles",
    "subcategories": [
      "Cars",
      "Supercars",
      "Sports cars",
      "Muscle cars",
      "Coupes",
      "Sedans",
      "SUVs",
      "Off-road",
      "Pickups",
      "Vans",
      "Motorcycles",
      "Bicycles",
      "Trucks",
      "Industrial",
      "Utility",
      "Emergency",
      "Military",
      "Aircraft",
      "Watercraft",
      "Standout vehicles",
      "Vehicle variants",
      "Manufacturers",
      "Customization",
      "Vehicle parts",
      "Liveries",
      "Spawn points",
      "Barn finds"
    ]
  },
  {
    "id": "weapons",
    "title": "Weapons",
    "subcategories": [
      "Pistols",
      "Revolvers",
      "SMGs",
      "Assault rifles",
      "Shotguns",
      "Sniper rifles",
      "Machine guns",
      "Heavy weapons",
      "Melee",
      "Throwables",
      "Explosives",
      "Unique weapons",
      "Weapon variants",
      "Attachments",
      "Ammunition",
      "Weapon skins",
      "Manufacturers",
      "Weapon pickups"
    ]
  },
  {
    "id": "characters",
    "title": "Characters",
    "subcategories": [
      "Protagonists",
      "Antagonists",
      "Supporting characters",
      "Side contacts",
      "Random encounters",
      "NPCs",
      "Family",
      "Merchants",
      "Police",
      "Celebrities",
      "Musicians",
      "Radio hosts",
      "Television roles",
      "In-world game roles",
      "Mentioned characters",
      "Cast and voice actors"
    ]
  },
  {
    "id": "organizations",
    "title": "Organizations",
    "subcategories": [
      "Gangs",
      "Cartels",
      "Mafia",
      "Factions",
      "Police departments",
      "Military",
      "Emergency services",
      "Companies",
      "Public institutions",
      "Clubs",
      "Associations",
      "Sports teams",
      "Record labels"
    ]
  },
  {
    "id": "story",
    "title": "Story",
    "subcategories": [
      "Prologue",
      "Chapters",
      "Main missions",
      "Side missions",
      "Heists",
      "Preparations",
      "Contracts",
      "Random encounters",
      "Jobs",
      "Objectives",
      "Choices",
      "Consequences",
      "Rewards",
      "Endings",
      "Epilogues",
      "Timeline"
    ]
  },
  {
    "id": "world",
    "title": "World",
    "subcategories": [
      "States",
      "Regions",
      "Counties",
      "Cities",
      "Towns",
      "Districts",
      "Neighborhoods",
      "Islands",
      "Beaches",
      "Mountains",
      "Forests",
      "Wetlands",
      "Rivers",
      "Lakes",
      "Bays",
      "Oceans",
      "Caves",
      "Roads",
      "Streets",
      "Highways",
      "Bridges",
      "Tunnels",
      "Landmarks",
      "Hidden locations",
      "Underwater locations"
    ]
  },
  {
    "id": "architecture",
    "title": "Architecture",
    "subcategories": [
      "Buildings",
      "Skyscrapers",
      "Apartments",
      "Houses",
      "Mansions",
      "Hotels",
      "Motels",
      "Resorts",
      "Hospitals",
      "Prisons",
      "Police stations",
      "Military bases",
      "Airports",
      "Airfields",
      "Ports",
      "Marinas",
      "Rail stations",
      "Factories",
      "Refineries",
      "Warehouses",
      "Stadiums",
      "Schools",
      "Churches",
      "Lighthouses",
      "Parking",
      "Abandoned buildings",
      "Interiors",
      "Rooftops",
      "Underground facilities"
    ]
  },
  {
    "id": "real-estate",
    "title": "Real estate",
    "subcategories": [
      "Safehouses",
      "Houses",
      "Apartments",
      "Mansions",
      "Garages",
      "Purchasable properties",
      "Story properties",
      "Hideouts",
      "Storage",
      "Parking spaces"
    ]
  },
  {
    "id": "corporations",
    "title": "Corporations",
    "subcategories": [
      "Vehicle manufacturers",
      "Weapon manufacturers",
      "Fashion brands",
      "Footwear brands",
      "Technology",
      "Banks",
      "Telecommunications",
      "Airlines",
      "Fuel companies",
      "Restaurants",
      "Supermarkets",
      "Food brands",
      "Beverage brands",
      "Security",
      "Construction",
      "Real estate",
      "Transportation"
    ]
  },
  {
    "id": "stores-services",
    "title": "Stores & services",
    "subcategories": [
      "Gun stores",
      "Clothing stores",
      "Footwear stores",
      "Jewelry stores",
      "Electronics stores",
      "Convenience stores",
      "Supermarkets",
      "Liquor stores",
      "Gas stations",
      "Mod shops",
      "Paint shops",
      "Car washes",
      "Tattoo studios",
      "Beauty salons",
      "Pawn shops",
      "Banks",
      "ATMs",
      "Payday loans",
      "Markets",
      "Fences",
      "Souvenir shops"
    ]
  },
  {
    "id": "nightlife-food",
    "title": "Nightlife & food",
    "subcategories": [
      "Restaurants",
      "Fast food",
      "Cafes",
      "Bars",
      "Pool bars",
      "Rooftop bars",
      "Nightclubs",
      "Strip clubs",
      "Food trucks",
      "Street vendors",
      "Menus",
      "Meals",
      "Snacks",
      "Drinks"
    ]
  },
  {
    "id": "wildlife",
    "title": "Wildlife",
    "subcategories": [
      "Mammals",
      "Birds",
      "Fish",
      "Reptiles",
      "Amphibians",
      "Insects",
      "Crustaceans",
      "Marine wildlife",
      "Cats",
      "Dogs",
      "Breeds",
      "Variants",
      "Rare species",
      "Huntable species",
      "Catchable fish",
      "Aquatic",
      "Reptiles & amphibians",
      "Other wildlife"
    ]
  },
  {
    "id": "environment",
    "title": "Environment",
    "subcategories": [
      "Trees",
      "Plants",
      "Flowers",
      "Vegetation",
      "Ecosystems",
      "Habitats",
      "Weather",
      "Storms",
      "Day-night cycle"
    ]
  },
  {
    "id": "equipment",
    "title": "Equipment",
    "subcategories": [
      "Binoculars",
      "Flashlights",
      "Headphones",
      "Masks",
      "Backpacks",
      "Body armor",
      "Parachutes",
      "Tools",
      "Metal detectors",
      "Diving equipment",
      "Fishing equipment",
      "Hunting equipment",
      "Drones"
    ]
  },
  {
    "id": "collections",
    "title": "Collections",
    "subcategories": [
      "Trading cards",
      "Card sets",
      "WAiNK landmarks",
      "WAiNK curiosities",
      "WAiNK sculptures",
      "Peewees billboards",
      "No Flusher tags",
      "Ahol street art",
      "Geographies of Trash",
      "1010 murals",
      "Magazines",
      "Books",
      "Comics",
      "Book swaps",
      "Meditation spots",
      "Cocaine Flamingos",
      "Underwater discoveries",
      "Unique playlists",
      "Luxury watches",
      "Magazine styles",
      "Magazine tattoos",
      "Wyman's cars",
      "Kenton's treasures",
      "Shipwrecks",
      "Hidden treasures"
    ]
  },
  {
    "id": "activities",
    "title": "Activities",
    "subcategories": [
      "Fishing",
      "Hunting",
      "Golf",
      "Mini golf",
      "Basketball",
      "Pool",
      "Gyms",
      "Diving",
      "Meditation",
      "Arcade games",
      "Shooting ranges",
      "Leisure"
    ]
  },
  {
    "id": "racing",
    "title": "Racing",
    "subcategories": [
      "Car races",
      "Motorcycle races",
      "Boat races",
      "Off-road races",
      "Drone races",
      "Circuits",
      "Time trials",
      "Competitions",
      "Race groups",
      "Leaderboards",
      "Medals",
      "Rewards"
    ]
  },
  {
    "id": "stunts",
    "title": "Stunts",
    "subcategories": [
      "Stunt jumps",
      "Under the bridge",
      "Knife flights",
      "BASE jumps",
      "Air challenges",
      "Driving challenges"
    ]
  },
  {
    "id": "criminal-underworld",
    "title": "Criminal underworld",
    "subcategories": [
      "Gang operations",
      "Bank robberies",
      "Store robberies",
      "Vehicle theft",
      "Jewelry robberies",
      "Smuggling",
      "Hideouts",
      "Gang territories",
      "Contraband",
      "Criminal contacts",
      "Safes",
      "Illegal operations"
    ]
  },
  {
    "id": "economy",
    "title": "Economy",
    "subcategories": [
      "Cash",
      "Bank accounts",
      "Income",
      "Rewards",
      "Prices",
      "Fees",
      "Resale",
      "Expenses",
      "Fines",
      "Valuables",
      "Loot",
      "Transactions",
      "Paid services"
    ]
  },
  {
    "id": "fashion",
    "title": "Fashion",
    "subcategories": [
      "T-shirts",
      "Shirts",
      "Polos",
      "Sweaters",
      "Jackets",
      "Pants",
      "Shorts",
      "Dresses",
      "Skirts",
      "Underwear",
      "Suits",
      "Sportswear",
      "Swimwear",
      "Uniforms",
      "Sneakers",
      "Boots",
      "Shoes",
      "Sandals",
      "Hats",
      "Caps",
      "Glasses",
      "Gloves",
      "Necklaces",
      "Earrings",
      "Rings",
      "Bracelets",
      "Watches",
      "Bags",
      "Outfits",
      "Exclusive items"
    ]
  },
  {
    "id": "appearance",
    "title": "Appearance",
    "subcategories": [
      "Hairstyles",
      "Hair colors",
      "Beards",
      "Mustaches",
      "Makeup",
      "Tattoos",
      "Character styles",
      "Physical changes"
    ]
  },
  {
    "id": "music",
    "title": "Music",
    "subcategories": [
      "Radio stations",
      "Songs",
      "Artists",
      "Bands",
      "Albums",
      "Genres",
      "DJs",
      "Radio hosts",
      "Radio shows",
      "Playlists",
      "Original score",
      "Mission music"
    ]
  },
  {
    "id": "digital-world",
    "title": "Digital world",
    "subcategories": [
      "Phones",
      "Apps",
      "Social networks",
      "Websites",
      "Contacts",
      "Messages",
      "Notifications",
      "Posts",
      "Videos",
      "Photos",
      "Electronics",
      "Digital services"
    ]
  },
  {
    "id": "culture",
    "title": "Culture",
    "subcategories": [
      "TV shows",
      "Fictional films",
      "Advertisements",
      "Billboards",
      "Mascots",
      "Memes",
      "Personalities",
      "Books",
      "Magazines",
      "Comic characters",
      "In-world games",
      "Sports teams",
      "Cultural events",
      "Real-world references"
    ]
  },
  {
    "id": "secrets",
    "title": "Secrets & mysteries",
    "subcategories": [
      "Easter eggs",
      "GTA references",
      "Red Dead references",
      "Mysteries",
      "Urban legends",
      "Unusual events",
      "Strange objects",
      "Hidden locations",
      "Codes",
      "Safes",
      "Hidden rewards",
      "Rare encounters"
    ]
  },
  {
    "id": "transportation",
    "title": "Transportation",
    "subcategories": [
      "Taxis",
      "Buses",
      "Trains",
      "Ferries",
      "Public transport",
      "Stations",
      "Stops",
      "Terminals",
      "Routes",
      "Schedules",
      "Fast travel"
    ]
  },
  {
    "id": "items",
    "title": "Items",
    "subcategories": [
      "Consumables",
      "Food",
      "Drinks",
      "Mission items",
      "Valuables",
      "Documents",
      "Keys",
      "Interactive objects",
      "Goods",
      "Crates",
      "Containers",
      "Unique items"
    ]
  },
  {
    "id": "gameplay",
    "title": "Gameplay systems",
    "subcategories": [
      "Police",
      "Wanted levels",
      "Criminal profile",
      "Recognition",
      "Combat",
      "Driving",
      "Stealth",
      "NPC interactions",
      "Character switching",
      "Relationships",
      "Physical condition",
      "Skills",
      "Inventory",
      "Storage",
      "Photography",
      "Economy",
      "Animal interactions"
    ]
  },
  {
    "id": "progression",
    "title": "Progression",
    "subcategories": [
      "Challenges",
      "Medals",
      "Objectives",
      "Stats",
      "Trophies",
      "Achievements",
      "Unlockables",
      "Rewards",
      "Completion",
      "Missable content"
    ]
  },
  {
    "id": "cheats",
    "title": "Cheats",
    "subcategories": [
      "PlayStation",
      "Xbox",
      "PC",
      "Character",
      "Vehicles",
      "Weapons",
      "Combat",
      "Physics",
      "Weather"
    ]
  },
  {
    "id": "multiplayer",
    "title": "Multiplayer",
    "subcategories": [
      "Characters",
      "Organizations",
      "Businesses",
      "Properties",
      "Missions",
      "Heists",
      "Modes",
      "Vehicles",
      "Weapons",
      "Events",
      "Rewards",
      "Levels",
      "Competitions",
      "Updates",
      "Exclusive content"
    ]
  }
];
export const masterSlug = value => String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const key = (id,sub) => 'archive/'+id+(sub?'/'+masterSlug(sub):'');
export const masterSections = [
 {id:'archive',title:'Master archive',parent:null,description:'Every source-backed file in one index. Browse by subject, without duplicating a dossier.',image:'/images/vice_city_11.webp'},
 ...MASTER.flatMap(group=>[{id:key(group.id),title:group.title,parent:'archive',description:'Source-backed '+group.title.toLowerCase()+' records. Empty categories remain unverified.',image:'/images/leonida_keys_01.webp'},...group.subcategories.map(title=>({id:key(group.id,title),title,parent:key(group.id),description:'Documented '+title.toLowerCase()+' entries. Unverified content is not inferred.',image:'/images/leonida_keys_01.webp'}))])
].map(s=>({...s,...sectionMedia(s),path:'/'+s.id,kind:'Section',source:'https://www.rockstargames.com/VI'}));

const collectionRules = {
 'vehicles':['vehicles'],'weapons':['weapons'],'characters':['characters'],'gangs':['organizations','Gangs'],'missions':['story'],'regions':['world','Regions'],'locations':['world'],'properties':['real-estate'],'animals':['wildlife'],'activities':['activities'],'collectibles':['collections'],'radio':['music','Radio stations'],'television':['culture','TV shows'],'nightlife':['nightlife-food'],'brands':['corporations'],'guides/clothing':['fashion'],'guides/money':['economy'],'mechanics':['gameplay'],'challenges':['progression','Challenges'],'trophies':['progression','Trophies'],'progress/100-percent':['progression','Completion'],'guides/cheats':['cheats'],'online':['multiplayer'],
 'characters/protagonists':['characters','Protagonists'],'characters/supporting':['characters','Supporting characters'],'characters/side-contacts':['characters','Side contacts'],'characters/encounters':['characters','Random encounters'],'characters/media-radio':['characters'],'characters/media-tv':['characters','Television roles'],'characters/media-games':['characters','In-world game roles'],
 'missions/main':['story','Main missions'],'missions/side':['story','Side missions'],'missions/random-events':['story','Random encounters'],
 'vehicles/super':['vehicles','Supercars'],'vehicles/sports':['vehicles','Sports cars'],'vehicles/muscle':['vehicles','Muscle cars'],'vehicles/coupes':['vehicles','Coupes'],'vehicles/sedans':['vehicles','Sedans'],'vehicles/suvs':['vehicles','SUVs'],'vehicles/off-road':['vehicles','Off-road'],'vehicles/bicycles':['vehicles','Bicycles'],'vehicles/motorcycles':['vehicles','Motorcycles'],'vehicles/boats':['vehicles','Watercraft'],'vehicles/aircraft':['vehicles','Aircraft'],'vehicles/military':['vehicles','Military'],'vehicles/service':['vehicles'],'vehicles/standout':['vehicles','Standout vehicles'],'vehicles/customisation':['vehicles','Customization'],
 'weapons/assault-rifles':['weapons','Assault rifles'],'weapons/shotguns':['weapons','Shotguns'],'weapons/smgs':['weapons','SMGs'],'weapons/snipers':['weapons','Sniper rifles'],'weapons/heavy':['weapons','Heavy weapons'],'weapons/melee':['weapons','Melee'],'weapons/throwables':['weapons','Throwables'],
 'mechanics/wanted':['gameplay','Wanted levels'],'mechanics/combat':['gameplay','Combat'],'mechanics/driving':['gameplay','Driving'],
 'guides/cheats/playstation':['cheats','PlayStation'],'guides/cheats/xbox':['cheats','Xbox'],'guides/cheats/pc':['cheats','PC']
};
const kindRules = {'Vehicle':'vehicles','Weapon':'weapons','Character':'characters','Mission':'story','Region':'world','Location':'world','Collectible':'collections','Animal':'wildlife','Challenge':'progression','Trophy':'progression','Cheat':'cheats','Radio station':'music','Song':'music','Equipment':'equipment','Property':'real-estate','Brand':'corporations'};
const aliases={
 hotel:['architecture','Hotels'],motel:['architecture','Motels'],building:['architecture','Buildings'],safehouse:['real-estate','Safehouses'],garage:['real-estate','Garages'],shop:['stores-services'],fence:['stores-services','Fences'],food:['nightlife-food'],transport:['transportation'],leisure:['activities','Leisure'],nature:['environment'],civic:['architecture'],
 'gun-shop':['stores-services','Gun stores'],'gun-store':['stores-services','Gun stores'],'clothing-shop':['stores-services','Clothing stores'],'clothing-store':['stores-services','Clothing stores'],'gas-station':['stores-services','Gas stations'],'tattoo-shop':['stores-services','Tattoo studios'],'barber':['stores-services','Beauty salons'],'atm':['stores-services','ATMs'],'bank':['stores-services','Banks'],'restaurant':['nightlife-food','Restaurants'],'bar':['nightlife-food','Bars'],'nightclub':['nightlife-food','Nightclubs'],'strip-club':['nightlife-food','Strip clubs'],'airport':['architecture','Airports'],'police-station':['architecture','Police stations'],'hospital':['architecture','Hospitals'],'train-station':['transportation','Stations'],
 'collectible-cards':['collections','Trading cards'],'trading-card':['collections','Trading cards'],'collectible-card':['collections','Trading cards'],'cards':['collections','Trading cards'],'waink':['collections'],'waink-locations':['collections','WAiNK landmarks'],'stunt-jump':['stunts','Stunt jumps'],'stunt-jumps':['stunts','Stunt jumps'],'under-the-bridge':['stunts','Under the bridge'],'knife-flight':['stunts','Knife flights'],'race':['racing'],'races':['racing'],'robbery':['criminal-underworld'],'robberies':['criminal-underworld'],'easter-egg':['secrets','Easter eggs'],'easter-eggs':['secrets','Easter eggs'],'safe':['criminal-underworld','Safes'],'weapon-pickup':['weapons','Weapon pickups'],'vehicle-spawn':['vehicles','Spawn points'],'free-car':['vehicles','Spawn points'],'free-cars':['vehicles','Spawn points'],'outfit':['fashion','Outfits'],'tattoo':['appearance','Tattoos'],'hairstyle':['appearance','Hairstyles'],'tool':['equipment','Tools']
};
const groups = new Map(MASTER.map(g=>[g.id,new Set(g.subcategories.map(masterSlug))]));
const matchesByGroup = new Map(MASTER.map(g=>[g.id,new Map(g.subcategories.map(s=>[masterSlug(s),s]))]));
const valid=new Set(masterSections.map(s=>s.id));
export function archiveMembership(entry){
 const set=new Set();
 const add=(group,sub)=>{
  if(!groups.has(group))return;
  set.add(key(group));
  if(sub&&groups.get(group).has(masterSlug(sub)))set.add(key(group,sub));
 };
 // Only explicit source classifications, never keywords in titles/descriptions.
 const primary=kindRules[entry.kind];if(primary)add(primary);
 for(const collection of entry.collections||[]){
  if(collectionRules[collection])add(...collectionRules[collection]);
  const top=collection.split('/')[0];
  if(collectionRules[top])add(...collectionRules[top]);
 }
 const values=[entry.category,entry.attributes?.Type,entry.attributes?.['Place type'],entry.attributes?.Category,entry.attributes?.Set,entry.attributes?.['Set name'],entry.attributes?.Collection,entry.attributes?.Class];
 for(const value of values){
  const n=masterSlug(value);if(!n||n==='not-verified-in-this-atlas')continue;
  // Match exact classification in already-established subject areas.
  for(const group of MASTER){
   if(set.has(key(group.id))&&matchesByGroup.get(group.id).has(n))add(group.id,matchesByGroup.get(group.id).get(n));
  }
  // These explicit source labels are meaningful only in their relevant record types.
  if(['Location','Collectible','Mission','Challenge','Equipment'].includes(entry.kind)&&aliases[n])add(...aliases[n]);
 }
 if(entry.kind==='Song')add('music','Songs');
 if(entry.kind==='Animal'&&entry.category==='Catchable fish')add('wildlife','Fish');
 if(entry.kind==='Vehicle'&&set.has(key('vehicles','Standout vehicles')))add('vehicles','Vehicle variants');
 if(set.size)set.add('archive');
 return [...set].filter(x=>valid.has(x));
}
const identity=v=>String(v??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('en-US');
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
export function buildMusicRecords(snapshot,sources,existing){
 const s=sources.radio;
 if(s?.mode!=='import'||!s.trackPath||!s.sha)return [];
 const source='https://github.com/'+s.repo+'/blob/'+s.sha+'/'+s.trackPath;
 const license='https://github.com/'+s.repo+'/blob/'+s.sha+'/LICENSE';
 const grouped=new Map();
 for(const row of snapshot.tracks||[]){
  if(typeof row.title!=='string'||typeof row.artist!=='string'||!row.title.trim()||!row.artist.trim())continue;
  const k=JSON.stringify([identity(row.title),identity(row.artist)]);
  if(!grouped.has(k))grouped.set(k,{title:row.title.trim(),artist:row.artist.trim(),stations:new Set()});
  if(typeof row.station==='string'&&row.station.trim())grouped.get(k).stations.add(row.station.trim());
 }
 const seen=new Set(existing.filter(e=>e.kind==='Song').map(e=>JSON.stringify([identity(e.title),identity(e.attributes?.['Recording artist']||e.attributes?.Artist)])));
 const ids=new Set(existing.map(e=>e.id)),out=[];
 for(const [k,row] of grouped){
  if(seen.has(k))continue;
  const id='master-song-'+masterSlug(row.title+'-'+row.artist).slice(0,100)+'-'+hash(k);
  if(ids.has(id))throw Error('Music identity collision: '+id);
  ids.add(id);seen.add(k);
  const a={'Recording artist':row.artist,'Source listing':[...row.stations].sort().join(' · ')};
  out.push({id,title:row.title,kind:'Song',category:'Songs',path:'/archive/music/songs/'+id,collections:['archive/music/songs'],status:'Community reference',creatorDataset:'master-music',source,dataCredit:s.credit+' · '+s.license,relatedSources:[{label:'GTA VI radio metadata · pinned source',url:source},{label:'Source license',url:license}],description:'Recording documented in the credited GTA VI community music index. Listing labels are source metadata, not confirmation of a broadcast schedule.',attributes:a,image:'/images/creator-data-placeholder.svg',imageFallback:'/images/creator-data-placeholder.svg',placeholderImage:true});
 }
 return out;
}
export function buildVerifiedRecords(rows,existing){
 const seen=new Set(existing.filter(e=>['Animal','Equipment'].includes(e.kind)).map(e=>e.kind+'|'+identity(e.title)));
 // A map pin is not a species; only exact matching records of the same kind suppress creation.
 const ids=new Set(existing.map(e=>e.id)),out=[];
 for(const row of rows||[]){
  if(!['Animal','Equipment'].includes(row.kind)||!row.title||!['https://gtatown.com/wildlife','https://gtatown.com/guides/gear'].includes(row.source))throw Error('Invalid reviewed master record');
  const k=row.kind+'|'+identity(row.title);if(seen.has(k))continue;
  const id='master-'+masterSlug(row.kind)+'-'+masterSlug(row.title);
  if(ids.has(id))throw Error('Master identity collision: '+id);
  ids.add(id);seen.add(k);
  const section=row.kind==='Animal'?'animals':'archive/equipment';
  out.push({id,title:row.title,kind:row.kind,category:row.category,path:'/'+section+'/'+id,collections:[section],status:'Community reference',creatorDataset:'master-reviewed',source:row.source,relatedSources:[{label:'GTA Town · GTA VI community reference',url:row.source}],description:row.kind==='Animal'?'Wildlife entry listed in the GTA VI community compendium.':'Equipment entry listed in the GTA VI in-game equipment reference.',attributes:{'Source classification':row.category},image:'/images/creator-data-placeholder.svg',imageFallback:'/images/creator-data-placeholder.svg',placeholderImage:true,verifiedOn:'2026-11-28'});
 }
 return out;
}
export function buildMaster(entries,snapshot,sources,verified=[]){
 const music=buildMusicRecords(snapshot,sources,entries);
 const reviewed=buildVerifiedRecords(verified,[...entries,...music]);
 return [...entries,...music,...reviewed].map(entry=>({...entry,collections:[...new Set([...(entry.collections||[]),...archiveMembership(entry)])]}));
}
