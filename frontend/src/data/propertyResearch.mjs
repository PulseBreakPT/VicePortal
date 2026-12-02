// Reviewed from the individual GTA Base property records, not scraped prose.
// Existing map records are reconciled by reviewed IDs, never by fuzzy titles.
const BASE='https://www.gtabase.com';
export const PROPERTY_INDEX=BASE+'/gta-6/properties/';
export const PROPERTY_INDEX_PT=BASE+'/pt/gta-6/propriedades/';
const GARAGE_GUIDE=BASE+'/gta-6/articles/how-to-unlock-garages-in-gta-6';
const REPAIR_GUIDE=BASE+'/gta-6/articles/how-to-repair-jasons-house-in-gta-6';
const GARAGE_MAP=BASE+'/gta-6/map/?feature=garages';
const SAFEHOUSE_MAP=BASE+'/gta-6/map/?feature=safehouses';
const VC='Vice-Dale County', KC='Kelly County', MC='Mariana County';
const purchasable=[
 ['mitchell-auto-center','Mitchell Auto Center','mitchel-auto-center-vtj0pd','Historic Route 628, Kelly County',KC,5000],
 ['persistence-road-garage','Persistence Road Garage','persistence-road-garage-1a1vs2e','Belville, Leonard County','Leonard County',9500],
 ['7th-avenue-garage','7th Avenue Garage','7th-avenue-garage-17hlr3q','Salton, Vice City',VC,15000],
 ['store-n-bolt','Store n’ Bolt','store-n-bolt-p807jf','Ambrosia, Kelly County',KC,16800],
 ['wyatt-motors','Wyatt Motors','wyatt-motors-1d53z3l','Allied Crystal, Ambrosia',KC,27000],
 ['vela-rota-driver-garage','Vela Rota Driver Garage','vela-rota-drive-garage-qe4ulk','Capri, Mariana County',MC,30000],
 ['bonita-court-garage','Bonita Court Garage','bonita-court-garage-1ncwlcm','Vice Beach',VC,42500],
 ['atlantic-court-garage','Atlantic Court Garage','atlantic-court-garage-3vyuz6','Ocean Beach, Vice Beach',VC,50000],
].map(([slug,title,pin,location,region,price])=>({
 slug,title,pin:'garage-'+pin,location,region,price,capacity:1,type:'Garage',group:'Purchasable garages',
 unlock:'Buy it from Vice City Real Estate once the phone app opens in Chapter 2.',
 story:{'Story mission':'Daily Driver'},
 ...(slug==='store-n-bolt'?{discrepancy:'The dedicated property page and the garage map both list this amount; a discounted amount is not confirmed.'}:{}),
}));

const storyGarages=[
 ['port-gellhorn-station-garage','Port Gellhorn Station Garage','port-gellhorn-station-garage-cgl2c6','Port Gellhorn, Kelly County',KC,1,2,'Daily Driver'],
 ['thompson-court-garage','Thompson Court Garage','thompson-court-garage-197gbg8','Ocean Beach, Vice Beach',VC,2,4,'Company Cars'],
 ['ne-15th-street-garage','NE 15th Street Garage','ne-15th-street-garage-14lgncb','Stockyard, Vice City',VC,2,5,'Operation Savage Glory'],
 ['pegassi-residences-garage','Pegassi Residences Garage','pegassi-residences-garage-138mja3','Tequesta Retreat, Vice City',VC,3,5,'Operation Savage Glory'],
].map(([slug,title,pin,location,region,capacity,chapter,mission])=>({
 slug,title,pin:'garage-'+pin,location,region,capacity,price:0,type:'Garage',group:'Story garages',
 unlock:'Automatically added through story progression.',
 story:{'Story mission':mission,Chapter:chapter},
 ...(slug==='pegassi-residences-garage'?{discrepancy:'The garage map groups this marker under Gloriana Key; the property dossier specifies Tequesta Retreat.'}:{}),
}));

const rewardGarages=[
 {slug:'southside-storage',title:'Southside Storage',pin:'garage-southside-storage-16j2h5o',location:'Salton, Vice City',unlock:'Collectible completion reward.',story:{'Unlock details':'Complete all five 1010 murals.','Reward vehicle':"Custom ’95 Grotti Cheetah (1010 edition)"},discrepancy:'The garage map groups this marker under Gloriana Key; the individual property dossier specifies Salton.'},
 {slug:'domestic-timbers',title:'Domestic Timbers',pin:'garage-domestic-timbers-bjwkaq',location:'Balsero, Vice City',unlock:'Side-quest completion reward.',story:{'Unlock details':"Finish Randy’s Wish List.",'Reward vehicle':'Tempesta'}},
 {slug:'del-rio-boulevard-garage',title:'Del Rio Boulevard Garage',pin:'garage-del-rio-boulevard-garage-vanessas-qnq000',location:'La Perle, Vice City',unlock:'Optional Chapter 3 unlock linked to the Bayside apartment.',story:{'Unlock details':'Use the clues in the apartment to open Vanessa’s laptop and read her messages. The garage is beside Auntie’s Place.','Laptop answer':'Muffins, Queen, 15','Garage code':'92665','Reward vehicle':'Pink Pfister Growler'}},
].map(r=>({...r,region:VC,capacity:1,price:0,type:'Garage',group:'Reward garages'}));

const bonusGarages=[
 {slug:'caledonia-boulevard-garage',sourcePath:'/gta-6/properties/gta-plus-crosstown-garage',title:'Caledonia Boulevard Garage',pin:'garage-caledonia-boulevard-garage-gta-1d8r7rp',location:'Crosstown, Vice City',region:VC,unlock:'Reach Chapter 3 while GTA+ is active.',edition:'GTA+',vehicle:"Annis Venturas BLVD Elegy ’90",vehicleUrl:'/gta-6/vehicles/venturas-blvd-elegy-90'},
 {slug:'paradise-garage',sourcePath:'/properties/gta-6/paradise-garage',title:'Paradise Garage',pin:'garage-paradise-garage-kd8icc',location:'Watson Bay',region:MC,unlock:'Included with Ultimate Edition.',edition:'Ultimate Edition',vehicle:"Vapid Dominator Buggy ’67",vehicleUrl:'/vehicles/gta-6/dominator-buggy-67'},
 {slug:'shore-court-garage',sourcePath:'/properties/gta-6/shore-court-garage',title:'Shore Court Garage',pin:'garage-shore-court-garage-hr5dsk',location:'Shore Drive, Ocean Beach',region:VC,unlock:'Requires the pre-order bonus.',edition:'Pre-order bonus',vehicle:"Vapid Stanier ’55",vehicleUrl:'/gta-6/vehicles/vapid-stanier-55'},
].map(r=>({...r,capacity:1,type:'Garage',group:'Edition and membership garages',features:['Weapon locker','Stash for valuables to sell later']}));

const safehouses=[
 {slug:'leonida-keys-safehouse',sourcePath:'/properties/gta-6/leonida-keys-safehouse',title:'Leonida Keys Safehouse',pin:'safehouse-jasons-house-1lyl6mx',location:'Key Lento, Leonida Keys',region:MC,style:'Stilt house',unlock:'Available at the start of Chapter 1.',features:['Save point','Exterior parking','Basketball hoop','Pet snake Dolores','Repairable stairs, roof, railing and bedroom wall'],owner:'Brian Heder',vehicle:"Vapid Ganado ’70",vehicleUrl:'/vehicles/gta-6/ganado',story:{'Additional features':'Bedroom cash stash; Ultimate Edition also provides an Enduro and a kayak.'}},
 {slug:'starlet-motel-safehouse',sourcePath:'/properties/gta-6/starlet-motel-safehouse',title:'Starlet Motel Safehouse',pin:'safehouse-starlet-motel-ta8kbw',location:'Port Gellhorn, Kelly County',region:KC,style:'Motel room',unlock:'Available early in Chapter 2.',features:['Save point'],story:{'Story context':'The property guide names Overnight Charges and Just Moved In. Its mission table also lists What’s in the Bag?',Residents:'Jason Duval and Lucia Caminos'},discrepancy:'The source gives different mission cues; the exact unlock sequence is not asserted.'},
 {slug:'bayside-safehouse',sourcePath:'/properties/gta-6/bayside-safehouse',title:'Bayside Safehouse',pin:'safehouse-bayside-apartments-201-1xs1cw6',location:'Catalan Boulevard, Bayside, Vice City',region:VC,style:'Apartment',unlock:'Automatically available in Chapter 3.',features:['Save point','Balcony','Game console'],vehicle:"Übermacht Sentinel ’85",vehicleUrl:'/vehicles/gta-6/sentinel-classic',story:{'Story mission':'Welcome to Vice City',Residents:'Jason Duval and Lucia Caminos'}},
 {slug:'the-y-hotel',sourcePath:'/gta-6/properties/ocean-beach-safehouse',title:'The Y Hotel',pin:'safehouse-y-hotel-room-701-1p53krf',location:'Ocean Beach, Vice Beach',region:VC,style:'Hotel suite',unlock:'Automatically available in Chapter 4.',features:['Save point','Concierge','Ride service','Zenith Gym access','Poolside pergola'],story:{'Story mission':'Ocean Beach',Room:'701',Residents:'Jason Duval and Lucia Caminos'}},
 {slug:'pegassi-towers-residence',title:'Pegassi Towers Residence',pin:'safehouse-pegassi-residences-jnq9h2',location:'Tequesta Retreat, Vice City',region:VC,style:'Three-storey apartment',unlock:'Automatically available in Chapter 5.',features:['Save point','Pool table','Spa','Gym'],story:{'Story mission':'Operation Savage Glory',Residents:'Giorgio, Kat and Mattia'},discrepancy:'The safehouse map groups this marker under Gloriana Key; the property dossier specifies Tequesta Retreat.'},
].map(r=>({...r,type:'Safehouse',group:'Safehouses'}));

const mapOnly=[
 {slug:'scuttlebutt-drive-garage',title:'Scuttlebutt Drive Garage',pin:'garage-scuttlebutt-drive-garage-yu8a8h',location:'Key Lento',region:MC,unlock:'The GTA Base map associates access with Cal’s fishing missions; no full property dossier was found.'},
 {slug:'mcclane-garage',title:'McClane Garage',location:'Hamlet',unlock:'Listed as purchasable on the GTA Base map; the price, capacity and exact unlock are unconfirmed.'},
 {slug:'diablo-roofing-garage',title:'Diablo Roofing Garage',location:'Vice City',unlock:'Listed as purchasable on the GTA Base map; the price, capacity and exact unlock are unconfirmed.'},
].map(r=>({...r,type:'Garage',group:'Map-only garage references',mapOnly:true}));

export const reviewedProperties=[...purchasable,...storyGarages,...rewardGarages,...bonusGarages,...safehouses,...mapOnly];
const translatedPaths = [
  "/pt/gta-6/propriedades/centro-automotivo-mitchell",
  "/pt/gta-6/propriedades/garagem-da-estrada-da-persistencia",
  "/pt/gta-6/propriedades/garagem-da-7-avenida",
  "/pt/gta-6/propriedades/loja-e-parafuso",
  "/pt/gta-6/propriedades/wyatt-motors",
  "/pt/gta-6/propriedades/garagem-do-motorista-vela-rota",
  "/pt/gta-6/propriedades/garagem-bonita-court",
  "/pt/gta-6/propriedades/garagem-atlantic-court",
  "/pt/gta-6/propriedades/garagem-da-estacao-de-port-gellhorn",
  "/pt/gta-6/propriedades/garagem-thompson-court",
  "/pt/gta-6/propriedades/garagem-da-rua-15-ne",
  "/pt/gta-6/propriedades/garagem-das-residencias-pegassi",
  "/pt/gta-6/propriedades/armazenamento-do-lado-sul",
  "/pt/gta-6/propriedades/madeiras-domesticas",
  "/pt/gta-6/propriedades/garagem-da-avenida-del-rio",
  "/pt/gta-6/propriedades/garagem-transversal-do-gta-plus",
  "/pt/propriedades/gta-6/garagem-paraiso",
  "/pt/propriedades/gta-6/garagem-shore-court",
  "/pt/propriedades/gta-6/casa-segura-de-leonida-keys",
  "/pt/propriedades/gta-6/esconderijo-do-starlet-motel",
  "/pt/propriedades/gta-6/casa-segura-a-beira-da-baia",
  "/pt/gta-6/propriedades/casa-segura-em-ocean-beach",
  "/pt/gta-6/propriedades/residencia-das-torres-pegassi"
];
export const propertyPinId=row=>row.pin?'gtatown-locations-'+row.pin:null;
const cash=n=>n===0?'Free':'$'+n.toLocaleString('en-US');
const ref=(label,url)=>({label,url});
export function reconcileProperties(entries){
 const byId=new Map(entries.map(e=>[e.id,e]));
 const changes=new Map();
 const created=[];
 for(const [index,row] of reviewedProperties.entries()){
  const existing=byId.get(propertyPinId(row));
  const map=row.type==='Garage'?GARAGE_MAP:SAFEHOUSE_MAP;
  const source=row.mapOnly?map:BASE+(row.sourcePath||'/gta-6/properties/'+row.slug);
  const links=[
   ...(translatedPaths[index]?[ref('GTA Base · this property in Portuguese',BASE+translatedPaths[index])]:[]),
   ref('GTA Base · property catalogue (English)',PROPERTY_INDEX),
   ref('GTA Base · property catalogue (Português)',PROPERTY_INDEX_PT),
   ref('GTA Base · '+(row.type==='Garage'?'garage map':'safehouse map'),map),
   ...(row.type==='Garage'&&!row.mapOnly?[ref('GTA Base · garage access guide',GARAGE_GUIDE)]:[]),
   ...(row.slug==='leonida-keys-safehouse'?[ref('GTA Base · house repair guide',REPAIR_GUIDE)]:[]),
   ...(row.vehicleUrl?[ref('GTA Base · '+row.vehicle,BASE+row.vehicleUrl)]:[]),
   ...(existing?.source?[ref('Original map listing',existing.source)]:[]),
   ...(existing?.relatedSources||[]),
  ].filter((x,i,a)=>x.url!==source&&a.findIndex(y=>y.url===x.url)===i);
  const isBuy=row.group==='Purchasable garages';
  const attributes={
   Type:row.type,Category:row.group,
   'Property style':row.style||(row.type==='Garage'?'Personal garage':undefined),
   Location:row.location,Region:row.region,
   'Vehicle capacity':row.capacity===undefined?undefined:`${row.capacity} ${row.capacity===1?'registered space':'registered spaces'}`,
   'Story mode price':row.price===undefined?undefined:cash(row.price),
   'Unlock':row.unlock,
   'Eligibility':row.edition,
   'Owner':row.owner,
   'Features':row.features?.join(' · '),
   'Parked vehicle':row.vehicle,
   'Little Boxes':isBuy?'Counts toward the trophy / achievement.':row.type==='Garage'&&!row.mapOnly?'Does not count toward the trophy / achievement.':undefined,
   'Map x':existing?.attributes?.['Map x'],
   'Map y':existing?.attributes?.['Map y'],
   'Map URL':existing?.attributes?.['Map URL'],
   'Source discrepancies':row.discrepancy,
   'Evidence scope':row.mapOnly?'Map marker only. Price and capacity are not documented.':'Individual GTA Base property reference.',
   'Verified on':'2026-12-02',
  };
  const id=existing?.id||'property-'+row.slug;
  const record={
   ...existing,id,path:existing?.path||'/properties/'+row.slug,title:row.title,kind:'Property',
   category:row.group,propertyReviewId:row.slug,propertyStory:row.story,
   collections:[...new Set(['properties',...(existing?.collections||[])])],
   source,relatedSources:links,status:'Community reference',spoiler:false,
   subtitle:row.location,
   description:row.mapOnly?`GTA Base lists this garage on its map in ${row.location}; no standalone property guide is available.`:
     row.type==='Safehouse'?`A story-mode save location in ${row.location}. It does not provide a registered garage slot.`:
     `A personal garage in ${row.location} with room for ${row.capacity===1?'one vehicle':row.capacity+' vehicles'}.`,
   paragraphs:isBuy?['The price shown is the amount on the English property index and individual record. GTA Base also discusses BuckMe Gold; its garage guide uses different figures, so a discount or combined total is not shown here.']:[],
   details:[],attributes:Object.fromEntries(Object.entries(attributes).filter(([,v])=>v!==undefined)),
   image:existing?.image||'/images/creator-data-placeholder.svg',
   placeholderImage:existing?.placeholderImage??true,
  };
  if(existing)changes.set(id,record);else created.push(record);
 }
 return {entries:[...entries.map(e=>changes.get(e.id)||e),...created],updated:changes.size,added:created.length};
}
