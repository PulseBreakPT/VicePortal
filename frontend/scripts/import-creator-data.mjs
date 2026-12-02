import {readFile} from 'node:fs/promises';
import {DATASETS,validateDataset} from '../src/data/creatorDataModel.mjs';

// GTA Town's 2 December 2026 website licence is different from the one
// attached to the checked-in November downloads. Validate that archive
// without fetching or mislabeling fresh files. A separate, licensed
// importer can be added when per-record attribution is in place.
const snapshot=JSON.parse(await readFile(new URL('../src/data/creatorData.json',import.meta.url),'utf8'));
const legacyEnd=Date.parse('2026-12-02T00:00:00Z');
const coverage={};
if(snapshot.license!=='CC BY 4.0')throw Error('Legacy creator snapshot licence missing');
for(const [key,{count}] of Object.entries(DATASETS)){
 const batch=snapshot.datasets?.[key];
 const date=Date.parse(batch?.fetchedAt??'');
 if(!Number.isFinite(date)||date>=legacyEnd)throw Error(key+': snapshot not covered by the documented legacy licence');
 validateDataset(batch.rows,key,count);
 coverage[key]=batch.rows.length;
}
console.log('Validated pre-2 December creator dataset archive; no new export fetched: '+JSON.stringify(coverage));
