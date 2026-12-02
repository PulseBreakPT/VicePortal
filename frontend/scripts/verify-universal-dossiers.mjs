import './verify-master-archive.mjs';
import './verify-trophy-gtabase.mjs';
import assert from 'node:assert/strict';
import { readFile,writeFile,mkdtemp,rm,readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import {buildDossier,schemas} from '../src/components/portal/dossier/universalDossier.mjs';
import {isUnknown} from '../src/components/portal/dossier/dossierModel.mjs';
const root=fileURLToPath(new URL('../src/data/',import.meta.url));
const dir=await mkdtemp(join(tmpdir(),'viceportal-dossiers-'));
try{
 for(const name of await readdir(root)){
  if(name.endsWith('.test.js'))continue;
  if(name.endsWith('.json')){await writeFile(join(dir,name+'.mjs'),'export default '+await readFile(join(root,name),'utf8')+';');continue;}
  if(!/\.(?:js|mjs)$/.test(name))continue;
  const source=await readFile(join(root,name),'utf8');
  const esm=source.replace(/(from\s+['"]\.\/)([\w-]+)(['"])/g,'$1$2.mjs$3').replace(/(from\s+['"]\.\/)([\w-]+\.json)(['"])/g,'$1$2.mjs$3');
  await writeFile(join(dir,name.replace(/\.js$/,'.mjs')),esm);
 }
 const {inlineSection,inlinePath,inlineTarget,coalesceInlineItems}=await import(pathToFileURL(join(dir,'inlineCatalogue.mjs')).href);
 const {sectionById}=await import(pathToFileURL(join(dir,'sections.mjs')).href);
 const {entries,entriesFor,gtaTownExtendedReport,missionEnrichmentReport,categoryEnrichmentReport,openDataV2Report,githubDataV3Report,factionResearchReport,trophyResearchReport,propertyResearchReport}=await import(pathToFileURL(join(dir,'portal.mjs')).href);
 const openAudit={counts:openDataV2Report.counts,review:openDataV2Report.review,conflicts:openDataV2Report.conflicts};
 assert.equal(openDataV2Report.entries.length,categoryEnrichmentReport.entries.length,'Open data must preserve canonical record count');
 assert.equal(githubDataV3Report.entries.length,openDataV2Report.entries.length+githubDataV3Report.counts.added,'V3 canonical count');
 assert.equal(factionResearchReport.entries.length,githubDataV3Report.entries.length+factionResearchReport.added,'Faction canonical count');
 assert.equal(entries.length,propertyResearchReport.entries.length,'Image resolution must preserve canonical count');
 assert.equal(entries.length,factionResearchReport.entries.length-trophyResearchReport.originalCount+55+propertyResearchReport.added,'Unified trophy and property counts');
 const props=entriesFor('properties');
 assert.equal(props.length,26,'23 individual dossiers and three map-only references');
 assert.equal(new Set(props.map(e=>e.propertyReviewId)).size,26);
 assert.equal(propertyResearchReport.updated,24);
 assert.equal(propertyResearchReport.added,2);
 for(const e of props){
  assert.equal(e.kind,'Property');
  assert.equal(new URL(e.source).hostname,'www.gtabase.com');
  assert.ok(e.attributes.Location&&e.attributes.Unlock);
  assert.ok([e.source,...e.relatedSources.map(s=>s.url)].some(url=>url.startsWith('https://www.gtabase.com/gta-6/map/')));
  if(e.category==='Map-only garage references'){
   assert.equal(e.attributes['Story mode price'],undefined);
   assert.equal(e.attributes['Vehicle capacity'],undefined);
  }
  if(e.category==='Safehouses')assert.equal(e.attributes['Vehicle capacity'],undefined);
  if(e.category!=='Map-only garage references'){
   assert.ok(e.relatedSources.some(s=>s.label==='GTA Base · this property in Portuguese'));
  }
  const closed=JSON.stringify(buildDossier(e,false));
  const open=JSON.stringify(buildDossier(e,true));
  if(e.propertyReviewId==='del-rio-boulevard-garage'){
   assert.ok(!closed.includes('92665'));
   assert.ok(open.includes('92665'));
  }
 }

 const inline=entries.filter(inlineSection);
 const counts={};
 for(const e of inline){
  const section=inlineSection(e);
  assert.ok(sectionById[section],e.id+' missing canonical catalogue '+section);
  assert.equal(inlineTarget('#'+inlinePath(e).split('#')[1]),e.id);
  counts[section]=(counts[section]||0)+1;
 }
 for(const section of Object.keys(counts)){
  const all=entriesFor(section);const ids=new Set(all.map(e=>e.id));
  assert.ok(inline.filter(e=>inlineSection(e)===section).every(e=>ids.has(e.id)),'Unreachable inline record: '+section);
  const reduced=coalesceInlineItems(all,null,[]);
  assert.equal(new Set(reduced.map(e=>e.id)).size,reduced.length,'Duplicate IDs in '+section);
 }
 console.log('INLINE_CATALOGUE_AUDIT '+JSON.stringify({entries:inline.length,counts,exactDuplicateRecords:inline.length-coalesceInlineItems(inline).length}));
 const trophies=entries.filter(e=>e.kind==='Trophy');
 assert.equal(trophies.length,55);assert.equal(new Set(trophies.map(e=>e.trophy.key)).size,55);
 assert.equal(trophies.reduce((n,e)=>n+e.trophy.gamerscore,0),1000);
 assert.equal(trophies.filter(e=>e.trophy.hidden).length,28);
 assert.deepEqual(['Platinum','Gold','Silver','Bronze'].map(t=>trophies.filter(e=>e.trophy.tier===t).length),[1,2,6,46]);
 assert.ok(trophies.every(e=>e.collections.includes('trophies')&&e.path.startsWith('/trophies/')));
 console.log('TROPHY_RESEARCH '+JSON.stringify({count:trophies.length,added:trophyResearchReport.added,unresolved:trophyResearchReport.unresolved.map(e=>e.title)}));
 const v3Ids=new Set(githubDataV3Report.entries.map(e=>e.id));
 const finalIds=new Set(entries.map(e=>e.id));
 assert.equal(finalIds.size,entries.length,'Duplicate canonical IDs');
 assert.ok(githubDataV3Report.entries.filter(e=>!['Trophy','Achievement'].includes(e.kind)).every(e=>finalIds.has(e.id)),'Non-trophy canonical record removed');
 const addedFactions=entries.filter(e=>!v3Ids.has(e.id)&&e.kind!=='Trophy'&&!e.propertyReviewId);
 assert.equal(addedFactions.length,factionResearchReport.added,'Faction additions must match reported count');
 for(const e of addedFactions){assert.equal(e.kind,'Organization');assert.ok(e.source?.startsWith('https://'),e.id+' missing faction provenance');assert.ok(e.relatedSources?.some(s=>s.url===e.source),e.id+' missing primary source reference');}
 console.log('FACTION_RESEARCH '+JSON.stringify({added:factionResearchReport.added,updated:factionResearchReport.updated,ambiguous:factionResearchReport.ambiguous}));
 const v3Audit={counts:githubDataV3Report.counts,byDataset:githubDataV3Report.byDataset,geography:githubDataV3Report.geography,review:githubDataV3Report.review,conflicts:githubDataV3Report.conflicts};
 await writeFile(join(root,'githubDataV3Audit.json'),JSON.stringify(v3Audit,null,2)+'\n');
 console.log('GITHUB_V3_DOSSIERS '+JSON.stringify({counts:v3Audit.counts,byDataset:v3Audit.byDataset,geography:v3Audit.geography}));
 for(const e of entries.filter(e=>e.creatorDataset==='github-v3')){assert.ok(e.source.startsWith('https://github.com/'));assert.ok(e.relatedSources.some(r=>r.label==='Source licence'));assert.equal(e.spoiler,false);}
 await writeFile(join(root,'openDataV2Audit.json'),JSON.stringify(openAudit,null,2)+'\n');
 console.log('OPEN_DATA_V2_DOSSIERS '+JSON.stringify(openAudit.counts));
 const {masterSections,MASTER}=await import(pathToFileURL(join(dir,'masterArchive.mjs')).href);
 const masterIds=new Set(masterSections.map(s=>s.id));
 assert.ok(entries.every(e=>(e.collections||[]).filter(c=>c.startsWith('archive')).every(c=>masterIds.has(c))),'Unregistered master collection');
 const {sections}=await import(pathToFileURL(join(dir,'sections.mjs')).href);
 const allSections=new Set(sections.map(s=>s.id));
 assert.equal(sections.filter(s=>/^(?:trophies|archive\/progression\/(?:trophies|achievements))$/.test(s.id)).length,1,'Duplicate trophy navigation');
 const {imageAudit}=await import(pathToFileURL(join(dir,'imageMatching.mjs')).href);
 const visualAudit=imageAudit(sections,entries);
 assert.ok(sections.every(s=>s.image&&s.imageEvidence&&s.imageFallback),'Unclassified section image');
 assert.ok(entries.every(e=>e.image&&e.imageEvidence&&e.imageFallback),'Unclassified dossier image');
 assert.ok(sections.filter(s=>s.id.startsWith('archive/')).every(s=>s.image!=='/images/leonida_keys_01.webp'||s.id==='archive/world/islands'),'Unrelated Keys image in master archive');
 await writeFile(join(root,'universalImageAudit.json'),JSON.stringify(visualAudit,null,2)+'\n');
 console.log('UNIVERSAL_IMAGE_AUDIT '+JSON.stringify({...visualAudit,unverifiedRecords:visualAudit.unverifiedRecords.length,representatives:visualAudit.representatives.length}));
 assert.equal(new Set(entries.map(e=>e.path)).size,entries.length,'Duplicate dossier paths');
 const extended=entries.filter(e=>e.creatorDataset==='gtatown-extra');
 assert.ok(extended.length>=150,'Missing extended GTA Town records');
 for(const e of extended){
  assert.ok(e.collections.every(c=>allSections.has(c)),e.id+' unknown section');
  assert.ok(e.source.startsWith('https://gtatown.com/')||(e.propertyReviewId&&e.relatedSources.some(r=>r.label==='Original map listing'&&r.url.startsWith('https://gtatown.com/'))),e.id+' missing provenance');
 }
 const externalIds=entries.map(e=>e.gtaTownEntityId).filter(Boolean);
 assert.equal(new Set(externalIds).size,externalIds.length,'Duplicate GTA Town source identity');
 console.log('Extended GTA Town:',JSON.stringify({counts:gtaTownExtendedReport.counts,review:gtaTownExtendedReport.review.length,byKind:extended.reduce((m,e)=>(m[e.kind]=(m[e.kind]||0)+1,m),{})}));
 const styleCoverage=gtaTownExtendedReport.styleCoverage;
 assert.ok(styleCoverage.unique>=1068,'Style source coverage regressed');
 for(const [type,minimum] of Object.entries({clothes:558,outfits:357,stores:56,brands:40})){
  assert.ok(styleCoverage.byType[type].found>=minimum,'Style source coverage regressed: '+type);
 }
 const sourceStyleIds=entries.map(e=>e.gtaTownEntityId).filter(id=>id?.startsWith('/style/'));
 assert.ok(sourceStyleIds.length>=980,'Style catalogue integration regressed');
 assert.equal(styleCoverage.raw-styleCoverage.duplicateOccurrences,styleCoverage.unique);
 assert.equal(styleCoverage.integratedSourceIds+styleCoverage.unresolvedSourceIds.length,styleCoverage.unique);
 assert.ok(styleCoverage.integratedSourceIds>=1068,'Source identities were not integrated');
 assert.equal(styleCoverage.byType.stores.remaining,null,'Inconsistent source denominator must not imply completion');
 assert.ok(styleCoverage.byType.stores.sourceCountDiscrepancy>=6);
 const typedStores=entries.filter(e=>e.kind==='Store chain'&&e.attributes?.['Source classification']==='Gun store');
 assert.ok(typedStores.length>0&&typedStores.every(e=>e.collections.includes('archive/stores-services/gun-stores')));
 assert.ok(typedStores.every(e=>Number.isInteger(e.attributes['Source-listed location count'])&&Number.isInteger(e.attributes['Source-listed clothing count'])));
 console.log('GTA Town style source coverage:',JSON.stringify(styleCoverage));
 const setRecords=entries.filter(e=>e.kind==='Collectible set'&&e.source?.includes('gtatown.com/collectibles/'));
 assert.ok(setRecords.length>=20,'Collection set coverage regressed');
 const {normalizeVehicles}=await import(pathToFileURL(join(dir,'vehicleNormalizer.mjs')).href);
 const feed=JSON.parse(await readFile(join(root,'vehicleFeed.json'),'utf8'));
 const sourceVehicles=normalizeVehicles(feed);
 const byId=new Map(entries.map(e=>[e.id,e]));
 for(const v of sourceVehicles){
  const e=byId.get(v.id);
  assert.ok(e&&e.kind==='Vehicle',v.id+' missing vehicle dossier');
  if(v.topSpeedMph!==null)assert.equal(e.attributes['Top speed'],v.topSpeedMph+' mph (source-reported)');
  if(v.realLife)assert.equal(e.attributes['Real-life reference'],v.realLife);
  if(v.edition)assert.equal(e.attributes.Edition,v.edition);
  if(v.mode)assert.equal(e.attributes['Game mode'],v.mode);
 }
 const vehicleDetails=await Promise.all(['gtatownVehicleDetailsA.json','gtatownVehicleDetailsB.json'].map(name=>readFile(join(root,name),'utf8').then(JSON.parse)));
 const vehicleRows=vehicleDetails.flat();
 assert.equal(new Set(vehicleRows.map(x=>x.source)).size,vehicleRows.length);
 assert.ok(vehicleRows.length>=20);
 const lookup=new Map(sourceVehicles.map(v=>[v.source,v]));
 let reviewedVehicleCount=0;
 for(const row of vehicleRows){
  const v=lookup.get(row.source);
  if(!v||v.title!==row.title)continue;
  const e=byId.get(v.id);
  for(const [name,value] of Object.entries(row.attributes)){
   if(name==='GTA Town acquisition methods')assert.equal(e.attributes[name],value);
  }
  reviewedVehicleCount++;
 }
 assert.ok(reviewedVehicleCount>=20,'Reviewed vehicle coverage regression');
 const vehicleProgress=entries.filter(e=>e.kind==='Vehicle');
 const productionProgressCoverage=Object.fromEntries(['Era','Specialist workshop','Base model','Design style','Spawn Locations','Registration cost','Sell value (stolen)','Race rental'].map(k=>[k,vehicleProgress.filter(e=>!isUnknown(e.attributes?.[k])).length]));
 assert.ok(productionProgressCoverage.Era>=276,'Era evidence not integrated');
 assert.ok(productionProgressCoverage['Specialist workshop']>=128,'Workshop evidence not integrated');
 assert.ok(productionProgressCoverage['Base model']>=281,'Base model evidence not integrated');
 assert.ok(productionProgressCoverage['Design style']>=100,'Style evidence not integrated');
 const crosschecked=JSON.parse(await readFile(join(root,'vehicleCrosscheckFacts.json'),'utf8'));
 for(const row of crosschecked.rows){
  const found=vehicleProgress.filter(e=>e.title===row.title);
  assert.equal(found.length,1,'Duplicate or missing crosschecked vehicle: '+row.title);
  for(const [field,value] of Object.entries(row.attributes))assert.ok(!isUnknown(found[0].attributes[field]),'Missing crosschecked field '+row.title+' '+field);
  for(const ref of row.refs)assert.ok(found[0].relatedSources.some(x=>x.url===ref.url),'Missing crosscheck source '+row.title);
 }
 const freeSpawnRows=crosschecked.rows.filter(r=>r.refs.some(s=>s.url==='https://gtatown.com/garage/free-cars'));
 assert.ok(freeSpawnRows.length>=223,'Free-spawn source coverage regressed');
 assert.equal(new Set(freeSpawnRows.map(r=>r.source)).size,freeSpawnRows.length);
 const freeSpawnIntegrated=freeSpawnRows.filter(r=>vehicleProgress.some(e=>e.title===r.title&&e.attributes.Availability===r.attributes.Availability)).length;
 console.log('VEHICLE_FREE_SPAWN_COVERAGE '+JSON.stringify({reviewed:freeSpawnRows.length,integrated:freeSpawnIntegrated,retainedExisting:freeSpawnRows.length-freeSpawnIntegrated}));
 console.log('VEHICLE_PROGRESS_PRODUCTION '+JSON.stringify(productionProgressCoverage));
 const wildlifeEvidence=[['American Black Bear',3],['Black Fox',3],['Leonida Panther',2]];
 for(const [title,count] of wildlifeEvidence){
  const found=entries.filter(e=>e.kind==='Animal'&&e.title===title);
  assert.equal(found.length,1,'Duplicate or missing wildlife dossier: '+title);
  assert.equal(found[0].attributes['Mapped hunting spots'],count);
  assert.ok(found[0].relatedSources.some(x=>x.url.startsWith('https://gtatown.com/map?find=a-')));
 }
 const lombike=entries.find(e=>e.kind==='Vehicle'&&e.title==='Walter Lombike');
 assert.ok(lombike,'Missing Walter Lombike');
 assert.equal(lombike.vehicleStats.speed,6.9);
 assert.equal(lombike.vehicleStats.acceleration,7.9);
 assert.equal(lombike.vehicleStats.handling,7.9);
 assert.equal(lombike.vehicleStats.offroad,2.3);
 const {enrichMissionRecords}=await import(pathToFileURL(join(dir,'gtatownMissionEnrichment.mjs')).href);
 const fixtureSource='https://gtatown.com/track/missions/example';
 const seed=[{id:'m1',kind:'Mission',title:'Example',source:fixtureSource,attributes:{Chapter:'Existing','Reward':'Not verified in this atlas'},path:'/missions/m1'},{id:'m2',kind:'Mission',title:'Example',source:'https://gtatown.com/track/missions/other',attributes:{},path:'/missions/m2'}];
 const candidate={kind:'Mission',title:'Example',source:fixtureSource,attributes:{Chapter:'Different',Rewards:'$100','Story order':1}};
 const merged=enrichMissionRecords(seed,[candidate]);
 assert.equal(merged.counts.matched,1);
 assert.equal(merged.counts.filled,2);
 assert.equal(merged.counts.conflicts,1);
 assert.equal(merged.entries[0].attributes.Chapter,'Existing');
 assert.equal(merged.entries[0].attributes.Reward,'$100');
 assert.equal(merged.entries[0].storyOrder,1);
 assert.equal(merged.entries[1],seed[1]);
 assert.equal(seed[0].attributes.Reward,'Not verified in this atlas');
 console.log('Individual mission enrichment:',JSON.stringify({counts:missionEnrichmentReport.counts,review:missionEnrichmentReport.review.length}));
 console.log('Vehicle field recovery:',JSON.stringify({records:sourceVehicles.length,topSpeed:sourceVehicles.filter(v=>v.topSpeedMph!==null).length,realLife:sourceVehicles.filter(v=>v.realLife).length,edition:sourceVehicles.filter(v=>v.edition).length,mode:sourceVehicles.filter(v=>v.mode).length,individual:reviewedVehicleCount}));
 const masterCoverage=Object.fromEntries(MASTER.map(g=>[g.id,entries.filter(e=>e.collections.some(c=>c==='archive/'+g.id||c.startsWith('archive/'+g.id+'/'))).length]));
 console.log('Master archive production coverage:',JSON.stringify(masterCoverage));
 const categoryFacts=JSON.parse(await readFile(join(root,'gtatownCategoryFacts.json'),'utf8'));
 assert.equal(categoryFacts.length,24);
 for(const row of categoryFacts){
  const found=entries.filter(e=>e.kind===row.kind&&e.title===row.title);
  assert.equal(found.length,1,'Missing or repeated category fact: '+row.title);
  assert.ok(found[0].collections.includes(row.section),'Missing category membership: '+row.title);
  assert.ok(found[0].source===row.source||found[0].relatedSources?.some(s=>s.url===row.source),'Missing source: '+row.title);
 }
 for(const group of ['organizations','racing','appearance','economy','culture','items','gameplay'])assert.ok(masterCoverage[group]>0,'Missing category coverage: '+group);
 assert.ok(categoryEnrichmentReport.counts.guides>=12,'Guide cross-indexing regression');
 const shopEvidence=JSON.parse(await readFile(join(root,'gtatownShopEvidence.json'),'utf8'));
 assert.equal(shopEvidence.length,29);
 console.log('Category enrichment:',JSON.stringify({facts:categoryFacts.length,counts:categoryEnrichmentReport.counts,unmatchedShops:categoryEnrichmentReport.review}));

 const report={entries:entries.length,byKind:{},views:0,attributes:0,omissions:{},unknownKinds:[]};
 for(const entry of entries){
  report.byKind[entry.kind]=(report.byKind[entry.kind]||0)+1;
  if(!schemas[entry.kind]&&!report.unknownKinds.includes(entry.kind))report.unknownKinds.push(entry.kind);
  const original=JSON.stringify(entry);
  for(const spoilers of [false,true]){
   const view=buildDossier(entry,spoilers);
   assert.ok(view.profile.id&&view.profile.label,entry.id+' adaptive profile');
   assert.ok(view.profile.id!=='reference',entry.kind+' missing adaptive schema');
   const fields=[...view.facts,...view.sourceFacts,...view.sections.flatMap(s=>s.rows)];
   const keys=fields.map(f=>f.name);
   assert.equal(new Set(keys).size,keys.length,entry.id+' repeated field');
   const ids=view.sections.map(s=>s.id);
   assert.equal(new Set(ids).size,ids.length,entry.id+' repeated section');
   assert.ok(view.sections.every(s=>s.rows.length||s.meters.length||s.mode==='gallery'||s.mode==='overview'),entry.id+' empty section');
   for(const [name,value] of Object.entries(entry.attributes||{})){
    if(isUnknown(value)||(Array.isArray(value)&&!value.length)||(value&&typeof value==='object'&&!Object.keys(value).length))continue;
    assert.ok(keys.includes(name)||view.omissions.some(x=>x.name===name),entry.id+' missing '+name);
    report.attributes++;
   }
   const storyProjection=entry.propertyStory?(spoilers?entry.propertyStory:{'Story details':'Enable spoilers to reveal mission names and story rewards.'}):{};
   const expectedFields={...entry.attributes,...storyProjection};
   for(const f of fields)assert.deepEqual(f.value,expectedFields[f.name],entry.id+' modified '+f.name);
   if(entry.spoiler&&!spoilers){
    assert.equal(view.subtitle,'');
    assert.ok(view.sections.every(s=>!s.paragraphs?.length&&!s.tags?.length&&s.mode!=='gallery'&&!s.meters.length),entry.id+' spoiler content');
   }
   for(const x of view.omissions)report.omissions[x.reason]=(report.omissions[x.reason]||0)+1;
   assert.equal(JSON.stringify(entry),original,entry.id+' mutated');
   report.views++;
  }
 }
 assert.ok(entries.length>=589);
 assert.equal(report.unknownKinds.length,0,'Every known record kind must have a dedicated schema');
 assert.equal(new Set(entries.map(e=>e.id)).size,entries.length,'Duplicate IDs');
 const sample={id:'test',title:'Example',kind:'Weapon',source:'https://example.com',category:'Handguns',subtitle:'Handguns',description:'Original overview. Extra information.',paragraphs:['Extra information.','A unique fact.'],attributes:{Type:'Handguns',Category:'Handguns',Damage:5,Range:5,Clip:10,'Clip size':10,Price:100},details:['Handguns','A unique fact.']};
 const v=buildDossier(sample,true),rows=[...v.facts,...v.sections.flatMap(s=>s.rows)];
 assert.equal(v.subtitle,'');assert.equal(rows.filter(x=>['Type','Category'].includes(x.name)).length,1);
 assert.ok(rows.some(x=>x.name==='Damage')&&rows.some(x=>x.name==='Range'));
 assert.equal(rows.filter(x=>['Clip','Clip size'].includes(x.name)).length,1);
 assert.equal(v.sections[0].paragraphs.join(' '),'Original overview. Extra information. A unique fact.');
 assert.equal(v.sections[0].tags.length,0);
 const adaptiveSample={id:'adaptive',title:'Example car',kind:'Vehicle',source:'https://example.com',attributes:{'Manufacturer':'Example','Speed rating':8,'Unlock requirement':'Story chapter','Purchase price':100,'Free spawn locations':['A','B'],'Workshop':'Shop'}};
 const adaptiveView=buildDossier(adaptiveSample,true);assert.equal(adaptiveView.profile.id,'vehicle');assert.ok(adaptiveView.sections.findIndex(s=>s.title==='Acquisition')<adaptiveView.sections.findIndex(s=>s.title==='Performance'));assert.ok(adaptiveView.sections.some(s=>s.title==='Spawn Locations'));
 const clothingView=buildDossier({title:'Example shirt',kind:'Clothing',attributes:{'Source-listed price':'$15','Brand':'Example','Store':'Example store'},source:'https://example.com'},true);assert.equal(clothingView.profile.id,'style');assert.ok(clothingView.sections.some(s=>s.title==='Price & Availability'));
 const credit={title:'Example',kind:'Character',source:'https://example.com',description:'Actor is credited for Host in Station, in the radio host cast. This credit establishes the role and programme, not an independent story biography.',attributes:{Role:'Host','Credited performer':'Actor',Programme:'Station','Media category':'Radio host'}};
 const creditView=buildDossier(credit,true);
 assert.equal(creditView.sections[0].paragraphs[0],'This credit establishes the role and programme, not an independent story biography.');
 // Explicit gaps are a measurable lower bound, not a claim that every absent field applies.
 const coverage={total:entries.length,withExplicitGaps:0,withoutExplicitGaps:0,withNoDocumentedAttributes:0,byKind:{},records:[]};
 const metadata=new Set(['Dossier completeness','Source confidence','Source classification','Source-listed details']);
 for(const e of entries){
  const attributes=Object.entries(e.attributes||{}).filter(([name])=>!metadata.has(name));
  const unknown=attributes.filter(([,v])=>isUnknown(v)||v==null||(Array.isArray(v)&&!v.length)||(v&&typeof v==='object'&&!Object.keys(v).length)).map(([name])=>name);
  const known=attributes.length-unknown.length;
  const group=coverage.byKind[e.kind]||={total:0,withExplicitGaps:0,withoutExplicitGaps:0,withNoDocumentedAttributes:0,missingFields:0};
  group.total++;
  if(unknown.length){coverage.withExplicitGaps++;group.withExplicitGaps++;group.missingFields+=unknown.length;}
  else{coverage.withoutExplicitGaps++;group.withoutExplicitGaps++;}
  if(!known){coverage.withNoDocumentedAttributes++;group.withNoDocumentedAttributes++;}
  if(unknown.length||!known)coverage.records.push({id:e.id,title:e.title,kind:e.kind,path:e.path,missing:unknown,documentedFields:known});
 }
 assert.equal(coverage.withExplicitGaps+coverage.withoutExplicitGaps,entries.length);
 coverage.records.sort((a,b)=>b.missing.length-a.missing.length||a.documentedFields-b.documentedFields||a.id.localeCompare(b.id));
 await writeFile(join(root,'dossierCompletenessAudit.json'),JSON.stringify(coverage,null,2)+'\n');
 console.log('DOSSIER_COMPLETENESS '+JSON.stringify({...coverage,records:undefined}));
 console.log('Universal dossier audit:',JSON.stringify(report));
}finally{await rm(dir,{recursive:true,force:true});}
