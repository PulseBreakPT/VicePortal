const assert=require('node:assert/strict');
async function verifyTownResponsive(browser,base){
 for(const [width,height] of [[320,740],[390,844],[768,1024],[980,850],[1440,900]]){
  const context=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',isMobile:width<600,hasTouch:width<980});
  try{
   const p=await context.newPage();const visit=async path=>p.goto(base+path,{waitUntil:'domcontentloaded'});
   const noOverflow=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'Horizontal overflow at '+width+'px on '+p.url());
   await visit('vehicles');
   await p.getByTestId('catalog-results').waitFor();
   const section=p.getByTestId('town-section-tabs');
   await section.waitFor();
   await noOverflow();
   if(width<=760){
    await section.locator('summary').click();
    assert.ok(await section.getByRole('link',{name:'Weapons',exact:true}).isVisible());
    await section.locator('summary').click();
   }
   if(width>980){
    const garage=p.getByTestId('masthead-navigation').getByRole('button',{name:'Garage'});
    await garage.focus();
    await garage.press('Enter');
    const panel=p.getByTestId('masthead-panel');
    await panel.waitFor();
    assert.ok(await panel.getByRole('link',{name:'Weapons',exact:true}).isVisible());
    await p.keyboard.press('Escape');
    await panel.waitFor({state:'hidden'});
    assert.ok(await garage.evaluate(el=>document.activeElement===el),'Focus returns to the masthead button');
   }else assert.ok(await p.getByTestId('floating-navigation').isVisible(),'Mobile/tablet navigation remains available');
   const vehicle=p.locator('article[data-record-kind="Vehicle"] .adaptive-row-title').first();
   if(await vehicle.count()){
    const href=await vehicle.getAttribute('href');
    await visit(href.replace(/^.*\/VicePortal\//,''));
    await p.getByTestId('dossier-page').waitFor();
    await noOverflow();
    const group=p.getByTestId('dossier-grouped-sections');
    if(await group.count()){
     assert.match(await group.locator('summary').innerText(),/Vehicle details/);
     assert.ok(await group.evaluate(el=>[...el.parentElement.children].filter(x=>x.dataset.dossierSection==='performance').every(performance=>performance.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)));
    }
   }
   await visit('characters/jason-duval');
   const group=p.getByTestId('dossier-grouped-sections');
   await group.waitFor();
   assert.match(await group.locator('summary').innerText(),/Character details/);
   assert.ok(await group.evaluate(el=>el.previousElementSibling?.dataset.dossierSection==='overview'),'Character group follows Biography');
   if(width===390||width===1440){
    const jump=p.getByTestId('adaptive-section-nav').locator('a[href^="#"]').filter({hasNotText:/^Biography$|^References$|^Catalogue links$|^Related$/}).first();
    await jump.click();
    assert.equal(await group.getAttribute('open'),'','Jump to grouped section opens disclosure');
   }
   await noOverflow();
  }finally{await context.close();}
 }
 console.log('Town responsive navigation, inventory and dossiers: five viewport widths verified');
}
module.exports={verifyTownResponsive};
if(require.main===module){
 (async()=>{const {chromium}=require('playwright');const b=await chromium.launch({headless:true});try{await verifyTownResponsive(b,process.env.PAGES_URL);}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
}
