import {inlineSection,inlinePath,inlineTarget,prioritizeInline} from './inlineCatalogue.mjs';
test('reference records retain IDs and redirect to canonical catalogue anchors',()=>{
 const record={id:'legacy-cheat',kind:'Cheat',path:'/guides/cheats/legacy-cheat'};
 expect(inlinePath(record)).toBe('/guides/cheats#entry-legacy-cheat');
 expect(record.path).toBe('/guides/cheats/legacy-cheat');
 expect(inlineSection({kind:'Trophy'})).toBe('trophies');
 expect(inlineSection({kind:'Vehicle',collections:['archive/vehicles/spawn-points']})).toBeNull();
 expect(inlineSection({kind:'Location',collections:['archive/vehicles/spawn-points']})).toBe('archive/vehicles/spawn-points');
 expect(inlineSection({kind:'Location',collections:['archive/world']})).toBeNull();
 expect(inlineTarget('#entry-a%20b')).toBe('a b');
});
test('deep-linked record is visible before catalogue pagination',()=>{
 const groups=[{label:'A',items:[{id:'one'}]},{label:'B',items:[{id:'two'},{id:'target'}]}];
 expect(prioritizeInline(groups,'target')[0].items[0].id).toBe('target');
 expect(groups[1].items[0].id).toBe('two');
});
