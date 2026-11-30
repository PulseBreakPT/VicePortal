// Conservative affected-route detection. Unknown/shared changes always run full QA.
import {spawnSync} from 'node:child_process';
import {appendFileSync} from 'node:fs';
const root='frontend/src/components/';
const local=new Map([
 [root+'portal/ComparePage.js',['compare','weapon-compare']],
 [root+'portal/ProgressPage.js',['progress','saved']],
 [root+'portal/ViceFitsPage.js',['fits']],
 [root+'portal/DirectoryPage.js',['directory']],
]);
export function classify(paths){
 if(!paths.length||paths.some(p=>!local.has(p)))return 'full';
 return [...new Set(['home','404',...paths.flatMap(p=>local.get(p))])].join(',');
}
if(process.argv[2]==='--self-test'){
 const assert=(await import('node:assert/strict')).default;
 assert.equal(classify([]),'full');
 assert.equal(classify([root+'portal/ComparePage.js']),'home,404,compare,weapon-compare');
 assert.equal(classify([root+'portal/ProgressPage.js',root+'portal/DirectoryPage.js']),'home,404,progress,saved,directory');
 assert.equal(classify([root+'portal/ComparePage.js','frontend/src/App.js']),'full');
 assert.equal(classify(['frontend/src/EditorialV3.css']),'full');
 assert.equal(classify(['frontend/src/data/portal.js']),'full');
 console.log('Affected-route policy checks passed.');
}else{
 let selection='full';
 const base=process.env.QA_BASE_SHA;
 if(process.env.GITHUB_EVENT_NAME==='pull_request'&&/^[a-f0-9]{40}$/.test(base||'')){
  const fetch=spawnSync('git',['fetch','--no-tags','--depth=1','origin',base],{stdio:'inherit'});
  if(fetch.status===0){
   const diff=spawnSync('git',['diff','--name-only','--no-renames','-z',base,'HEAD','--'],{encoding:'utf8'});
   if(diff.status===0)selection=classify(diff.stdout.split('\0').filter(Boolean));
  }
 }
 console.log('Browser QA selection:',selection);
 if(process.env.GITHUB_OUTPUT)appendFileSync(process.env.GITHUB_OUTPUT,'routes='+selection+'\n');
}
