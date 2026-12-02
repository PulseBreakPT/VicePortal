import {readFile,readdir,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

// Audit only. A fetched sitemap inventory can be supplied for comparison;
// the full third-party URL list is never written to the site or repository.
const dir=await mkdtemp(join(tmpdir(),'vp-town-coverage-'));
const root=fileURLToPath(new URL('../src/data/',import.meta.url));
try{
 for(const name of await readdir(root)){
  if(name.endsWith('.json')){await writeFile(join(dir,name+'.mjs'),'export default '+await readFile(join(root,name),'utf8')+';');continue;}
  if(name.endsWith('.test.js')||!/\.(?:js|mjs)$/.test(name))continue;
  const source=(await readFile(join(root,name),'utf8'))
   .replace(/(from\s+['"]\.\/)([\w-]+)(['"])/g,'$1$2.mjs$3')
   .replace(/(from\s+['"]\.\/)([\w-]+\.json)(['"])/g,'$1$2.mjs$3');
  await writeFile(join(dir,name.replace(/\.js$/,'.mjs')),source);
 }
 const {entries,creatorDossierEnrichmentReport}=await import(pathToFileURL(join(dir,'portal.mjs')));
 const normalize=value=>{
  try{const u=new URL(value);if(u.origin!=='https://gtatown.com'||u.username||u.password)return null;
   // Ignore fragments and tracking variants in this URL inventory, not when linking evidence.
   u.search='';u.hash='';u.pathname=u.pathname.replace(/\/+$/,'')||'/';return u.href;
  }catch{return null;}
 };
 const canonicalSources=new Set(entries.map(e=>normalize(e.source)).filter(Boolean));
 const wizardSources=new Set(entries.flatMap(e=>[e.gtaTownRecordUrl,...(e.relatedSources||[]).map(s=>s.url)]).map(normalize).filter(Boolean));
 const exactCredit=new Set(entries.map(e=>normalize(e.gtaTownRecordUrl)).filter(Boolean));
 const summary={vicePortalRecords:entries.length,primaryGtaTownURLs:canonicalSources.size,uniqueGtaTownURLs:new Set([...canonicalSources,...wizardSources]).size,exactCreditURLs:exactCredit.size,enrichment:creatorDossierEnrichmentReport.counts};
 if(process.argv[2]){
  const groups=JSON.parse(await readFile(process.argv[2],'utf8'));
  if(!Array.isArray(groups)||!groups.every(g=>Array.isArray(g)&&Array.isArray(g[1])))throw Error('Expected [sitemap, URLs, error] groups');
  const inventory=new Set(groups.flatMap(g=>g[1]).map(normalize).filter(Boolean));
  const joined=new Set([...canonicalSources,...wizardSources]);
  const families={};
  for(const url of inventory){
   const parts=new URL(url).pathname.split('/').filter(Boolean);
   const localized=/^(?:[a-z]{2}(?:-[a-z]{2,4})?)$/i.test(parts[0]||'')&&parts.length>1;
   const name=(localized?parts[1]:parts[0])||'(homepage)';
   const family=families[name.startsWith('@')?'@creator':name]??={indexed:0,linked:0};
   family.indexed++;if(joined.has(url))family.linked++;
  }
  summary.sitemap={scanned:groups.length,errors:groups.filter(g=>g[2]).length,distinctURLs:inventory.size,foundAmongExistingSources:[...joined].filter(x=>inventory.has(x)).length,exactCreditInInventory:[...exactCredit].filter(x=>inventory.has(x)).length,families};
 }
 console.log(JSON.stringify(summary,null,2));
}finally{await rm(dir,{recursive:true,force:true});}
