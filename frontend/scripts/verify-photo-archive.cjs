const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium}=require('playwright');
const {availableParallelism}=require('node:os');
// The former homepage photo/region shelves are now dedicated destinations.
// Audit the compact homepage geometry and retained photographs at the same five widths.
async function verifyPhotoArchive(browser,url,out){
 const results=[];
 const widths=[320,390,430,768,1440];
 const verifyWidth=async width=>{
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<768,hasTouch:width<768,deviceScaleFactor:1,reducedMotion:'reduce'});
  try{
   const page=await context.newPage();
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
   const directory=page.getByTestId('compact-directory');
   await directory.waitFor({state:'visible',timeout:30000});
   const quick=directory.locator('.ultra-quick-link');
   assert.deepEqual(await quick.allTextContents(),['Cheats','Vehicles','Missions','Secrets','Characters','Money']);
   const group=page.getByTestId('compact-groups');
   assert.equal(await group.locator('details').count(),7);
   assert.equal(await group.locator('details[open]').count(),0);
   for(let i=0;i<7;i++){
    const details=page.getByTestId('compact-group-'+i);
    await details.locator('summary').click();
    assert.equal(await group.locator('details[open]').count(),1);
    assert.ok(await details.locator('a').first().isVisible());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'Expanded directory overflow '+width);
   }
   await page.getByTestId('compact-group-6').locator('summary').click();
   await directory.screenshot({path:out+'/compact-directory-'+width+'.png',animations:'disabled',timeout:30000});
   const portraits=page.locator('main .character-card');
   assert.equal(await portraits.count(),2);
   const portraitGeometry=[];
   for(let i=0;i<2;i++){
    const card=portraits.nth(i);await card.scrollIntoViewIfNeeded();
    const img=card.locator('img');await img.evaluate(el=>el.decode());
    const info=await card.evaluate(el=>{const r=el.getBoundingClientRect();const im=el.querySelector('img');return {x:r.x,y:r.y,w:r.width,h:r.height,src:im.currentSrc,loaded:im.naturalWidth>0}});
    assert.ok(info.loaded&&info.w>0&&info.h>0&&info.x>=-2&&info.x+info.w<=width+2,'Portrait geometry '+width);
    portraitGeometry.push(info);
   }
   assert.ok(portraitGeometry[1].x>portraitGeometry[0].x&&Math.abs(portraitGeometry[1].y-portraitGeometry[0].y)<3,'Portraits side by side');
   assert.equal(new Set(portraitGeometry.map(x=>x.src)).size,2,'Distinct protagonists');
   await page.getByTestId('characters-section').screenshot({path:out+'/protagonists-'+width+'.png',animations:'disabled',timeout:30000});
   const map=page.getByTestId('home-map-card');await map.scrollIntoViewIfNeeded();await map.locator('img').evaluate(im=>im.decode());
   assert.equal(await page.locator('main a[href$="/map"]').count(),1);
   assert.equal(await page.locator('footer a[href$="/map"]').count(),1);
   assert.equal(await page.locator('main').evaluate(el=>el.lastElementChild.dataset.testid),'home-statistics-section');
   const stats=page.getByTestId('home-statistics-section');assert.equal(await stats.evaluate(el=>el.previousElementSibling.dataset.testid),'home-map-section');
   await stats.scrollIntoViewIfNeeded();assert.equal(await stats.locator('[data-stat-id]').count(),13);
   await page.getByTestId('statistics-expand').click();await page.getByTestId('statistics-group-0').locator('summary').click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'Statistics overflow '+width);
   await page.getByTestId('statistics-expand').click();await stats.screenshot({path:out+'/statistics-'+width+'.png',animations:'disabled',timeout:30000});
   assert.equal(await page.locator('main [data-card="feature"]').count(),3);
   await map.screenshot({path:out+'/map-'+width+'.png',animations:'disabled',timeout:30000});
   return {width,portraitGeometry,quickLinks:6,groups:7,mapCount:1};
  }finally{await context.close();}
 };
 const workers=availableParallelism()>=4&&process.env.VICE_QA_SERIAL!=='1'?2:1;
 for(let i=0;i<widths.length;i+=workers){
  const batch=await Promise.allSettled(widths.slice(i,i+workers).map(verifyWidth));
  for(const result of batch)if(result.status==='fulfilled')results.push(result.value);
  await fs.writeFile(out+'/photo-archive-report.json',JSON.stringify(results,null,2));
  const failures=batch.filter(result=>result.status==='rejected');
  if(failures.length)throw new AggregateError(failures.map(result=>result.reason),'Compact homepage QA failed');
 }
 console.log('Compact directory, protagonists and Map verified at 320, 390, 430, 768 and 1440px');
}
module.exports={verifyPhotoArchive};
if(require.main===module){
 (async()=>{const out=process.env.QA_OUTPUT||'visual-qa';await fs.mkdir(out,{recursive:true});const browser=await chromium.launch({headless:true});try{await verifyPhotoArchive(browser,process.env.PAGES_URL,out)}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1;});
}
