import assert from 'node:assert/strict';
import {gtaBaseTrophyNotes,gtaBaseTrophiesPT} from '../src/data/trophyGtaBase.mjs';
import {enrichTrophies,filterTrophies,trophyResearch,trophySummary} from '../src/data/trophyResearch.mjs';
assert.equal(gtaBaseTrophyNotes.size,55);
assert.equal(trophySummary.hidden,28);
assert.equal(trophySummary.gamerscore,1000);
for(const row of trophyResearch){
 assert.ok(gtaBaseTrophyNotes.has(row.key),row.title);
 assert.ok(row.guide);
 assert.ok(row.guideRefs.every(ref=>new URL(ref.url).hostname==='www.gtabase.com'));
}
const {entries}=enrichTrophies([]);
assert.ok(entries.every(e=>e.relatedSources.some(r=>r.url===gtaBaseTrophiesPT)));
assert.equal(filterTrophies(entries,{query:'Puff Puff Pass'}).length,0);
assert.equal(filterTrophies(entries,{query:'Puff Puff Pass',spoilers:true}).length,1);
assert.equal(entries.find(e=>e.trophy.key==='positivementalattitude').trophy.verification,'Disputed');
assert.equal(entries.find(e=>e.trophy.key==='fairgame').trophy.verification,'Incomplete');
console.log('Verified 55 trophy guides, platform invariants, uncertainty and spoiler search.');
