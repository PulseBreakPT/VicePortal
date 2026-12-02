import test from 'node:test';
import assert from 'node:assert/strict';
import {enrichCreatorDossiers,gtaTownRecordURL} from '../src/data/creatorDossierEnrichment.mjs';
import {buildDossier} from '../src/components/portal/dossier/universalDossier.mjs';
const date='2026-11-27T23:03:07.981Z',url='https://gtatown.com/garage/vehicles/test';
const row={url,name:'Test Vehicle',slug:'test',manufacturer:'Verified maker',seats:4,top_speed_mph:110,summary:'Source-backed editorial overview.',spoiler:false};
const entry={id:'v1',kind:'Vehicle',title:'Test Vehicle',source:url,path:'/vehicles/v1',collections:['vehicles/other'],status:'Community reference',description:'Test Vehicle is listed in the GTA Town vehicle catalogue. The manufacturer and class are attributed to that source.',attributes:{Manufacturer:'Existing maker',Seats:'Not verified in this atlas',Summary:row.summary},relatedSources:[]};
const snap=(rows=[row],fetchedAt=date)=>({datasets:{vehicles:{rows,fetchedAt}}});

test('enriches only missing data, preserves route, identity, status and source',()=>{
 const {entries:[updated],counts}=enrichCreatorDossiers([entry],snap());
 assert.equal(updated.gtaTownRecordUrl,url);assert.equal(updated.attributes.Manufacturer,'Existing maker');
 assert.equal(updated.attributes.Seats,4);assert.equal(updated.attributes['Top speed'],'110 mph (source-reported)');
 assert.equal(updated.attributes.Summary,undefined);assert.equal(updated.description,row.summary);
 assert.equal(updated.id,entry.id);assert.equal(updated.path,entry.path);
 assert.equal(updated.collections,entry.collections);assert.equal(updated.status,entry.status);
 assert.equal(updated.source,entry.source);assert.equal(counts.fields,2);assert.equal(counts.overviews,1);
 assert.equal(entry.attributes.Summary,row.summary);
 assert.deepEqual(buildDossier(updated,false).sections[0].paragraphs,[row.summary]);
 assert.equal(enrichCreatorDossiers([updated],snap()).counts.changed,0);
});
test('preserves non-placeholder editorial descriptions and prevents duplicate prose',()=>{
 const updated=enrichCreatorDossiers([{...entry,description:'Reviewed text.'}],snap()).entries[0];
 assert.equal(updated.description,'Reviewed text.');
 const inParagraph=enrichCreatorDossiers([{...entry,paragraphs:[row.summary]}],snap()).entries[0];
 assert.equal(inParagraph.description,entry.description);
});
test('attributes exact existing records even when no new content is needed',()=>{
 const old={...entry,description:'Reviewed text.',attributes:{Manufacturer:'Verified maker',Seats:4,'Top speed':'110 mph (source-reported)'}};
 const enriched=enrichCreatorDossiers([old],snap());
 assert.equal(enriched.entries[0].gtaTownRecordUrl,url);
 assert.equal(enriched.counts.changed,0);assert.equal(enriched.counts.attributed,1);
});
test('rejects different title, kind or URL, ambiguous identities and fresh exports',()=>{
 const cases=[
  [{...entry,title:'Different title'}], [{...entry,kind:'Weapon'}], [{...entry,source:url+'-different'}],
  [entry,{...entry,id:'v2',path:'/vehicles/v2'}],
 ];
 for(const entries of cases)assert.ok(enrichCreatorDossiers(entries,snap()).entries.every(e=>!e.gtaTownRecordUrl));
 assert.equal(enrichCreatorDossiers([entry],snap([row,row])).entries[0],entry);
 assert.equal(enrichCreatorDossiers([entry],snap([row],'2026-12-02T00:00:00Z')).entries[0],entry);
 assert.equal(enrichCreatorDossiers([entry],snap([row],'unknown')).entries[0],entry);
 assert.equal(gtaTownRecordURL('https://gtatown.com.evil.example/garage/vehicles/test'),null);
 assert.equal(gtaTownRecordURL(url+'?ref=x'),null);
});
test('does not expose mismatched spoiler evidence or community map exports',()=>{
 assert.equal(enrichCreatorDossiers([entry],snap([{...row,spoiler:true}])).entries[0],entry);
 const secret={...entry,spoiler:true};
 const updated=enrichCreatorDossiers([secret],snap([{...row,spoiler:true}])).entries[0];
 assert.equal(updated.spoiler,true);
 assert.equal(buildDossier(updated,false).locked,true);
 assert.deepEqual(buildDossier(updated,false).sections[0].paragraphs,[]);
 const map={id:'map',kind:'Location',title:'Map item',source:'https://gtatown.com/locations/map'};
 const data={datasets:{locations:{fetchedAt:date,rows:[{name:'Map item',slug:'map',url:map.source}]}}};
 assert.equal(enrichCreatorDossiers([map],data).entries[0],map);
});
