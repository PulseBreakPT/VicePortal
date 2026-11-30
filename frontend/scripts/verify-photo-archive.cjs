const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {chromium}=require('playwright');
const {availableParallelism}=require('node:os');
// Check rendered card positions rather than CSS track counts alone.
async function verifyPhotoArchive(browser,url,out){
 const results=[];
 const widths=[320,390,430,768,1440];
 const verifyWidth=async width=>{
  const columns=width>=768?3:2;
  const context=await browser.newContext({viewport:{width,height:900},isMobile:width<768,hasTouch:width<768,deviceScaleFactor:1,reducedMotion:'no-preference'});
  try{
   const page=await context.newPage();
   await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
   const explore=page.getByTestId('quick-destinations');
   await explore.waitFor({state:'visible',timeout:30000});
   const cards=explore.locator('a.quick-photo-card');
   assert.equal(await cards.count(),6,'Explore More must contain six photo cards');
   const exploreImages=[];
   for(let i=0;i<6;i++){
    const card=cards.nth(i);
    await card.scrollIntoViewIfNeeded();
    const img=card.locator('img.quick-card-photo');
    await img.evaluate(el=>el.decode());
    const info=await img.evaluate(el=>{
     const r=el.getBoundingClientRect(),style=getComputedStyle(el);
     return {src:el.currentSrc,naturalWidth:el.naturalWidth,naturalHeight:el.naturalHeight,width:r.width,height:r.height,visible:style.visibility==='visible'&&style.display!=='none'&&Number(style.opacity)>0,title:el.parentElement.textContent.trim()};
    });
    assert.ok(info.naturalWidth>0&&info.naturalHeight>0&&info.width>0&&info.height>0&&info.visible,'Missing Explore More image at '+width+': '+info.title);
    const asset=new URL(info.src);
    assert.equal(asset.origin,new URL(url).origin,'Explore More must use same-origin images');
    assert.ok(asset.pathname.includes('/images/')&&asset.pathname.endsWith('.webp'));
    exploreImages.push(info);
   }
   assert.equal(new Set(exploreImages.map(i=>i.src)).size,6,'Explore More image duplication');
   await explore.screenshot({path:out+'/explore-more-'+width+'.png',animations:'disabled',timeout:30000});
   const grid=page.getByTestId('photo-archive-grid');
   await grid.waitFor({state:'visible',timeout:30000});
   await grid.scrollIntoViewIfNeeded();
   const check=async expected=>{
    const layout=await grid.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,display:getComputedStyle(el).display,items:[...el.children].map(c=>({x:c.offsetLeft,y:c.offsetTop,w:c.offsetWidth,h:c.offsetHeight,opacity:getComputedStyle(c).opacity}))}));
    assert.equal(layout.display,'grid');
    assert.equal(layout.items.length,expected);
    assert.ok(layout.scrollWidth<=layout.width+2,'gallery overflows at '+width);
    layout.items.forEach((card,i)=>{
      assert.ok(card.w>0&&card.h>0&&card.opacity==='1','hidden card');
      const first=layout.items[Math.floor(i/columns)*columns];
      assert.ok(Math.abs(first.y-card.y)<=2,'cards must share a row at '+width);
      if(i%columns)assert.ok(card.x>layout.items[i-1].x+layout.items[i-1].w,'cards not side by side at '+width);
      if(i>=columns&&i%columns===0)assert.ok(card.y>layout.items[i-columns].y+layout.items[i-columns].h,'next row overlaps at '+width);
    });
    return layout;
   };
   const layout=await check(6);
   assert.match(await page.getByTestId('gallery-heading').textContent(),/official screenshots/i);
   await grid.screenshot({path:out+'/photo-archive-'+width+'.png',animations:'disabled',timeout:30000});
   await page.getByTestId('gallery-filter-the-city').click();
   const filtered=await grid.locator(':scope > *').count();
   assert.ok(filtered>0&&filtered<6,'filter did not change results');
   await check(filtered);
   await page.getByTestId('gallery-filter-all-frames').click();
   await check(6);
   const regions=page.getByTestId('region-grid');
   await regions.scrollIntoViewIfNeeded();
   const checkRegions=async expected=>{
    const data=await regions.evaluate(el=>({width:el.clientWidth,scrollWidth:el.scrollWidth,items:[...el.children].map(c=>({x:c.offsetLeft,y:c.offsetTop,w:c.offsetWidth,h:c.offsetHeight,column:getComputedStyle(c).gridColumnStart}))}));
    assert.equal(data.items.length,expected);
    assert.ok(data.scrollWidth<=data.width+2,'region grid overflows at '+width);
    data.items.forEach((card,i)=>{
      const first=data.items[Math.floor(i/columns)*columns];
      assert.ok(card.w>0&&card.h>0,'empty region card');
      assert.ok(Math.abs(first.y-card.y)<=2,'region cards must share a row at '+width);
      if(i%columns)assert.ok(card.x>data.items[i-1].x+data.items[i-1].w,'region cards are not side by side at '+width);
      if(i>=columns&&i%columns===0)assert.ok(card.y>data.items[i-columns].y+data.items[i-columns].h,'region rows overlap at '+width);
    });
    return data;
   };
   const regionLayout=await checkRegions(6);
   await regions.screenshot({path:out+'/region-archive-'+width+'.png',animations:'disabled',timeout:30000});
   await page.getByTestId('regions-filter-city-life').click();
   await checkRegions(3);
   await page.getByTestId('regions-filter-the-wilds').click();
   await checkRegions(2);
   await page.getByTestId('regions-filter-all-regions').click();
   await checkRegions(6);
   return {width,columns,layout,regionLayout,exploreImages};
  }finally{await context.close();}
 };
 const workers=availableParallelism()>=4&&process.env.VICE_QA_SERIAL!=='1'?2:1;
 for(let i=0;i<widths.length;i+=workers){
  const batch=await Promise.allSettled(widths.slice(i,i+workers).map(verifyWidth));
  for(const result of batch)if(result.status==='fulfilled')results.push(result.value);
  await fs.writeFile(out+'/photo-archive-report.json',JSON.stringify(results,null,2));
  const failures=batch.filter(result=>result.status==='rejected');
  if(failures.length)throw new AggregateError(failures.map(result=>result.reason),'Photo archive QA failed');
 }
 await fs.writeFile(out+'/photo-archive-report.json',JSON.stringify(results,null,2));
 console.log('Photo and region archive positions verified at 320, 390, 430, 768 and 1440px');
}
module.exports={verifyPhotoArchive};
if(require.main===module){
 (async()=>{const out=process.env.QA_OUTPUT||'visual-qa';await fs.mkdir(out,{recursive:true});const browser=await chromium.launch({headless:true});try{await verifyPhotoArchive(browser,process.env.PAGES_URL,out)}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
}
