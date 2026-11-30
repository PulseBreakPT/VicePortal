import { readFile,writeFile,mkdtemp,rm,readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath,pathToFileURL } from 'node:url';
import {visibleItems,layoutFor,makeGroups} from '../src/components/portal/catalogueModel.mjs';
const root=fileURLToPath(new URL('../src/data/',import.meta.url));
const dir=await mkdtemp(join(tmpdir(),'viceportal-catalogues-'));
try{
 for(const name of await readdir(root)){
  if(name.endsWith('.test.js'))continue;
  if(name.endsWith('.json')){await writeFile(join(dir,name+'.mjs'),'export default '+await readFile(join(root,name),'utf8')+';');continue;}
  if(!/\.(?:js|mjs)$/.test(name))continue;
  const source=await readFile(join(root,name),'utf8');
  const esm=source.replace(/(from\s+['"]\.\/)([\w-]+)(['"])/g,'$1$2.mjs$3').replace(/(from\s+['"]\.\/)([\w-]+\.json)(['"])/g,'$1$2.mjs$3');
  await writeFile(join(dir,name.replace(/\.js$/,'.mjs')),esm);
 }
 const {entriesFor}=await import(pathToFileURL(join(dir,'portal.mjs')).href);
 const {sections}=await import(pathToFileURL(join(dir,'sections.mjs')).href);
 const special=new Set(['experience','map','progress','progress/checklist','saved','compare','weapons/compare','guides/faq','guides/fits']);
 const rows=sections.filter(s=>!special.has(s.id)).map(s=>{
  const items=visibleItems(entriesFor(s.id),false);
  const groups=makeGroups(items,layoutFor(s));
  return {id:s.id,path:s.path,cards:items.length,groups:groups.length,singletons:groups.filter(g=>g.items.length===1).length,labels:groups.map(g=>[g.label,g.items.length])};
 }).filter(x=>x.cards>0);
 const sparse=rows.filter(x=>x.groups>=3&&x.cards<=24&&x.cards/x.groups<=2.5).sort((a,b)=>b.groups/b.cards-a.groups/a.cards||b.groups-a.groups||a.path.localeCompare(b.path));
 const named=rows.filter(x=>['regions','radio'].includes(x.id));
 console.log('CATALOGUE_AUDIT_TOTAL '+JSON.stringify({nonempty:rows.length,sparse:sparse.length,criterion:'3+ groups, <=24 cards, <=2.5 cards/group, spoilers off'}));
 console.log('CATALOGUE_EXAMPLES '+JSON.stringify(named));
 for(const row of sparse)console.log('SPARSE '+JSON.stringify({path:row.path,cards:row.cards,groups:row.groups,singletons:row.singletons}));
 await writeFile('catalogue-audit.json',JSON.stringify({named,sparse,rows},null,2));
}finally{await rm(dir,{recursive:true,force:true});}
