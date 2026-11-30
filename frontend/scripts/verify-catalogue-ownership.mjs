import assert from 'node:assert/strict';
import {readFile,writeFile,mkdtemp,rm,readdir,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {canonicalPaths,routePlan,scopesFor} from '../src/data/canonicalNavigation.mjs';
import {createCatalogueIndex,criminalOrganization,recordOwner} from '../src/data/catalogueOwnership.mjs';
import {inlineSection} from '../src/data/inlineCatalogue.mjs';
const root=fileURLToPath(new URL('../src/data/',import.meta.url));
const dir=await mkdtemp(join(tmpdir(),'viceportal-catalogue-'));
try{
 for(const name of await readdir(root)){
  if(name.endsWith('.test.js'))continue;
  if(name.endsWith('.json')){await writeFile(join(dir,name+'.mjs'),'export default '+await readFile(join(root,name),'utf8')+';');continue;}
  if(!/\.(?:js|mjs)$/.test(name))continue;
  const source=await readFile(join(root,name),'utf8');
  const esm=source.replace(/(from\s+['"]\.\/)([\w-]+)(['"])/g,'$1$2.mjs$3').replace(/(from\s+['"]\.\/)([\w-]+\.json)(['"])/g,'$1$2.mjs$3');
  await writeFile(join(dir,name.replace(/\.js$/,'.mjs')),esm);
 }
 const {entries,entriesFor}=await import(pathToFileURL(join(dir,'portal.mjs')).href);
 const {sections,descendantIds}=await import(pathToFileURL(join(dir,'sections.mjs')).href);
 const index=createCatalogueIndex(entries,sections);
 assert.deepEqual(index.unresolved.map(e=>({id:e.id,kind:e.kind,path:e.path})),[],'Unassigned records');
 const all=canonicalPaths.flatMap(path=>index.root(path));
 assert.equal(all.length,entries.length,'Every record must have a canonical owner');
 assert.equal(new Set(all.map(e=>e.id)).size,entries.length,'Every record has exactly one canonical owner');
 assert.ok(all.every(e=>entries.includes(e)),'Do not clone or mutate original dossiers');
 const gang=index.root('/gangs');
 assert.ok(gang.length>=10,'Faction catalogue unexpectedly empty');
 assert.ok(gang.every(criminalOrganization),'Non-criminal record leaked into gangs');
 assert.ok(gang.some(e=>e.title==='Kingfishers')&&gang.some(e=>e.title==='Final Chapter'),'Known gang or club missing');
 assert.ok(!gang.some(e=>['Other Criminals','Only Raw Records'].includes(e.title)),'Independent activity or commercial label is not a faction');
 for(const e of entries.filter(inlineSection)){
  const id=inlineSection(e),path=routePlan(id)?.path;
  assert.equal(index.owner(e.id),path,e.id+' inline owner');
  assert.ok(index.scope(path,id).some(r=>r.id===e.id),e.id+' inline anchor unreachable');
 }
 const expected={'/gangs':['Organization','Gang','Faction'],'/characters':['Character','Organization'],'/vehicles':['Vehicle','Vehicle spotlight','Guide'],'/weapons':['Weapon','Guide'],'/missions':['Mission','Story','Guide'],'/animals':['Animal'],'/collectibles':['Collectible','Collectible set'],'/trophies':['Trophy','Achievement'],'/guides/cheats':['Cheat'],'/game/prices':['Price reference'],'/guides/clothing':['Clothing','Outfit','Appearance catalogue','Guide'],'/brands':['Brand','Organization','Guide'],'/radio':['Radio station','Song','Organization','Guide'],'/archive/stores-services':['Store chain','Location','Guide']};
 for(const [path,kinds] of Object.entries(expected))assert.ok(index.root(path).every(e=>kinds.includes(e.kind)),path+' contains unexpected kind: '+index.root(path).filter(e=>!kinds.includes(e.kind)).map(e=>e.kind).slice(0,20));
 const rows=canonicalPaths.map(path=>{
  const id=path.slice(1),scopes=scopesFor(path,sections);
  const oldIds=new Set([id,...scopes.filter(s=>routePlan(s.id)?.view!=='overview').map(s=>s.id)].flatMap(descendantIds));
  const before=path==='/'?[]:entries.filter(e=>e.collections.some(c=>oldIds.has(c))||oldIds.has(inlineSection(e)));
  const after=index.root(path);
  const afterIds=new Set(after.map(e=>e.id)),beforeIds=new Set(before.map(e=>e.id));
  const counts=items=>items.reduce((m,e)=>(m[e.kind]=(m[e.kind]||0)+1,m),{});
  return {path,before:before.length,after:after.length,removedFromView:before.filter(e=>!afterIds.has(e.id)).length,addedToView:after.filter(e=>!beforeIds.has(e.id)).length,kindsBefore:counts(before),kindsAfter:counts(after),scopes:scopes.length};
 });
 const audit={records:entries.length,destinations:rows.length,unresolved:index.unresolved.length,duplicateOwners:all.length-new Set(all.map(e=>e.id)).size,gangs:gang.map(e=>({title:e.title,type:e.attributes?.Type||e.category})),pages:rows};
 const out=new URL('../visual-qa/',import.meta.url);await mkdir(out,{recursive:true});await writeFile(new URL('catalogue-ownership-audit.json',out),JSON.stringify(audit,null,2)+'\n');
 console.log('CATALOGUE_OWNERSHIP_AUDIT '+JSON.stringify(audit));
}finally{await rm(dir,{recursive:true,force:true});}
