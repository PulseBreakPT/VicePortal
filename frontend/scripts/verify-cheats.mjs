import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cheatGroups,cheatCount,cheatRoute,cheatPlatform} from '../src/components/portal/cheatsData.mjs';
assert.equal(cheatCount,61);
assert.deepEqual(cheatGroups.map(g=>g.records.length),[10,11,21,3,16]);
const rows=cheatGroups.flatMap(g=>g.records);
assert.equal(new Set(rows.map(r=>r.id)).size,61);
for(const r of rows){assert.match(r.code,/^[↑↓←→]{7,10}$/u);assert.ok(r.requirement&&r.source.startsWith('https://gtatown.com/cheats/')&&['source-listed','reported'].includes(r.status));}
const creator=JSON.parse(readFileSync(new URL('../src/data/creatorData.json',import.meta.url),'utf8'));
const sourceEffects=new Map(creator.datasets.cheats.rows.map(row=>[row.slug,row.effect]));
assert.equal(new Set(rows.map(r=>r.effect)).size,61);
for(const row of rows){assert.ok(sourceEffects.get(row.id),`Missing source effect: ${row.id}`);assert.match(row.effect,/^.{12,}\.$/u);}
assert.match(rows.find(row=>row.id==='raise-heat-level').effect,/Leonida/);
assert.match(rows.find(row=>row.id==='exploding-bottles').effect,/when damaged/);
assert.match(rows.find(row=>row.id==='filter-fast-forward').effect,/clouds/);
const component=readFileSync(new URL('../src/components/portal/CheatsPage.js',import.meta.url),'utf8');
assert.match(component,/How to unlock:/);
assert.ok(!/<details|InlineRecord|cheats-sources/.test(component),'Cheats must not show disclosures or reference panels');
assert.match(component,/inlineAnchor\(e.id\)/);
assert.ok(cheatRoute('guides/cheats/xbox')&&cheatRoute('archive/cheats')&&!cheatRoute('guides/faq'));
assert.equal(cheatPlatform('guides/cheats/xbox'),'xbox');
console.log('61 cheats: unique effects, unlocks, source status, directional inputs and flat rendering checks passed');
