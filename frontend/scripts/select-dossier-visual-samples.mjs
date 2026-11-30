import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {buildDossier} from '../src/components/portal/dossier/universalDossier.mjs';
const root=fileURLToPath(new URL('../src/data/',import.meta.url));
const dir=await mkdtemp(join(tmpdir(),'vice-visual-samples-'));
try{
 for(const name of await readdir(root)){
  if(name.endsWith('.test.js'))continue;
  if(name.endsWith('.json')){await writeFile(join(dir,name+'.mjs'),'export default '+await readFile(join(root,name),'utf8')+';');continue;}
  if(!/\.(?:js|mjs)$/.test(name))continue;
  const source=await readFile(join(root,name),'utf8');
  const esm=source.replace(/(from\s+['"]\.\/)([\w-]+)(['"])/g,'$1$2.mjs$3').replace(/(from\s+['"]\.\/)([\w-]+\.json)(['"])/g,'$1$2.mjs$3');
  await writeFile(join(dir,name.replace(/\.js$/,'.mjs')),esm);
 }

 const {entries}=await import(pathToFileURL(join(dir,'portal.mjs')).href);
 const {hideSpoiler}=await import(pathToFileURL(join(dir,'creatorRecords.mjs')).href);
 const kinds=[...new Set(entries.map(e=>e.kind))];
 const samples=kinds.map(kind=>{
  const pool=entries.filter(e=>e.kind===kind&&!hideSpoiler(e,false)&&!e.spoiler);
  const candidates=(pool.length?pool:entries.filter(e=>e.kind===kind)).map(e=>({e,v:buildDossier(e,true)}));
  candidates.sort((a,b)=>Number(Boolean(a.e.placeholderImage))-Number(Boolean(b.e.placeholderImage))||b.v.sections.length-a.v.sections.length||a.e.title.length-b.e.title.length||a.e.path.localeCompare(b.e.path));
  const {e,v}=candidates[0];
  return {kind,path:e.path,title:e.title,profile:v.profile.id,spoilers:!pool.length};
 });
 assert.equal(samples.length,kinds.length);
 assert.equal(new Set(samples.map(s=>s.path)).size,samples.length);
 await writeFile('dossier-visual-samples.json',JSON.stringify(samples,null,2));
 console.log('VISUAL_SAMPLE_KINDS '+JSON.stringify(samples.map(s=>s.kind)));
}finally{await rm(dir,{recursive:true,force:true});}
