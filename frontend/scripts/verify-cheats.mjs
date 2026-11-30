import assert from 'node:assert/strict';
import {cheatGroups,cheatCount,cheatRoute,cheatPlatform} from '../src/components/portal/cheatsData.mjs';
assert.equal(cheatCount,61);
assert.deepEqual(cheatGroups.map(g=>g.records.length),[10,11,21,3,16]);
const rows=cheatGroups.flatMap(g=>g.records);
assert.equal(new Set(rows.map(r=>r.id)).size,61);
for(const r of rows){assert.match(r.code,/^[↑↓←→]{7,10}$/u);assert.ok(r.requirement&&r.source.startsWith('https://gtatown.com/cheats/')&&['source-listed','reported'].includes(r.status));}
assert.ok(cheatRoute('guides/cheats/xbox')&&cheatRoute('archive/cheats')&&!cheatRoute('guides/faq'));
assert.equal(cheatPlatform('guides/cheats/xbox'),'xbox');
console.log('61 cheats: unique records, requirements, source status and directional input checks passed');
