import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PAGE_SIZE,initialFilters,collectionDefaults,visibleItems,layoutFor,groupFor,filterItems,makeGroups,takeGroups} from '../src/components/portal/catalogueModel.mjs';
import {cataloguePresentation,catalogueFacts} from '../src/components/portal/cataloguePresentation.mjs';
import {inlinePath,inlineSection,inlineTarget,prioritizeInline,coalesceInlineItems} from '../src/data/inlineCatalogue.mjs';
let checks=0;const check=(condition,message)=>{checks++;assert.ok(condition,message);};
const vehicle=(id,title,category,group,extra={})=>({id,title,category,kind:'Vehicle',collections:['vehicles/'+group],attributes:{Manufacturer:'Progen'},...extra});
const rows=[vehicle('a','Emerus','Supercars','super',{vehicleStats:{speed:9}}),vehicle('b','Black Widow Emerus','Street Racer','standout',{placeholderImage:true,vehicleStats:{speed:8}}),vehicle('c','Secret car','Supercars','super',{spoiler:true}),vehicle('d','Tempesta','Supercars','super',{vehicleStats:{speed:7}})];
check(visibleItems(rows,false).length===3,'Spoiler filtering');
check(visibleItems(rows,true).length===4,'Spoiler opt-in');
check(groupFor(rows[1],'vehicles')==='Standout collection','Standout variant group');
check(filterItems(rows,{...initialFilters,query:'widow progen'},'vehicles').map(x=>x.id).join()==='b','Multi-term search');
check(filterItems(rows,{...initialFilters,coverage:'placeholder'},'vehicles').length===1,'Image coverage filter');
check(filterItems(rows,{...initialFilters,maker:'Other'},'vehicles').length===0,'Maker filter');
check(filterItems(rows,{...initialFilters,sort:'speed'},'vehicles')[0].id==='a','Ratings order');
check(filterItems(rows,{...initialFilters,group:'Standout collection'},'vehicles').length===1,'Category filter');
const people=[{id:'p',title:'Jason',kind:'Character',category:'Protagonist'},{id:'s',title:'Supporting',kind:'Character',collections:['characters/supporting']},{id:'r',title:'Radio',kind:'Character',collections:['characters/media-radio']}];
check(makeGroups(people.reverse(),'characters')[0].label==='Protagonists','Featured protagonists first');
check(groupFor({kind:'Character',collections:['characters/supporting','characters/side-contacts']},'characters')==='Side contacts','Specific classification wins');
for(const [id,layout] of Object.entries({garage:'vehicles','vehicles/super':'vehicles',weapons:'weapons',characters:'characters',regions:'world',missions:'missions',radio:'radio',screenshots:'media',guides:'editorial',progress:'general'}))check(layoutFor({id})===layout,'Layout '+id);
for(const [id,layout] of Object.entries({'archive/vehicles/supercars':'vehicles','archive/weapons/pistols':'weapons','archive/characters/protagonists':'characters','archive/world/cities':'world','archive/architecture/buildings':'world','archive/story/main-missions':'missions','archive/media/screenshots':'media'}))check(layoutFor({id})===layout,'Archive layout '+id);
for(const id of ['regions','radio','archive/appearance','news','news/features','archive/gameplay','archive/world/regions','archive/collections/1010-murals']){const defaults=collectionDefaults({id});check(defaults.filters.grouped===false&&defaults.filters.view===cataloguePresentation(id).mode&&defaults.limit===Infinity,'Complete ungrouped grid '+id);check(makeGroups(rows,'general',defaults.filters.grouped).length===1,'One grid '+id);check(takeGroups(makeGroups(rows,'general',false),defaults.limit)[0].items.length===rows.length,'All entries '+id);}
check(collectionDefaults({id:'vehicles'}).filters.grouped&&collectionDefaults({id:'vehicles'}).limit===PAGE_SIZE,'Other collections unchanged');
for(const [id,mode] of Object.entries({collectibles:'list',trophies:'list',missions:'list',challenges:'list','progress/100-percent':'list','archive/collections/trading-cards':'list','archive/progression/trophies':'list','archive/weapons/attachments':'list','archive/music/songs':'list','archive/world/regions':'grid',regions:'grid',vehicles:'hybrid',weapons:'hybrid',characters:'grid','guides/clothing':'grid','archive/fashion/outfits':'grid',locations:'hybrid',activities:'hybrid','archive/music/radio-stations':'hybrid'})){check(cataloguePresentation(id).mode===mode,'Adaptive mode '+id);check(collectionDefaults(id).filters.view===mode,'Default mode '+id);}
check(cataloguePresentation('radio').custom&&cataloguePresentation('guides/cheats').custom,'Preserve specialised views');
check(catalogueFacts({kind:'Trophy',title:'Example',attributes:{Grade:'Gold',Requirements:'Do task',Unlock:'Not verified'}}).length===2,'List facts omit unknown values');
check(catalogueFacts({kind:'Mission',spoiler:true,attributes:{Chapter:'Hidden'}},false).length===0,'No spoiler facts');
const many=Array.from({length:559},(_,i)=>vehicle(String(i),'Model '+i,'Supercars',i%2?'super':'standout'));
const groups=makeGroups(many,'vehicles');
for(let n=0;n<600;n+=PAGE_SIZE){
 const shown=takeGroups(groups,n).flatMap(x=>x.items);
 check(shown.length===Math.min(n,many.length),'Progressive limit '+n);
 check(new Set(shown.map(x=>x.id)).size===shown.length,'Duplicate entries '+n);
}
check(takeGroups(groups,1000).flatMap(x=>x.items).length===559,'Full catalogue reachable');
check(makeGroups(rows,'vehicles',false).length===1,'Ungrouped sort');
const read=p=>readFile(new URL(p,import.meta.url),'utf8');
const [grid,layout,section,css,app,scopes]=await Promise.all(['../src/components/portal/CatalogGrid.js','../src/components/portal/PortalLayout.js','../src/components/portal/SectionPage.js','../src/Catalogue.css','../src/App.js','../src/components/portal/CanonicalScopes.js'].map(read));
check(scopes.includes('catalogue-destinations')&&!layout.includes('className="portal-subsections"'),'Remove category tile grid');
check(grid.includes('catalogue-filter-panel')&&grid.includes('catalogue-more')&&!grid.includes('portal-pagination'),'Compact filters and progressive loading');
check(section.includes('section={section}')&&section.includes('<MapPage/>')&&section.includes('<ComparePage')&&section.includes('<ProgressPage'),'Preserve specialised routes');
check(css.includes('prefers-reduced-motion:reduce')&&css.includes('max-width:600px')&&css.includes('position:sticky'),'Responsive and reduced motion');
check(app.includes("import './Catalogue.css'"),'Styles integrated');
const canonical={Cheat:'guides/cheats',Trophy:'trophies',Achievement:'trophies',Challenge:'challenges',Collectible:'collectibles',Song:'archive/music/songs',Clothing:'guides/clothing',Outfit:'archive/fashion/outfits',Tattoo:'archive/appearance/tattoos','Completion requirement':'progress/100-percent'};
for(const [kind,target] of Object.entries(canonical)){const e={id:'legacy-'+kind,kind,path:'/old/'+kind};check(inlineSection(e)===target,'Canonical inline target: '+kind);check(inlineTarget(inlinePath(e).split('#').map((x,i)=>i?'#'+x:x)[1])===e.id,'Stable inline ID: '+kind);}
for(const kind of ['Vehicle','Weapon','Character','Mission','Region','Radio station','Animal','Property','Brand','Equipment'])check(inlineSection({kind,collections:['archive']})===null,'Preserve full dossier: '+kind);
const pinned=prioritizeInline([{label:'A',items:[{id:'a'}]},{label:'B',items:[{id:'b'},{id:'deep'}]}],'deep');check(pinned[0].items[0].id==='deep','Deep link precedes pagination');
check(app.includes('inlinePath(item)')&&grid.includes('<InlineRecord'),'Legacy redirect and expanded catalogue integration');
const first={kind:'Collectible',title:'Card',source:'https://example.com/card',attributes:{Latitude:1,Longitude:2},id:'first',path:'/old/first',collections:['collectibles']};
const duplicate={...first,id:'duplicate',path:'/old/duplicate'};
const distinct={...first,id:'distinct',attributes:{Latitude:3,Longitude:4}};
check(coalesceInlineItems([first,duplicate,distinct]).length===2,'Exact duplicate suppressed without merging different pins');
check(coalesceInlineItems([first,duplicate],'duplicate')[0].id==='duplicate','Legacy duplicate anchor remains reachable');
check(coalesceInlineItems([first,duplicate],null,['duplicate'])[0].id==='duplicate','Saved duplicate ID remains reachable');
console.log('Cinematic catalogue checks passed:',checks);
