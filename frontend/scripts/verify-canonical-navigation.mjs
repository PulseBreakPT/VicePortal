import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {canonicalPaths,navigationGroups,routePlan,legacyDestination,scopeFor,scopesFor} from '../src/data/canonicalNavigation.mjs';
import {MASTER,masterSlug} from '../src/data/masterArchive.mjs';
import {trophySectionAliases} from '../src/data/trophyResearch.mjs';
const source=await readFile(new URL('../src/data/sections.js',import.meta.url),'utf8');
const legacy=[...source.matchAll(/^\s*\['([^']+)','([^']+)'/gm)].map(m=>m[1]);
const archive=['archive',...MASTER.flatMap(g=>['archive/'+g.id,...g.subcategories.map(s=>'archive/'+g.id+'/'+masterSlug(s))])].filter(id=>!trophySectionAliases.includes('/'+id));
const ids=['','directory',...legacy,...archive];
const sections=ids.map(id=>({id,path:'/'+id}));
assert.equal(ids.length,623);
assert.equal(new Set(ids).size,623);
assert.equal(canonicalPaths.length,40);
assert.equal(new Set(canonicalPaths).size,40);
assert.equal(navigationGroups.length,10);
let redirects=0;
for(const id of ids){
 const plan=routePlan(id);assert.ok(plan,'Missing migration: '+id);
 assert.ok(canonicalPaths.includes(plan.path),'Invalid destination: '+id);
 if(!plan.view){assert.equal(plan.path,'/'+id);assert.equal(legacyDestination(id),null);continue;}
 redirects++;
 const url=new URL(legacyDestination(id,'?q=preserve&scope=old','#entry-legacy'), 'https://example.test');
 assert.equal(url.pathname,plan.path);
 assert.equal(url.searchParams.get('q'),'preserve');
 assert.equal(url.searchParams.get('scope'),id);
 assert.equal(url.hash,'#entry-legacy');
 assert.equal(scopeFor(url.pathname,url.search,sections)?.id,id);
 assert.ok(scopesFor(url.pathname,sections).some(s=>s.id===id));
}
assert.equal(redirects,583);
assert.equal(scopeFor('/vehicles','?scope=archive/weapons/pistols',sections),null);
assert.equal(routePlan('archive/criminal-underworld/safes').path,'/archive/secrets');
assert.equal(routePlan('archive/environment/weather').path,'/mechanics');
assert.equal(routePlan('archive/progression/challenges').path,'/challenges');
assert.equal(routePlan('archive/story/timeline').path,'/story/timeline');
for(const [id,path] of Object.entries({'archive/organizations/police-departments':'/mechanics','archive/organizations/companies':'/brands','archive/organizations/record-labels':'/radio','archive/criminal-underworld':'/activities','archive/criminal-underworld/bank-robberies':'/activities','archive/criminal-underworld/hideouts':'/properties','archive/criminal-underworld/gang-territories':'/locations','archive/vehicles/manufacturers':'/brands','archive/weapons/attachments':'/archive/equipment','archive/culture/in-world-games':'/activities'}))assert.equal(routePlan(id).path,path,id);
console.log('Canonical route verification passed: 623 unique routes; 40 destinations; 583 legacy redirects; query and anchor preservation.');
