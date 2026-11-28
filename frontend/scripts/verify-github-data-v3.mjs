import assert from 'node:assert/strict';
import {mergeGitHubData,normalizeGitHubData} from '../src/data/githubDataV3.mjs';
const data=normalizeGitHubData({categories:{kinds:[{key:'hotel',group:'Places',name:'Hotels'}]},removed:[],locations:[{id:'P1',name:'Example Hotel',kind:'hotel',area:'Downtown',x:10,y:20,source_urls:['https://gtatown.com/locations/example-hotel']},{id:'P2',name:'Example Hotel',kind:'hotel',area:'Other',x:90,y:100}],places:[{id:'L1',name:'New Hotel',kind:'hotel',area:'Downtown',x:25,y:30,real_life:'Example real hotel'}],landmarks:{L1:['New Hotel, Downtown',[200,300],null,'Example real hotel'],L2:['?, Downtown',[1,2]]},cheats:{cheats:[{name:'Example Cheat',unlock:'Finish story',input:['Up'],status:'verified'}]},missions:{chapters:[{chapter:1,title:'Example',missions:[{name:'Secret',number:1,spoiler:true},{name:'Open Mission',number:2,chapter_order:2,spoiler:false}]}]},tracks:'station\ttitle\tartist\nExample Radio\tNew Song\tArtist\nExample Radio\tExisting Song\tDifferent Artist',stations:'key\tname\tkind\trecordings\nexample\tExample Radio\tmusic\t2'});
const fixture=[{id:'old',path:'/locations/old',kind:'Location',title:'Example Hotel',source:'https://gtatown.com/locations/example-hotel',attributes:{Area:'Downtown','Real-life reference':'Retained'}},{id:'cheat',path:'/cheat',kind:'Cheat',title:'Example Cheat',attributes:{Inputs:'Down'}},{id:'mission',path:'/mission',kind:'Mission',title:'Open Mission',attributes:{Order:4}},{id:'hidden',path:'/secret',kind:'Mission',title:'Secret',spoiler:true,attributes:{}},{id:'song',path:'/song',kind:'Song',title:'Existing Song',attributes:{'Recording artist':'Artist'}},{id:'station',path:'/station',kind:'Radio station',title:'Example Radio',attributes:{}}];
const before=JSON.stringify(fixture),r=mergeGitHubData(fixture,data);
assert.equal(JSON.stringify(fixture),before);
assert.equal(r.entries.length,fixture.length+2);
assert.equal(r.entries[0].attributes['Open map X'],10);
assert.equal(r.entries[0].attributes['Real-life reference'],'Retained');
assert.equal(r.entries[1].attributes.Inputs,'Down');
assert.equal(r.entries[1].attributes['Button sequence'],undefined);
assert.equal(r.entries[2].attributes.Order,4);
assert.equal(r.entries[2].attributes['Story order'],undefined);
assert.deepEqual(r.entries[3].attributes,{});
const hotel=r.entries.find(e=>e.title==='New Hotel');
assert.equal(hotel.attributes['GTADB landmark ID'],'L1');
assert.equal(hotel.attributes['Open map X'],25);
assert.equal(hotel.attributes['GTADB game X'],200);
assert.ok(r.entries.some(e=>e.title==='New Song'));
assert.equal(r.entries.filter(e=>e.title==='Existing Song').length,1);
assert.equal(new Set(r.entries.map(e=>e.id)).size,r.entries.length);
assert.equal(new Set(r.entries.map(e=>e.path)).size,r.entries.length);
const twice=mergeGitHubData(r.entries,data);assert.equal(twice.counts.added,0);
const dup={...data,locations:[{...data.locations[0],refs:[],id:'P3'},{...data.locations[0],refs:[],id:'P4'}],places:[],landmarks:[],tracks:[],stations:[],cheats:[],missions:[]};
assert.equal(mergeGitHubData(fixture,dup).counts.matched,0);
console.log('GitHub V3 identity and licence fixtures passed');

// Geographic calibration must reject a shifted grid and ambiguous marker identities.
const {buildGeographicCrosswalk}=await import('../src/data/githubGeography.mjs');
const sourceRows=Array.from({length:120},(_,i)=>({name:'Control '+i,map_x:(100+i)*64,map_y:200*64,url:'https://gtatown.com/locations/control-'+i}));
const geoEntries=sourceRows.map((r,i)=>({id:'c'+i,kind:'Location',title:r.name,source:r.url,attributes:{}}));
const markers=sourceRows.map((r,i)=>({id:'m'+i,title:r.name,kind:'Location',sourceKey:'locations',attributes:{'Open map X':100+i,'Open map Y':200,'Map category':'building'}}));
const sourceCreator={datasets:{locations:{rows:sourceRows},collectibles:{rows:[]}}};
const spatial=buildGeographicCrosswalk(geoEntries,{locations:markers},sourceCreator);
assert.equal(spatial.calibration.enabled,true);assert.equal(spatial.bySourceId.size,120);
const shifted=markers.map(r=>({...r,attributes:{...r.attributes,'Open map X':r.attributes['Open map X']+1}}));
assert.equal(buildGeographicCrosswalk(geoEntries,{locations:shifted},sourceCreator).calibration.enabled,false);
const duplicated=[...markers,{...markers[0],id:'duplicate'}];
assert.equal(buildGeographicCrosswalk(geoEntries,{locations:duplicated},sourceCreator).bySourceId.has('m0'),false);
const incorrect={...markers[0],title:'Different object'};
assert.equal(buildGeographicCrosswalk(geoEntries,{locations:[...markers.slice(1),incorrect]},sourceCreator).bySourceId.has('m0'),false);
console.log('Geographic calibration and mutual unique matching fixtures passed');

// A unique original marker ID plus the calibrated position resolves differing labels.
const sharedRows=[...sourceRows,{name:'Restaurant · Different name',slug:'restaurant-district-ofood001',map_x:400*64,map_y:500*64,url:'https://gtatown.com/locations/restaurant-district-ofood001'}];
const sharedEntries=[...geoEntries,{id:'restaurant',kind:'Location',title:'Restaurant · Different name',source:sharedRows.at(-1).url,attributes:{}}];
const sharedMarker={id:'food-001',title:'Original name',kind:'Location',sourceKey:'locations',attributes:{'Open map X':400,'Open map Y':500,'Map category':'food'}};
const sharedCreator={datasets:{locations:{rows:sharedRows},collectibles:{rows:[]}}};
const sharedResult=buildGeographicCrosswalk(sharedEntries,{locations:[...markers,sharedMarker]},sharedCreator);
assert.equal(sharedResult.bySourceId.get('food-001').method,'shared upstream ID + coordinates');
assert.equal(sharedResult.calibration.sharedIdMatches,1);
const wrongPoint={...sharedMarker,attributes:{...sharedMarker.attributes,'Open map X':401}};
assert.equal(buildGeographicCrosswalk(sharedEntries,{locations:[...markers,wrongPoint]},sharedCreator).bySourceId.has('food-001'),false);

// Card aliases retain collection, character and colour variant; coordinates alone do not suffice.
const cardRaw={name:'Nine1Nine Dancers card #12: Example (Gold)',type:'Collectible card',slug:'example-card',map_x:400*64,map_y:500*64,url:'https://gtatown.com/locations/example-card'};
const cardEntry={id:'card',kind:'Collectible',title:cardRaw.name,source:cardRaw.url,attributes:{}};
const cardMarker={id:'card-001',title:'Nine1Nine card: Example (Gold)',kind:'Collectible',sourceKey:'locations',attributes:{'Open map X':400,'Open map Y':500,'Map category':'card'}};
const cardCreator={datasets:{locations:{rows:sourceRows},collectibles:{rows:[cardRaw]}}};
const cardGeo=buildGeographicCrosswalk([...geoEntries,cardEntry],{locations:[...markers,cardMarker]},cardCreator);
assert.equal(cardGeo.bySourceId.get('card-001')?.method,'card collection + variant + coordinates');
const differentCard={...cardMarker,title:'Nine1Nine card: Example (Silver)'};
assert.equal(buildGeographicCrosswalk([...geoEntries,cardEntry],{locations:[...markers,differentCard]},cardCreator).bySourceId.has('card-001'),false);

// Typed activity aliases preserve the named target and require compatible activity type.
const stuntRaw={name:'Stunt jump 10/130: Example Harbor',type:'Stunt jump',slug:'example-stunt',map_x:400*64,map_y:500*64,url:'https://gtatown.com/locations/example-stunt'};
const stuntEntry={id:'stunt',kind:'Collectible',title:stuntRaw.name,source:stuntRaw.url,attributes:{}};
const stuntMarker={id:'stunt-001',title:'Example Harbor Stunt Jump',kind:'Location',sourceKey:'locations',attributes:{'Open map X':400,'Open map Y':500,'Map category':'stunt'}};
const stuntCreator={datasets:{locations:{rows:sourceRows},collectibles:{rows:[stuntRaw]}}};
assert.equal(buildGeographicCrosswalk([...geoEntries,stuntEntry],{locations:[...markers,stuntMarker]},stuntCreator).bySourceId.get('stunt-001')?.method,'activity type + named target + coordinates');
const wrongType={...stuntMarker,attributes:{...stuntMarker.attributes,'Map category':'bridge'}};
assert.equal(buildGeographicCrosswalk([...geoEntries,stuntEntry],{locations:[...markers,wrongType]},stuntCreator).bySourceId.has('stunt-001'),false);

// A landmark ID suffix is only used when source coordinates agree.
const lRaw={name:'Hospital · Example',slug:'example-hospital-l123',map_x:400*64,map_y:500*64,url:'https://gtatown.com/locations/example-hospital-l123'};
const lEntry={id:'landmark',kind:'Location',title:lRaw.name,source:lRaw.url,attributes:{}};
const lMarker={id:'L123',title:'Medical Center',kind:'Location',sourceKey:'places',attributes:{'Open map X':400,'Open map Y':500,'Map category':'building'}};
const lCreator={datasets:{locations:{rows:[...sourceRows,lRaw]},collectibles:{rows:[]}}};
const lGeo=buildGeographicCrosswalk([...geoEntries,lEntry],{locations:markers,places:[lMarker]},lCreator);
assert.equal(lGeo.bySourceId.get('L123')?.method,'shared upstream ID + coordinates');
const displaced={...lMarker,attributes:{...lMarker.attributes,'Open map X':401}};
const blocked=buildGeographicCrosswalk([...geoEntries,lEntry],{locations:markers,places:[displaced]},lCreator);
assert.equal(blocked.bySourceId.has('L123'),false);
assert.ok(blocked.blockedSourceIds.has('L123'));
