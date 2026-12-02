// Adaptive presentation only: never synthesize, change, or delete source values.
// GTA Town reference patterns: key facts, acquisition/requirements, practical
// steps, source-backed geography, collection context, and references.
const S=(title,keys,mode='facts')=>({title,keys:keys.split('|'),mode});
export const additionalSchemas={
 Song:[S('Recording','Recording artist|Artist|Track artist|Album|Release date|Year|Duration|Genre'),S('Radio Appearances','Source listing|Station|Stations|Radio tracklist stations|Broadcast format'),S('Music Credits','Composer|Performer|Label|Recording credits|Licence')],
 Equipment:[S('Equipment Profile','Type|Category|Class|Manufacturer|Brand|Source classification'),S('How to Get It','Acquisition|Availability|Unlock|Unlock requirement|Requirements|Location|Price|Cost'),S('Usage','Function|Controls|Features|Description|Instructions|Capacity')],
 'Completion requirement':[S('Completion Requirement','Type|Category|Requirement|Requirements|Objective|Target|Needed|Count|Weight|Percentage|Completion weight'),S('How to Complete It','Instructions|Steps|Guide|Location|Prerequisites|Unlock|Availability'),S('Rewards','Rewards|Reward|Trophy|Achievement')],
 'Collectible set':[S('Collection Progress','Set|Type|Category|Total|Count|Total count|Required|Required for 100%|Completion requirement|Collection size'),S('How to Collect','Requirements|Unlock|How to|How to collect|Instructions|Steps|Guide'),S('Locations','Location|Locations|Area|Region|County|District|Map|Map URL|Map link'),S('Rewards','Reward|Rewards|Payout|Trophy|Achievement')],
 'Game edition':[S('Edition Details','Edition|Type|Category|Platform|Platforms|Release date|Availability'),S('Pricing','Price|Cost|Standard edition|Ultimate edition|Currency|Market'),S('Included Content','Contents|Included content|Bonus|Bonuses|Bonus items|Pre-order bonuses|Features'),S('How to Claim','How to claim|Requirements|Unlock|Instructions|Store reference')],
 'Phone app':[S('App Profile','Type|Category|Source classification|Developer|Publisher|App name'),S('Features','Features|Functionality|Functions|Services|Source-listed details'),S('How to Use','Availability|Unlock|Requirements|Controls|Instructions|Steps')],
 'Phone plugin':[S('Plugin Profile','Type|Category|Source classification|App|Parent app'),S('Features','Features|Functionality|Functions|Source-listed details'),S('Installation & Unlock','Availability|Unlock|Requirements|Controls|Instructions')],
 Organization:[S('Organization Profile','Type|Category|Leader|Members|Affiliations|Aliases|Territory|Source classification'),S('Locations','Location|Locations|Headquarters|Area|Region|County|District'),S('Operations','Activities|Operations|Businesses|Rivals|Allies|Source-listed details'),S('Story Appearances','Missions|Mission Appearances|Story role|History')],
 'In-game video game':[S('Game Profile','Type|Category|Genre|Developer|Publisher|Platform|Source classification'),S('How to Play','Controls|Instructions|Gameplay|Requirements|Location|Availability'),S('Rewards','Reward|Rewards|High score')],
 'Race programme':[S('Race Profile','Type|Category|Class|Vehicle class|Track|Race type|Source classification'),S('Entry Requirements','Requirements|Unlock|Prerequisites|Entry fee|Availability'),S('Locations & Events','Location|Locations|Area|Region|Track location|Events|Races|Source-listed details'),S('Rewards','Reward|Rewards|Prize|Payout')],
 'Appearance catalogue':[S('Appearance Profile','Type|Category|Character|Source classification'),S('Options & Styles','Styles|Options|Variants|Source-listed details|Features'),S('Where to Get It','Location|Store|Stores|Price|Cost|Availability|Unlock|Requirements')],
 Item:[S('Item Profile','Type|Category|Source classification|Brand|Manufacturer'),S('How to Get It','Availability|Acquisition|Location|Price|Cost|Unlock|Requirements'),S('Usage','Effect|Function|Features|Instructions|Source-listed details')],
 Brand:[S('Brand Profile','Type|Category|Industry|Manufacturer|Company|Source classification|Real-life reference'),S('Products','Products|Product lines|Vehicles|Clothing|Source-listed details'),S('Stores & Availability','Store|Stores|Stockists|Location|Locations|Availability')],
 Clothing:[S('Clothing Profile','Type|Category|Brand|Character|Compatible character|Gender|Slot|Source classification'),S('Price & Availability','Price|Cost|Source-listed price|Store|Stores|Stockists|Availability|Unlock|Requirements'),S('Variants & Styles','Variants|Colors|Colours|Styles|Source-listed details|Pieces')],
 Outfit:[S('Outfit Profile','Type|Category|Character|Compatible character|Gender|Creator|Author|Source classification'),S('Outfit Pieces','Pieces|Clothing|Items|Components|Source-listed details'),S('Price & Availability','Price|Cost|Total price|Source-listed price|Store|Stores|Availability|Unlock|Requirements')],
 'Store chain':[S('Store Profile','Type|Category|Brand|Source classification|Source-listed clothing count|Stock count'),S('Locations','Location|Locations|Area|Region|County|District|Address|Source-listed location count|Map URL|Map link'),S('Stock & Services','Stock|Products|Clothing|Services|Source-listed details|Available services'),S('Pricing','Price|Cost|Price range|Source-listed price')],
};
const enhancements={
 Animal:[S('Species','Scientific name|Species type|Variants|Rare variants'),S('Habitat','Mapped hunting spots|County|District|Habitat regions|Map URL|Map link'),S('Interactions','Hunting|Can be hunted|Study method|Study requirements|Study reward|Challenges|Trophy|Achievement')],
 Organization:[S('Locations','Documented compound area|Documented operation|Territory|Map URL|Map link'),S('Operations','Activities|Operations|Rivals|Allies|Businesses'),S('Story Appearances','Mission appearances|Associated missions')],
 Brand:[S('Brand Profile','Real-life inspiration|Real-life counterpart|Brand origin'),S('Products','Source-listed product count|Product catalogue'),S('Stores & Availability','Retailers|Stockists')],
 'Store chain':[S('Locations','Mapped locations|Opening hours|Store locations'),S('Stock & Services','Brands|Brands sold|Stock count|Catalogue'),S('Pricing','Price range')],

 Vehicle:[S('Acquisition','Acquisition methods|Can be registered|Registration eligibility|How to obtain|Where to find|How to get it|Unlock requirement|Dealer|Dealership|Free spawns|Registration|Registration requirements|Source-listed acquisition'),S('Pricing','Purchase price|Base price|Trade price|Sell price|Registration fee'),S('Spawn Locations','Spawn locations|Free spawn locations|Map locations|Spawn area|County|District'),S('Customization','Workshop|Workshop location|Customization location|Mod shop|Upgrade cost')],
 Weapon:[S('Acquisition','Where to get it|Where to buy|How to obtain|Unlock requirement|Store|Stores|Shop|Shops|Weapon shop|Gun store|Purchase price|Source-listed price|Acquisition methods'),S('Performance','Damage rating|Accuracy rating|Range rating|Handling rating|Fire rate rating|Capacity|Rounds|Caliber|Calibre','performance'),S('Customization','Available attachments|Attachment slots|Attachment prices')],
 Mission:[S('Requirements','Unlock requirement|Start|How to start|Starts|Start conditions|Previous mission|Prerequisite'),S('Mission Profile','Mission giver|Contractor|Play as|Playable character|Chapter order|Order within chapter|Mission number|Contact'),S('Objectives','Optional objectives|Gold medal objectives|Medal objectives|Secondary objectives'),S('Walkthrough','Mission steps|Walkthrough steps|How to complete|Completion steps'),S('Rewards','Opens|Unlocks|Unlocks after completion|Next mission|Reward amount'),S('Locations','County|Map URL|Map link|Start area')],
 Location:[S('Geography','County|Neighbourhood|Neighborhood|Map category|Source classification'),S('Map Reference','Open map X|Open map Y|GTADB game X|GTADB game Y|Open GTA 6 Map ID|GTADB landmark ID|Map URL|Map link'),S('Points of Interest','Real-life counterpart|Real counterpart|Nearby|Nearby locations|Getting there|Transport'),S('Activities & Services','Available services|Source-listed details'),S('Accessibility','How to get it|Unlock requirement|Instructions|Steps')],
 Region:[S('Geography','County|City|District|Neighbourhood|Neighborhood|Real-life reference'),S('Points of Interest','Nearby locations|Locations|Landmark count'),S('Accessibility','Getting there|Transport')],
 Collectible:[S('Collection Profile','Collection size|Total|Total count|Map category|Source classification'),S('Locations','County|District|Neighbourhood|Neighborhood|Open map X|Open map Y|GTADB game X|GTADB game Y|Map URL|Map link|Open GTA 6 Map ID|GTADB landmark ID'),S('Requirements','How to collect|How to get it|Unlock requirement|Instructions|Steps'),S('Rewards','Trophy|Achievement|Completion requirement')],
 Cheat:[S('Platform Inputs','Button sequence|Inputs|PS5 code|Xbox code|Phone code'),S('Restrictions','Unlock requirement|Unlock|Requirement|Disables trophies|Disables saving|Guide verification|Story completion')],
 Trophy:[S('Requirements','How to unlock|Unlock requirement|Missable|Missable trophy|Story trophy'),S('Rewards','Trophy grade|Gamerscore|Achievement points')],
 Challenge:[S('Requirements','Unlock requirement|Target count|How to complete|Instructions|Steps'),S('Rewards','Tier reward|Unlocks')],
 'Radio station':[S('Station Profile','Broadcast format|Recording count (source index)|Radio catalogue key|Presenter|DJ|Voice actor'),S('Tracklist','Track list|Recording count|Track count|Playlist|Radio tracklist stations')],
 Character:[S('Character Profile','Full name|Aliases|Actor|Affiliation'),S('Relationships','Connections|Related characters'),S('Voice & Performance','Voice credits|Cast credit|Performer')],
 Guide:[S('Requirements','Prerequisites|Unlock|Availability|Requirements'),S('Walkthrough','Steps|Instructions|How to|Guide'),S('Related Information','Related|Tips|Controls|Mechanics')],
};
export function enhancedSchema(kind,base){
 const result=(base||additionalSchemas[kind]||[S('Profile','Type|Category|Class|Location|Area|Region'),S('Gameplay','Requirements|Availability|Controls|Rewards|Features')]).map(s=>({...s,keys:[...s.keys]}));
 for(const extra of enhancements[kind]||[]){
  const existing=result.find(s=>s.title===extra.title);
  if(existing)existing.keys=[...new Set([...existing.keys,...extra.keys])];else result.push(extra);
 }
 return result;
}
const profiles={
 Vehicle:['vehicle','Vehicle details','Overview|Acquisition|Pricing|Spawn Locations|Performance|Vehicle Specifications|Manufacturer|Customization|Special Features|Design|Variants|Real-Life Inspiration|History & Evolution|Mission Appearances|Advantages & Drawbacks|Trivia'],
 Weapon:['weapon','Weapon details','Overview|Acquisition|Performance|Weapon Profile|Customization|Gameplay|Variants|Game Data|Mission Appearances|Advantages & Drawbacks|Trivia'],
 Character:['character','Character details','Biography|Character Profile|Relationships|Affiliations|Story & Development|Mission Appearances|Early Life|Criminal History|Personality|Physical Appearance|Media Appearances|Voice & Performance|Trivia & Secrets|Fate'],
 Mission:['mission','Mission details','Overview|Mission Profile|Requirements|Locations|Objectives|Walkthrough|Rewards|Consequences'],
 Region:['place','Region details','Overview|Geography|Points of Interest|Activities|Accessibility'],
 Location:['place','Location details','Overview|Geography|Accessibility|Activities & Services|Points of Interest|Map Reference'],
 Collectible:['collectible','Collectible details','Overview|Collection Profile|Requirements|Locations|Rewards'],
 'Collectible set':['collectible','Collection details','Overview|Collection Progress|How to Collect|Locations|Rewards'],
 Trophy:['progress','Achievement details','Overview|Requirements|Achievement Profile|Rewards'],
 Challenge:['progress','Challenge details','Overview|Requirements|Challenge Profile|Rewards'],
 'Completion requirement':['progress','Completion details','Overview|Completion Requirement|How to Complete It|Rewards'],
 Cheat:['cheat','Cheat details','Overview|Effect|Restrictions|Platform Inputs'],
 'Radio station':['audio','Station details','Overview|Station Profile|Tracklist'],
 Song:['audio','Recording details','Overview|Recording|Radio Appearances|Music Credits'],
 Clothing:['style','Clothing details','Overview|Clothing Profile|Price & Availability|Variants & Styles'],
 Outfit:['style','Outfit details','Overview|Outfit Profile|Outfit Pieces|Price & Availability'],
 Brand:['commerce','Brand details','Overview|Brand Profile|Products|Stores & Availability'],
 'Store chain':['commerce','Store details','Overview|Store Profile|Stock & Services|Locations|Pricing'],
 Business:['commerce','Business details','Overview|Company Profile|Services|Locations'],
 Property:['commerce','Property details','Overview|Acquisition|Location|Property Profile|Pricing'],
 Animal:['place','Wildlife details','Overview|Habitat|Species|Behavior|Interactions'],
 Guide:['guide','Guide details','Overview|Requirements|Walkthrough|Gameplay|Related Information'],
 Story:['guide','Article details','Overview|Article Context'],
 Mechanic:['guide','Mechanic details','Overview|Functionality|Requirements|Controls'],
 Image:['media','Image details','Overview|Image Context|Gallery'],
 Artwork:['media','Artwork details','Overview|Artwork Context|Gallery'],
 Video:['media','Video details','Overview|Video Context'],
 'Vehicle spotlight':['media','Visual reference','Overview|Visual Reference|Gallery'],
 'Price reference':['commerce','Market details','Overview|Market|Edition Pricing|Store Reference'],
 Equipment:['equipment','Equipment details','Overview|Equipment Profile|How to Get It|Usage'],
 Item:['equipment','Item details','Overview|Item Profile|How to Get It|Usage'],
 'Game edition':['commerce','Edition details','Overview|Edition Details|Pricing|Included Content|How to Claim'],
 'Phone app':['guide','App details','Overview|App Profile|Features|How to Use'],
 'Phone plugin':['guide','Plugin details','Overview|Plugin Profile|Features|Installation & Unlock'],
 Organization:['character','Organization details','Overview|Organization Profile|Locations|Operations|Story Appearances'],
 'In-game video game':['guide','Game details','Overview|Game Profile|How to Play|Rewards'],
 'Race programme':['mission','Race details','Overview|Race Profile|Entry Requirements|Locations & Events|Rewards'],
 'Appearance catalogue':['style','Appearance details','Overview|Appearance Profile|Options & Styles|Where to Get It'],
};
export function adaptiveProfile(kind){const [id,label,order]=profiles[kind]||['reference','Key facts','Overview|Profile|Gameplay'];return {id,label,order:order.split('|')};}
export function orderAdaptiveSections(kind,sections){
 const order=adaptiveProfile(kind).order;
 const rank=s=>s.mode==='overview'?-1:s.mode==='gallery'?1000:order.includes(s.title)?order.indexOf(s.title):s.mode==='spoiler'?999:500;
 return [...sections].sort((a,b)=>rank(a)-rank(b));
}
export function fieldPresentation(name,value){
 if(Array.isArray(value))return /steps|walkthrough|instructions|objectives/i.test(name)?'ordered':'list';
 if(value&&typeof value==='object')return 'object';
 return 'text';
}
