import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {githubSources,rawFile,normalizeGitHubData} from '../src/data/githubDataV3.mjs';
const root=new URL('../src/data/',import.meta.url),raw={},report=[];
async function get(p,path){
 const res=await fetch(rawFile(p,path),{signal:AbortSignal.timeout(60000),headers:{'User-Agent':'VicePortal/3 licensed data importer'}});
 if(!res.ok)throw Error(p+'/'+path+' HTTP '+res.status);
 const bytes=await res.text();if(!bytes||bytes.length>25*1024*1024)throw Error('Empty or oversized '+path);return bytes;
}
const tasks=Object.entries(githubSources).flatMap(([p,s])=>Object.entries(s.files).map(([k,path])=>[p,k,path]));
for(let i=0;i<tasks.length;i+=4)await Promise.all(tasks.slice(i,i+4).map(async ([p,k,path])=>{
 const text=await get(p,path);raw[k]=path.endsWith('.json')?JSON.parse(text):text;report.push({provider:p,key:k,bytes:text.length,commit:githubSources[p].sha});
}));
const data=normalizeGitHubData(raw);
for(const [k,min] of Object.entries({locations:1000,places:1000,landmarks:4500,cheats:61,missions:80,tracks:500,stations:20})){
 if(data[k].length<min)throw Error('Unexpectedly incomplete '+k+': '+data[k].length);
}
const dest=new URL('githubDataV3.json',root),tmp=new URL('githubDataV3.tmp.json',root);
await writeFile(tmp,JSON.stringify(data)+'\n');await rename(tmp,dest);
await writeFile(new URL('githubDataV3ImportReport.json',root),JSON.stringify({files:report,rows:Object.fromEntries(Object.entries(data).filter(([,v])=>Array.isArray(v)).map(([k,v])=>[k,v.length]))},null,2)+'\n');
const notices=new URL('../public/open-data/github-v3/',import.meta.url);await mkdir(notices,{recursive:true});
for(const [p,s] of Object.entries(githubSources)){await writeFile(new URL(p+'-LICENSE.txt',notices),await get(p,s.notice));}
await writeFile(new URL('radio-THIRD-PARTY-LICENSES.txt',notices),await get('radio','third_party/LICENSES.md'));
await writeFile(new URL('README.txt',notices),Object.values(githubSources).map(s=>s.credit+' | '+s.license+' | https://github.com/'+s.repo+'/tree/'+s.sha).join('\n')+'\nSelected metadata adapted for dossier identity reconciliation; no third-party screenshots, prose, or game archives copied. Coordinate systems are labelled separately.\n');
console.log('GITHUB_V3_IMPORT '+JSON.stringify(Object.fromEntries(Object.entries(data).filter(([,v])=>Array.isArray(v)).map(([k,v])=>[k,v.length]))));
