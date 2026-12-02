// Route-specific catalogue policy. Presentation does not change canonical data.
const listRoots=new Set(['missions','collectibles','trophies','challenges','mechanics','guides']);
const archiveList=new Set(['story','collections','racing','stunts','economy','gameplay','progression','cheats','digital-world','secrets','criminal-underworld']);
const archiveGrid=new Set(['vehicles','weapons','characters','organizations','real-estate','corporations','stores-services','wildlife','fashion','appearance','equipment','environment','items']);
const listExact=new Set(['story/timeline','progress/100-percent','vehicles/rankings','vehicles/customisation','weapons/customisation','news/updates','game/prices','game/trivia','game/development','game/reception','game/editions']);
const hybridRoots=new Set(['vehicles','weapons','locations','activities','radio','television','explore','universe','online','game','news','nightlife']);
const special=new Set(['experience','map','progress','progress/checklist','saved','compare','weapons/compare','guides/fits','guides/faq','radio']);
export function cataloguePresentation(section){
 const id=typeof section==='string'?section:section?.id||'';
 const parts=id.split('/');const [root,sub,leaf]=parts;
 let mode='grid';
 if(root==='archive'){
  if(archiveList.has(sub))mode='list';
  else if(sub==='music')mode=['radio-stations','albums','artists','bands','djs','radio-hosts'].includes(leaf)?'hybrid':'list';
  else if(sub==='vehicles'&&['customization','vehicle-parts','spawn-points','barn-finds'].includes(leaf))mode='list';
  else if(sub==='weapons'&&['attachments','ammunition','weapon-pickups'].includes(leaf))mode='list';
  else if(sub==='world')mode=leaf==='regions'?'grid':'hybrid';
  else if(sub==='nightlife-food')mode=['menus','meals','snacks','drinks'].includes(leaf)?'list':'grid';
  else if(sub==='transportation')mode=['routes','schedules','fast-travel'].includes(leaf)?'list':'hybrid';
  else if(sub==='multiplayer')mode=['missions','heists','modes','rewards','levels','competitions','updates','exclusive-content'].includes(leaf)?'list':'hybrid';
  else if(sub==='culture')mode=['books','magazines','real-world-references'].includes(leaf)?'list':'hybrid';
  else if(sub==='environment'&&['weather','storms','day-night-cycle'].includes(leaf))mode='list';
  else if(archiveGrid.has(sub))mode='grid';
  else mode='hybrid';
 }else if(id==='guides/clothing'||id.startsWith('guides/clothing/'))mode='grid';
 else if(listExact.has(id)||listRoots.has(root))mode='list';
 else if(hybridRoots.has(root))mode='hybrid';
 // Dedicated components remain authoritative.
 return {mode,custom:special.has(id)||id.startsWith('guides/cheats')||id==='archive/cheats'||id.startsWith('archive/cheats/')};
}
const fields={
 Collectible:['Set','Collection','Number','Pin number','County','Area','Location','Requirements','Reward'],
 'Collectible set':['Total','Count','Required for 100%','Requirements','Reward','Locations'],
 Trophy:['Grade','Trophy grade','Requirement','Requirements','Unlock','How to unlock','Missable','Gamerscore'],
 Challenge:['Tier','Target','Requirement','Requirements','Objective','Reward','Unlock requirement'],
 Mission:['Chapter','Story order','Mission order','Protagonist','Play as','Unlock requirement','Start location','Reward'],
 'Completion requirement':['Requirement','Requirements','Target','Count','Weight','Completion weight','Percentage'],
 Song:['Recording artist','Artist','Source listing','Station','Radio tracklist stations'],
 'Price reference':['Market','Country','Platform','Currency','Standard edition','Ultimate edition','Price'],
 Vehicle:['Manufacturer','Class','Speed rating','Acceleration','Handling','Price'],
 Weapon:['Type','Manufacturer','Price','Unlock','Attachments'],
 Location:['Area','County','Region','District','Place type','Available services'],
 'Radio station':['Genre','Host','Hosts','Broadcast format','Recording count (source index)'],
 'Race programme':['Type','Class','Requirements','Entry fee','Reward'],
 Cheat:['Unlock requirement','Requirement','Button sequence','PS5 input','Xbox input'],
 'Phone app':['Functionality','Features','Source-listed details'],
 'Phone plugin':['App','Features','Source-listed details'],
 Guide:['Requirements','Controls','Platform','Instructions'],
 Mechanic:['Functionality','Controls','Requirements'],
 'Store chain':['Source-listed location count','Source-listed clothing count','Location'],
};
const unknown=v=>v==null||String(v).trim()===''||/^(not verified|unknown|unverified|not (known|confirmed|available|documented)|pending|n\/a\b|tbd\b)/i.test(String(v).trim());
export function catalogueFacts(item,spoilers=false){
 if(item.spoiler&&!spoilers)return [];
 const attrs=item.attributes||{};const keys=fields[item.kind]||['Type','Category','Area','Location','Price','Requirements','Reward','Source-listed details'];
 const seen=new Set([String(item.title).toLowerCase()]);
 const out=[];
 for(const name of keys){
  const value=attrs[name];if(unknown(value)||typeof value==='object')continue;
  const text=String(value).trim();if(seen.has(text.toLowerCase()))continue;
  seen.add(text.toLowerCase());out.push({name,value:text});if(out.length===4)break;
 }
 return out;
}
