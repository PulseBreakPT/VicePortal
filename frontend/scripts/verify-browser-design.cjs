const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const {availableParallelism}=require('node:os');
const root=path.resolve(__dirname,'../build');
const out=path.resolve(__dirname,'../visual-qa');
const base='/VicePortal/';
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2'};
const server=http.createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!pathname.startsWith(base)){res.writeHead(404);res.end();return;}
  let file=path.resolve(root,pathname.slice(base.length)||'index.html');
  if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
  let status=200;
  try{if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');await fs.access(file);}
  catch{if(path.extname(file)){res.writeHead(404);res.end();return;}file=path.join(root,'404.html');status=404;}
  const bytes=await fs.readFile(file);res.writeHead(status,{'content-type':types[path.extname(file)]||'application/octet-stream'});res.end(bytes);
 }catch(e){res.writeHead(500);res.end(String(e));}
});
const routes=[
 ['', 'hero-heading','home'],['characters','page-title','characters'],['characters/jason-duval','detail-title','character-dossier'],
 ['vehicles','page-title','vehicles'],['vehicles/vehicle-cheetah-classic','detail-title','vehicle-dossier'],['media','page-title','media'],['collectibles','page-title','collectibles'],['trophies','page-title','trophies'],['challenges','page-title','challenges'],['missions','page-title','missions'],['locations','page-title','locations'],['properties','page-title','properties'],['properties/mcclane-garage','detail-title','property-map-only'],['locations/gtatown-locations-garage-persistence-road-garage-1a1vs2e','detail-title','property-purchasable'],['locations/gtatown-locations-garage-del-rio-boulevard-garage-vanessas-qnq000','detail-title','property-spoiler'],['activities','page-title','activities'],['weapons','page-title','weapons'],['regions','page-title','regions'],
 ["radio","page-title","radio"],["radio/station/afrobank-fm","radio-station-detail","radio-station"],["radio/station/vcrr","radio-station-detail","radio-vcrr"],["radio/station/the-album","radio-station-detail","radio-album"],["archive/appearance","page-title","archive-appearance"],["news","page-title","news"],["news/features","page-title","news-features"],["archive/gameplay","page-title","archive-gameplay"],["archive/world/regions","page-title","archive-world-regions"],["archive/collections/1010-murals","page-title","archive-collections-1010-murals"],
 ['vehicles/vehicle-67-vapid-dominator-buggy','detail-title','performance-dossier'],['weapons/weapon-38','detail-title','weapon-dossier'],['animals/master-animal-american-alligator','detail-title','wildlife-dossier'],['archive/organizations/gangs/gtatown-extra-organization-kingfishers-xyj4ld','detail-title','faction-dossier'],['archive/racing/competitions/gtatown-extra-race-programme-boone-speedway-racing-programme-1cx4r7h','detail-title','activity-dossier'],['videos/trailer-2','detail-title','media-dossier'],
 ['map','fullscreen-map','map'],['compare','compare-select-0','compare'],['weapons/compare','compare-select-0','weapon-compare'],['progress','progress-summary','progress'],
 ['saved','page-title','saved'],['guides/fits','vice-fits','fits'],
 ['guides/cheats','cheats-index','cheats'],['guides/cheats/xbox','cheats-index','cheats-xbox'],['guides/cheats/playstation','cheats-index','cheats-ps5'],['archive/cheats','cheats-index','archive-cheats'],['guides/faq','faq-list','faq'],['experience','experience-title','experience'],['visual-qa-invalid-route','not-found','404']
];
const requestedRoutes=process.env.VICE_QA_ROUTES||'full';
const routeNames=requestedRoutes.split(',');
const selective=requestedRoutes!=='full'&&routeNames.every(name=>routes.some(route=>route[2]===name));
const selectedRoutes=selective?routes.filter(route=>routeNames.includes(route[2])):routes;
if(!selectedRoutes.length)throw Error('No browser routes selected');
console.log('Route verification:',selectedRoutes.map(route=>route[2]).join(', '));
(async()=>{
 await fs.mkdir(out,{recursive:true});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;const report=[];
 try{
  browser=await chromium.launch({headless:true});
  const viewports=[['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]];
  const verifyViewport=async([size,viewport])=>{
   const context=await browser.newContext({viewport,reducedMotion:'reduce',isMobile:size==='mobile',hasTouch:size==='mobile',deviceScaleFactor:1});
   const viewportReport=[];
   try{
   const page=await context.newPage();
   // Stub third-party frames for deterministic layout QA; live provider availability is not asserted.
   await page.route('https://mapgenie.io/grand-theft-auto-6/maps/leonida?embed=light',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body>MapGenie test frame</body></html>'}));
   await page.route('https://exploregta6.com/embed',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body>Map provider test frame</body></html>'}));
   await page.route('https://www.ign.com/maps/gta-6/leonida',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><body>IGN test frame</body></html>'}));const errors=[];page.on('pageerror',e=>errors.push(e.message));
   for(const [route,marker,name] of selectedRoutes){
    errors.length=0;
    const response=await page.goto('http://127.0.0.1:'+server.address().port+base+route,{waitUntil:'domcontentloaded',timeout:45000});
    assert.equal(response?.status(),name==='404'?404:200,'Unexpected status for /'+route);
    await page.getByTestId(marker).first().waitFor({state:'visible',timeout:30000});
    await page.locator('.atlas-app.va-architecture').waitFor();
    const rootDesign=await page.locator('.atlas-app').evaluate(el=>{
      const root=getComputedStyle(document.documentElement),app=getComputedStyle(el);
      const token=(style,key)=>style.getPropertyValue(key).trim();
      return {ink:token(root,'--atlas-ink'),paper:token(root,'--atlas-paper'),accent:token(root,'--atlas-rose'),touch:token(root,'--atlas-touch'),appInk:token(app,'--uc-night'),appAccent:token(app,'--uc-rose'),font:token(app,'--va-display')};
    });
    assert.equal(rootDesign.ink,'#121421',name+' canonical ink');
    assert.equal(rootDesign.paper,'#fff6c9',name+' canonical paper');
    assert.equal(rootDesign.accent,'#ffafc5',name+' canonical accent');
    assert.equal(rootDesign.touch,'44px');
    assert.equal(rootDesign.appInk,rootDesign.ink,name+' inherits root ink');
    assert.equal(rootDesign.appAccent,rootDesign.accent,name+' inherits root accent');
    assert.match(rootDesign.font,/Vice Display/,name+' inherits display family');
    const routeLayout=await page.locator('.atlas-app').getAttribute('data-route-layout');
    assert.equal(await page.locator('.atlas-app').getAttribute('data-atlas-area')==='home',name==='home','home-only rules must not leak into other routes');
    assert.ok(['home','experience','collection','record','directory','state'].includes(routeLayout),'route layout missing');
    if(['characters','vehicles','weapons','regions'].includes(name)){const hero=page.getByTestId('page-hero');assert.equal(await hero.evaluate(el=>getComputedStyle(el).borderTopLeftRadius),'0px',name+' must use full-bleed chapter');}
    if(['characters','vehicles','weapons','regions'].includes(name)){const card=page.locator('.portal-card').first();if(await card.count()){for(const selector of ['.portal-card-copy>p','.portal-card-copy>.record-status','.portal-card-image>span']){const el=card.locator(selector).first();if(await el.count())assert.equal(await el.evaluate(n=>getComputedStyle(n).display),'none',selector+' catalogue subtitle');}}}
    if(['characters','vehicles','weapons','regions'].includes(name)){
      assert.equal(await page.locator('.portal-card .save-button').count(),0,'catalogue card save button');
      assert.equal(await page.getByTestId('page-kicker').evaluate(el=>getComputedStyle(el).display),'none','decorative hero overline');
    }
    if(name==='character-dossier'){await page.locator('.va-dossier-opening').waitFor();assert.equal(await page.getByTestId('dossier-page').getAttribute('data-adaptive-profile'),'character');assert.equal(await page.getByTestId('adaptive-section-nav').count(),1);const related=page.locator('.record-related .portal-card').first();if(await related.count())assert.ok(await related.evaluate(el=>el.getBoundingClientRect().height>150),'related card artwork must not collapse');}
    if(name==='media'){
      assert.equal(await page.locator('.atlas-app').getAttribute('data-editorial-theme'),'media');
      const sheet=page.getByTestId('media-contact-sheet');
      const covers=sheet.getByRole('link');
      assert.equal(await covers.count(),5);
      assert.ok(await page.getByTestId('catalog-results').isVisible(),'Existing media index stays usable');
      for(const width of [viewport.width,size==='mobile'?320:768]){
        await page.setViewportSize({width,height:viewport.height});
        assert.ok(await sheet.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'Media contact sheet fits '+width+'px');
        const lead=await covers.first().boundingBox(),other=await covers.nth(1).boundingBox();
        assert.ok(lead.width>other.width,'Lead frame is visually distinct');
        assert.equal(lead.y===other.y,width>720,'Lead frame stacks on narrow screens');
      }
      await page.setViewportSize(viewport);
      for(const cover of await covers.all()){
        await cover.scrollIntoViewIfNeeded();
        await cover.locator('img').evaluate(img=>img.decode());
        assert.ok(await cover.locator('img').evaluate(img=>img.naturalWidth>0));
      }
      await covers.first().focus();
      await page.keyboard.press('Enter');
      await page.waitForURL(/scope=screenshots/);
      await sheet.waitFor({state:'detached'});
      await page.getByRole('heading',{name:'Screenshots',exact:true,level:1}).waitFor();
      await page.goBack();await sheet.waitFor();
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    const templateNames={'vehicle-dossier':'vehicle','performance-dossier':'vehicle','weapon-dossier':'weapon','character-dossier':'character','property-map-only':'property','property-purchasable':'property','wildlife-dossier':'wildlife','faction-dossier':'faction','activity-dossier':'activity','media-dossier':'media'};
    if(templateNames[name]){
      const dossier=page.getByTestId('dossier-page');
      assert.equal(await dossier.getAttribute('data-detail-template'),templateNames[name],name);
      const chapter=dossier.locator('.record-reading-section:visible').first();
      await chapter.waitFor();
      assert.equal(await chapter.locator('.fieldguide-chapter-icon').isVisible(),true,name+' chapter icon');
      await page.setViewportSize({width:size==='mobile'?320:768,height:viewport.height});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),name+' dossier fits narrow screen');
      await page.setViewportSize(viewport);
      assert.equal(await dossier.locator('.entity-link[href*="/missions/"]').count(),0,'Mission references do not open mission fiches');
      if(name==='performance-dossier'){
        const performance=dossier.locator('[data-chapter-style="performance"]');
        assert.equal(await performance.isVisible(),true,'Performance remains outside the details disclosure');
        assert.ok(await performance.getByRole('meter').count()>0,'Documented ratings retain accessible meters');
        assert.match(await performance.evaluate(n=>getComputedStyle(n).backgroundImage),/oklch/);
        const grouped=dossier.getByTestId('dossier-grouped-sections');
        assert.equal(await grouped.getAttribute('open'),null);
        const firstGroup=await grouped.locator('section').first().getAttribute('id');
        await dossier.getByRole('navigation',{name:'On this page'}).locator('a[href="#'+firstGroup+'"]').click();
        assert.equal(await grouped.getAttribute('open'),'');
      }
      if(name==='property-map-only'){
        const map=dossier.getByTestId('detail-map-reference');
        assert.equal(await map.getAttribute('data-map-scope'),'category');
        assert.match(await map.innerText(),/not an individual pin/);
      }
    }
    if(name==='vehicle-dossier'){
      const copy=page.locator('.record-heading-copy'),stage=page.getByTestId('detail-stage');
      const share=page.getByTestId('detail-share');
      for(const width of [viewport.width,size==='mobile'?320:768]){
        await page.setViewportSize({width,height:viewport.height});
        const geom=await copy.evaluate(el=>{const box=el.getBoundingClientRect();return {x:box.x,text:getComputedStyle(el).textAlign};});
        assert.ok(['start','left'].includes(geom.text));
        assert.ok(Math.abs((await stage.boundingBox()).x-geom.x)<2,'Title and display bay align');
        assert.ok((await share.boundingBox()).height>=44,'Share remains a touch target');
        await share.focus();assert.ok(await share.evaluate(el=>el===document.activeElement));
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'Vehicle dossier fits '+width+'px');
      }
      await page.setViewportSize(viewport);await page.evaluate(()=>window.scrollTo(0,0));
    }
    if(name==='vehicles'){
      const jump=page.getByTestId('browse-vehicles');
      const heading=page.getByRole('heading',{name:'Vehicle catalogue',exact:true});
      const result=page.getByTestId('catalog-results');
      assert.equal(await page.getByTestId('page-meta').count(),0,'Vehicle catalogue should not display a conflicting hero count');
      const resultTotal=Number(await result.getAttribute('data-result-count'));
      assert.ok(resultTotal>0);
      assert.match(await page.getByTestId('catalog-count').innerText(),new RegExp('^'+resultTotal+' entries$'));
      for(const width of [viewport.width,size==='mobile'?320:768]){
        await page.setViewportSize({width,height:viewport.height});
        await jump.scrollIntoViewIfNeeded();
        await jump.focus();await page.keyboard.press('Enter');
        await page.waitForFunction(()=>document.activeElement?.id==='vehicle-catalogue-heading');
        assert.ok(await heading.evaluate(el=>{const box=el.getBoundingClientRect();return box.top>=0&&box.bottom<window.innerHeight;}),'Vehicle catalogue heading comes into view');
        await page.keyboard.press('Tab');
        assert.equal(await page.getByTestId('catalog-filter').evaluate(el=>document.activeElement===el),true);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'Vehicle jump page fits '+width+'px');
      }
      const search=page.getByTestId('catalog-filter');
      await search.fill('no-such-record-vp-browser-qa');
      await page.getByTestId('catalog-empty').waitFor();
      assert.match(await page.getByTestId('catalog-count').innerText(),/^00 entries$/);
      await search.fill('');
      await page.waitForFunction(count=>Number(document.querySelector('[data-testid="catalog-results"]')?.dataset.resultCount)===count,resultTotal);
      const quick=page.getByTestId('garage-quick-categories');
      const supers=quick.getByRole('button',{name:'Supercars'});
      const all=quick.getByRole('button',{name:'All entries'});
      await supers.focus();await page.keyboard.press('Space');
      assert.equal(await supers.getAttribute('aria-pressed'),'true');
      const filteredTotal=Number(await result.getAttribute('data-result-count'));
      assert.ok(filteredTotal>0&&filteredTotal<resultTotal,'Quick category uses the catalogue filter');
      assert.equal(await quick.locator('[aria-pressed="true"]').count(),1);
      const filterTrigger=page.getByTestId('catalog-filter-panel').getByRole('button',{name:'Filters (1)'});
      await filterTrigger.click();
      assert.equal((await page.getByTestId('catalog-group').innerText()).trim(),'Supercars');
      await page.keyboard.press('Escape');
      await all.click();
      assert.equal(await all.getAttribute('aria-pressed'),'true');
      assert.equal(Number(await result.getAttribute('data-result-count')),resultTotal);
      await page.setViewportSize(viewport);
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    if(name==='404'){
      const recovery=page.getByTestId('not-found-search');
      await recovery.click();await page.getByTestId('catalog-search-input').waitFor();
      await page.keyboard.press('Escape');
      await page.getByTestId('catalog-search-input').waitFor({state:'hidden'});
      await page.waitForFunction(()=>document.activeElement?.dataset.testid==='not-found-search');
      if(size==='mobile'){await page.setViewportSize({width:320,height:740});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'320px recovery overflow');await page.setViewportSize(viewport);}
    }
    if(name==='experience'){assert.ok(await page.locator('#rs-trailer').evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector('#rs-key-art')) & Node.DOCUMENT_POSITION_FOLLOWING)));const grid=page.getByTestId('experience-editorial-grid');assert.equal(await grid.locator('.rs-feature').count(),2);assert.equal(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),size==='desktop'?2:1,'experience photo layout');}
    assert.equal(await page.locator('.atlas-app').evaluate(el=>getComputedStyle(el).getPropertyValue('--va-cream').trim()),'#fff1dc',name+' shared cream token');
    assert.equal(await page.locator('.atlas-app').evaluate(el=>getComputedStyle(el).getPropertyValue('--uc-night').trim()),rootDesign.ink,name+' universal art direction inherits the canonical root token');
    assert.equal(await page.locator('.atlas-app').evaluate(el=>getComputedStyle(el).getPropertyValue('--ev3-paper').trim()),'#fff1dc',name+' editorial v3 token');
    if(name==='character-dossier'){const pager=page.getByTestId('editorial-record-pager');if(await pager.count()){const frame=await pager.locator('a').first().evaluate(el=>({height:el.getBoundingClientRect().height,photo:getComputedStyle(el.querySelector('img')).display}));assert.ok(frame.height>=130&&frame.photo!=='none','cinematic pager must retain imagery on mobile and desktop');}}
    const chapter=page.locator('[data-testid="page-hero"]');
    if(await chapter.count()){
      const variant=await chapter.getAttribute('data-chapter-layout');assert.match(variant,/^(feature|collection|utility)$/);
      if(variant==='utility'){const geometry=await chapter.evaluate(el=>{const img=el.querySelector('.portal-hero-image').getBoundingClientRect(),copy=el.querySelector('.portal-hero-copy').getBoundingClientRect();return {imageRight:img.right,copyLeft:copy.left,imageBottom:img.bottom,copyTop:copy.top};});assert.ok(size==='desktop'?geometry.imageRight<=geometry.copyLeft+2:geometry.imageBottom<=geometry.copyTop+2,'utility chapter art and copy must not overlap');}
    }
    if(['characters','vehicles','weapons','regions'].includes(name)){
      const sample=page.locator('.portal-grid:not(.is-list) .portal-card').first();
      if(await sample.count()){
        const cardGeometry=await sample.evaluate(el=>{const img=el.querySelector('.portal-card-image').getBoundingClientRect(),copy=el.querySelector('.portal-card-copy').getBoundingClientRect();return {imageHeight:img.height,copyTop:copy.top,imageBottom:img.bottom};});
        assert.ok(cardGeometry.imageHeight>50&&cardGeometry.copyTop>=cardGeometry.imageBottom-2,name+' editorial image and caption order');
      }
    }
    await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,3000))]));
    const editorialHeading=page.locator('main h1').first();
    const townHeading=await editorialHeading.evaluate(el=>Boolean(el.closest('.vp-pause,.portal-hero,.adaptive-catalogue-heading,.record-heading,.va-location-title')));
    assert.equal(await editorialHeading.evaluate(el=>getComputedStyle(el).textAlign.replace('start','left')),townHeading?'left':'center',name+' heading alignment');
    if(['vehicles','weapons'].includes(name))assert.equal(await page.getByTestId('catalog-results').getAttribute('data-catalogue-mode'),'hybrid',name+' defaults to illustrated rows');
    assert.equal(await page.locator('img[src*="leonida-night"],img[src*="hub-map"],.night-map').count(),0,name+' obsolete purple map');
    if(['regions','archive-appearance','news','news-features','archive-gameplay','archive-world-regions','archive-collections-1010-murals'].includes(name)){
      const results=page.getByTestId('catalog-results');
      assert.equal(await results.locator('.portal-grid').count(),1,name+' starts with one grid');
      assert.equal(await results.locator('.catalogue-group-heading').count(),0,name+' has no default category headings');
      assert.equal(await results.locator('.portal-card,.adaptive-catalogue-row,.inline-record').count(),Number(await results.getAttribute('data-result-count')),name+' shows every visible entry');
      assert.equal(await page.getByTestId('catalog-load-more').count(),0,name+' must not paginate');
      await page.getByTestId('catalog-filter-panel').locator('button').first().click();
      const grouping=page.getByRole('checkbox',{name:'Group by category'});
      assert.equal(await grouping.getAttribute('aria-checked'),'false');
      await grouping.click();
      assert.ok(await results.locator('.portal-grid').count()>1,name+' can be grouped by the user');
      await page.getByTestId('catalog-reset-filters').click();
      assert.equal(await results.locator('.portal-grid').count(),1,name+' reset restores flat grid');
      await page.keyboard.press('Escape');
    }
    if(['collectibles','challenges','missions','archive-gameplay','archive-collections-1010-murals'].includes(name)){const result=page.getByTestId('catalog-results');assert.equal(await result.getAttribute('data-catalogue-mode'),'list');assert.equal(await result.locator('img').count(),0);assert.ok(await result.locator('.adaptive-list-row,.inline-record').count()>0);assert.equal(await page.getByTestId('page-hero').count(),0);}
    if(name==='missions'){
     const rows=page.getByTestId('catalog-results').locator('[data-record-kind="Mission"]');
     assert.ok(await rows.count()>0,'Mission list displays records');
     await rows.first().locator('h3').click();
     assert.equal(new URL(page.url()).pathname.replace(/\/+$/,''),'/VicePortal/missions','Mission title stays on the list');
     assert.equal(await rows.locator('a,button,summary,[tabindex]').count(),0,'Mission records cannot open or expand');
     assert.equal(await page.getByRole('group',{name:'Collection layout'}).count(),0,'Mission list cannot be changed into links');
    }
    if(name==='trophies'){
      const index=page.getByTestId('trophies-index'),rows=index.getByTestId('trophy-row');
      assert.equal(await rows.count(),55,'all trophy records');assert.equal(await index.locator('select').count(),0,'site-only filters');
      assert.equal(await page.getByTestId('page-hero').count(),0);
      assert.equal(await index.getByRole('heading',{name:'Just Like Paradise',exact:true}).count(),0,'hidden title protected');
      await index.getByRole('button',{name:'Reveal hidden trophies'}).click();assert.equal(await index.getByRole('heading',{name:'Just Like Paradise',exact:true}).count(),1);
      const expanded=rows.first().locator('.inline-record');await expanded.locator(':scope > summary').click();assert.equal(await expanded.getAttribute('open'),'');await expanded.locator(':scope > summary').click();
      const search=index.getByRole('textbox',{name:'Search trophies'});await search.fill('Cunning Stunts');assert.equal(await rows.count(),1);
      const how=rows.first().getByText('How to unlock',{exact:true});
      await how.click();
      await rows.first().getByText(/stunt counter reaches 250/).waitFor({state:'visible'});
      const credits=rows.first().getByText('References & licensing',{exact:true});
      await credits.click();
      assert.ok(await rows.first().getByRole('link',{name:'GTA Base — guia em português'}).isVisible());
      assert.ok(await rows.first().getByRole('link',{name:'GTA Base · 100% checklist'}).isVisible());

      const anchor=await rows.first().locator('.inline-record').getAttribute('id');await page.goto('http://127.0.0.1:'+server.address().port+base+'trophies#'+anchor,{waitUntil:'domcontentloaded'});await page.locator('[id="'+anchor+'"][open]').waitFor();await search.fill('Cunning Stunts');assert.equal(await rows.count(),1);
      await rows.first().getByRole('button',{name:'Mark complete: Cunning Stunts'}).click();assert.equal(await rows.first().getByRole('button',{name:'Mark incomplete: Cunning Stunts'}).getAttribute('aria-pressed'),'true');
      await index.getByTestId('trophies-platform-xbox').click();assert.equal(await rows.first().getByRole('button',{name:'Mark complete: Cunning Stunts'}).getAttribute('aria-pressed'),'false');assert.ok((await rows.first().innerText()).includes('40G'));
      await index.getByTestId('trophies-platform-ps5').click();assert.equal(await rows.first().getByRole('button',{name:'Mark incomplete: Cunning Stunts'}).getAttribute('aria-pressed'),'true');
      await search.fill('');await index.getByTestId('trophy-grade').click();await page.getByRole('option',{name:'Gold',exact:true}).click();assert.equal(await rows.count(),2);await index.getByTestId('trophy-grade').click();await page.getByRole('option',{name:'All grades',exact:true}).click();
      await index.getByRole('button',{name:'Hide spoilers'}).click();assert.equal(await rows.count(),55);
      await rows.filter({hasText:'Cunning Stunts'}).getByRole('button',{name:'Mark incomplete: Cunning Stunts'}).click();
      for(const legacy of ['archive/progression/trophies','archive/progression/achievements','progress/trophies','trophies-and-achievements']){
        await page.goto('http://127.0.0.1:'+server.address().port+base+legacy,{waitUntil:'domcontentloaded'});await page.getByTestId('trophies-index').waitFor();
        assert.equal(new URL(page.url()).pathname,base+'trophies','legacy trophy route redirect');assert.equal(await page.getByTestId('trophy-row').count(),55);
      }
      if(size==='mobile'){await page.setViewportSize({width:320,height:740});const width=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));assert.ok(width.s<=width.w+2,'320px trophy overflow');await page.setViewportSize(viewport);}
    }
    if(name==='properties'){
      const results=page.getByTestId('catalog-results');
      assert.equal(await results.getAttribute('data-result-count'),'26');
      await page.getByTestId('catalog-filter').fill('McClane');
      assert.equal(await results.getAttribute('data-result-count'),'1');
      assert.equal(await results.getByRole('link',{name:/McClane Garage/}).first().getAttribute('href'),base+'properties/mcclane-garage');
      await page.getByTestId('catalog-filter').fill('');
    }
    if(['property-map-only','property-purchasable','property-spoiler'].includes(name)){
      const dossier=page.getByTestId('dossier-page');
      const reference=dossier.locator('summary').filter({hasText:'References & licensing'});
      await reference.click();
      assert.equal(new URL(await dossier.getByTestId('detail-official-source').getAttribute('href')).hostname,'www.gtabase.com');
      await reference.click();
      if(name==='property-purchasable')assert.ok((await dossier.innerText()).includes('$9,500'));
      if(name==='property-map-only')assert.equal(await dossier.getByText('Vehicle capacity',{exact:true}).count(),0);
      if(name==='property-spoiler'){
        assert.equal(await dossier.getByText('92665',{exact:true}).count(),0);
        await page.evaluate(()=>localStorage.setItem('vice-atlas-spoilers','true'));
        await page.reload({waitUntil:'domcontentloaded'});
        await dossier.getByText('92665',{exact:true}).waitFor();
        await page.evaluate(()=>localStorage.removeItem('vice-atlas-spoilers'));
        await page.reload({waitUntil:'domcontentloaded'});
        await dossier.waitFor();
      }
    }
    if(name==='locations'){
      const locations=page.getByTestId('location-region-strip');
      const covers=locations.getByRole('link');
      assert.equal(await covers.count(),4);
      assert.equal(await page.getByTestId('page-hero').count(),0,'Index is led by typography');
      const heading=page.getByTestId('page-title'),crumb=page.getByTestId('breadcrumbs');
      assert.ok(['start','left'].includes(await heading.evaluate(el=>getComputedStyle(el).textAlign)));
      assert.ok(Math.abs((await heading.boundingBox()).x-(await crumb.boundingBox()).x)<2,'Title and breadcrumb share an edge');
      for(const width of [viewport.width,size==='mobile'?320:768]){
        await page.setViewportSize({width,height:viewport.height});
        assert.ok(await locations.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'Region strip fits '+width+'px');
        const a=await covers.first().boundingBox(),b=await covers.nth(1).boundingBox(),c=await covers.nth(2).boundingBox();
        assert.equal(a.y,b.y);assert.equal(a.y===c.y,width>820,'Two columns at narrow widths');
      }
      await page.setViewportSize(viewport);
      for(const cover of await covers.all()){
        await cover.scrollIntoViewIfNeeded();
        await cover.locator('img').evaluate(img=>img.decode());
        const image=await cover.locator('img').boundingBox(),caption=await cover.locator('.va-location-caption').boundingBox();
        assert.ok(image.y+image.height<=caption.y+1,'Caption stays outside the image');
      }
      await covers.first().focus();await page.keyboard.press('Enter');
      await page.waitForURL(/regions\/vice-city/);
      await page.getByTestId('detail-title').waitFor();
      await page.goBack();await locations.waitFor();
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    if(['locations','activities'].includes(name)){
      const result=page.getByTestId('catalog-results');
      const coverage=page.getByTestId('coverage-status');
      // Activities can legitimately have no source-checked records. Locations
      // has seeded region records and must never silently become empty.
      if(name==='activities'&&await coverage.count()){
        assert.equal(await result.count(),0,name+' empty coverage must not also render a catalogue');
        assert.equal(await coverage.count(),1,name+' must show one explicit coverage state');
        assert.equal(await coverage.getByTestId('coverage-label').textContent(),'PENDING SOURCE CHECK');
        assert.ok(await coverage.getByTestId('coverage-description').isVisible(),name+' must explain missing coverage');
        assert.ok(await coverage.getByTestId('coverage-official-source').isVisible(),name+' must link to the official source');
      }else{
        assert.equal(await result.count(),1,name+' hybrid catalogue is missing');
        assert.equal(await coverage.count(),0,name+' must not show empty coverage alongside results');
        assert.equal(await result.getAttribute('data-catalogue-mode'),'hybrid',name+' default catalogue mode');
        assert.ok(await result.locator('.adaptive-hybrid-row').count()>0,name+' must render hybrid rows');
      }
    }
    if(['cheats','cheats-xbox','cheats-ps5','archive-cheats'].includes(name)){const index=page.getByTestId('cheats-index');assert.equal(await index.locator('img').count(),0);assert.equal(await index.getByTestId('cheat-row').count(),61);assert.equal(await index.locator('.cheats-category').count(),5);assert.equal(await page.getByTestId('page-hero').count(),0);await index.getByTestId('cheats-platform-xbox').click();assert.ok((await index.locator('.cheat-code-label').first().innerText()).includes('LB + RB'));await index.getByRole('textbox',{name:'Search cheats'}).fill('Body Armor');assert.equal(await index.getByTestId('cheat-row').count(),1);await index.getByRole('textbox',{name:'Search cheats'}).fill('');}
    if(name==='radio'){const directory=page.getByTestId('radio-directory');assert.equal(await directory.getByTestId('radio-directory-entry').count(),34);assert.equal(await directory.locator('.radio-block').count()>=5,true);await directory.getByTestId('radio-genre-country').click();assert.equal(await directory.getByTestId('radio-directory-entry').count(),1);await directory.getByTestId('radio-genre-all').click();assert.equal(await directory.getByTestId('radio-directory-entry').count(),34);}
    if(['radio-station','radio-vcrr','radio-album'].includes(name)){
      const module=page.getByTestId('station-track-module');
      await module.getByRole('heading',{name:'Tracklist'}).waitFor();
      const search=module.getByRole('textbox',{name:'Search tracks'});
      await search.fill('viceportal-nonexistent-track-qa');
      assert.match(await module.getByRole('status').innerText(),/^0 recordings$/);
      await search.fill('');
    }
    if(['radio-station','radio-vcrr'].includes(name)){const detail=page.getByTestId('radio-station-detail');assert.ok(Number(await detail.getByTestId('radio-local-tracks').innerText())>0,name+' licensed tracklist');assert.ok(await detail.locator('.radio-detail-tracks li').count()>0);}
    if(name==='radio-album'){assert.equal(await page.locator('.atlas-app').getAttribute('data-editorial-theme'),'music');const detail=page.getByTestId('radio-station-detail');assert.equal(Number(await detail.getByTestId('radio-local-tracks').innerText()),34);assert.equal(await detail.locator('.radio-detail-tracks li').count(),34);
      const preview=detail.locator('.radio-detail-tracks li:visible');
      assert.equal(await preview.count(),6,'Six-track editorial preview');
      const expand=detail.getByRole('button',{name:'See all 34 tracks'});
      await expand.click();
      assert.equal(await preview.count(),34,'Expand keeps all indexed tracks reachable');
      await detail.getByRole('button',{name:'Show fewer tracks'}).click();
      assert.equal(await preview.count(),6);
      await detail.getByRole('textbox',{name:'Search tracks'}).fill('a');
      assert.equal(await detail.locator('.radio-detail-tracks li[hidden]').count(),0,'Search includes tracks beyond preview');
      await detail.getByRole('textbox',{name:'Search tracks'}).clear();
    }
    if(name==='map'){
      const shell=page.getByTestId('fullscreen-map');
      assert.equal(await shell.getAttribute('data-map-provider'),'ign');
      assert.equal(await page.getByTestId('map-iframe').getAttribute('src'),'https://www.ign.com/maps/gta-6/leonida');
      assert.equal(await page.getByTestId('map-open-ign').getAttribute('href'),'https://www.ign.com/maps/gta-6/leonida');
      assert.match(await page.getByTestId('map-back').getAttribute('href'),/\/VicePortal\/?$/);
      assert.equal(await page.locator('footer').count(),0);
      assert.equal(await page.getByTestId('open-menu').count(),0);
      assert.ok(await shell.evaluate(el=>Math.abs(el.getBoundingClientRect().height-window.innerHeight)<=2),'map fills viewport');
      await shell.locator('summary').click();
      await page.getByTestId('map-provider-ign').click();
      assert.equal(await page.getByTestId('map-iframe').getAttribute('src'),'https://www.ign.com/maps/gta-6/leonida');
      await shell.getByRole('button',{name:'use MapGenie'}).click();
      assert.equal(await shell.getAttribute('data-map-provider'),'mapgenie');
      await shell.locator('summary').click();
      await page.getByTestId('map-provider-regions').click();
      assert.equal(await page.locator('.region-explorer-card').count(),6);
      await page.getByTestId('map-select-leonida-keys').click();
      assert.equal(await page.getByTestId('map-selected-region').textContent(),'Leonida Keys');
      await shell.locator('summary').click();
      await page.getByTestId('map-provider-interactive').click();
      assert.equal(await shell.getAttribute('data-map-provider'),'interactive');
      await shell.locator('summary').click();
      await page.keyboard.press('Escape');
      assert.equal(await shell.locator('details').getAttribute('open'),null);
      await shell.locator('summary').click();
      await page.getByTestId('map-provider-ign').click();
      assert.equal(await shell.getAttribute('data-map-provider'),'ign');
      if(size==='mobile'){
        await page.setViewportSize({width:320,height:740});
        assert.ok(await shell.evaluate(el=>el.scrollWidth<=el.clientWidth+2),'320px map overflow');
        await page.setViewportSize({width:844,height:390});
        assert.ok(await shell.evaluate(el=>Math.abs(el.getBoundingClientRect().height-window.innerHeight)<=2),'landscape map fullscreen');
        await page.setViewportSize(viewport);
      }
    }
    const titlePaint=await page.locator('main h1').evaluate(el=>{
      const leaves=[...el.querySelectorAll('.neon-cipher-original')];
      const nodes=leaves.length?leaves:[el];
      return nodes.map(n=>{const s=getComputedStyle(n);return {text:n.textContent,fill:s.webkitTextFillColor,color:s.color,opacity:s.opacity,visibility:s.visibility};});
    });
    for(const paint of titlePaint){
      assert.ok(paint.text.trim()&&!paint.text.includes('[object Object]'),name+' malformed title');
      assert.ok(!/transparent|rgba\([^)]*,\s*0(?:\.0+)?\s*\)/i.test(paint.fill),name+' transparent title fill: '+paint.fill);
      assert.equal(paint.opacity,'1',name+' hidden title');
      assert.equal(paint.visibility,'visible',name+' invisible title');
    }
    if(name==='home'){
      const main=page.locator('main');
      const hero=main.getByTestId('hero-section');
      assert.equal(await main.locator('.vf-poster-image').isVisible(),false,'Text-first opening has no cinematic background');
      assert.equal(await hero.evaluate(el=>getComputedStyle(el).display),'grid');
      assert.equal(await main.getByTestId('hero-heading').isVisible(),true);
      assert.equal(await main.getByTestId('pause-map-illustration').isVisible(),true);
      for(const width of [viewport.width,size==='mobile'?320:768]){
        await page.setViewportSize({width,height:viewport.height});
        const geom=await hero.evaluate(el=>{
          const box=s=>el.querySelector(s).getBoundingClientRect();
          const title=box('.vf-frame'),map=box('.vc-atlas-feature'),stats=box('.ops-index'),routes=box('.vf-pause-bar'),first=box('.vf-route'),thumb=box('.vf-route img'),copy=box('.vf-route-text');
          return {titleX:title.x,titleY:title.y,titleBottom:title.bottom,mapX:map.x,mapY:map.y,mapBottom:map.bottom,statsY:stats.y,statsBottom:stats.bottom,routesY:routes.y,thumbX:thumb.x,copyX:copy.x,firstHeight:first.height,columns:getComputedStyle(el.querySelector('.vf-route-dock')).gridTemplateColumns.split(' ').length,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+2};
        });
        assert.equal(geom.overflow,false,'Homepage fits '+width+'px');
        assert.ok(geom.titleX>=12&&geom.titleY>=72,'Intro is inset below masthead');
        assert.ok(geom.thumbX>geom.copyX&&geom.firstHeight>=44,'Directory rows use right-aligned thumbnails');
        if(width<=760){assert.ok(geom.statsY>=geom.titleBottom-2&&geom.mapY>=geom.statsBottom-2&&geom.routesY>=geom.mapBottom-2,'Mobile intro, totals, map and directory follow reference order');assert.equal(geom.columns,1);}
        else{assert.ok(geom.mapX>geom.titleX&&geom.routesY>=geom.statsBottom-2,'Desktop map sits alongside the intro');assert.equal(geom.columns,2);}
      }
      await page.setViewportSize(viewport);
      assert.equal(await main.locator('.vc-atlas-feature').getAttribute('href'),base+'map','Editorial Atlas card opens the interactive map');
      const index=main.getByTestId('ops-index');
      assert.deepEqual(await index.locator('dt').allTextContents(),['Visible records','Vehicle records','Mission records','Source domains']);
      const totals=(await index.locator('dd').allTextContents()).map(n=>Number(n.replaceAll(',','')));
      assert.equal(totals.length,4);
      assert.ok(totals[0]>=1000&&totals.slice(1).every(n=>Number.isFinite(n)&&n>0&&n<=totals[0]),'Operational totals come from the local index');
      assert.equal(await index.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),4);
      const quick=main.locator('.ultra-quick-link');
      assert.deepEqual(await quick.allTextContents(),['Cheats','Vehicles','Missions','Secrets','Characters','Money'],'Popular priority');
      assert.equal(await quick.locator('img').count(),6,'Six illustrated quick destinations');
      assert.equal(await main.locator('.pause-home,.town-hub-grid,.region-grid,.gallery-grid,.wire-section,.town-experience-teaser').count(),0,'Removed large blocks must not render');
      const group=page.getByTestId('compact-groups');
      assert.equal(await group.locator('details').count(),7);
      assert.equal(await group.locator('details[open]').count(),0,'Collapsed by default');
      for(let i=0;i<7;i++){
        const details=page.getByTestId('compact-group-'+i);
        await details.locator('summary').click();
        assert.equal(await details.getAttribute('open'),'','Group expands');
        assert.equal(await group.locator('details[open]').count(),1,'Only one group open');
        assert.ok(await details.locator('a').first().isVisible(),'Group links reachable');
      }
      await page.getByTestId('compact-group-6').locator('summary').click();
      assert.equal(await group.locator('details[open]').count(),0);
      assert.equal(await main.locator('.character-card').count(),2,'Both original protagonists retained');
      for(const id of ['jason-duval','lucia-caminos']){
        const card=main.locator('.character-card').filter({has:page.getByTestId('character-open-'+id)});
        assert.equal(await card.count(),1);
        await card.scrollIntoViewIfNeeded();
        await card.locator('img').evaluate(img=>img.decode());
        assert.ok(await card.locator('img').evaluate(img=>img.naturalWidth>0),'Portrait must load');
      }
      assert.equal(await main.locator('.character-card .save-button').count(),0);
      assert.equal(await main.locator('.character-cards').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),2,'Portraits side by side');
      const destinations=await main.evaluate(el=>[...el.querySelectorAll('a[href]')].filter(a=>!a.closest('[data-testid="hero-section"]')).map(a=>a.getAttribute('href')).filter(p=>p&&!p.startsWith('#')).map(p=>{const u=new URL(p,location.origin);return u.pathname.replace(/^\/VicePortal(?=\/|$)/,'').replace(/\/+$/,'')+u.search;}));
      assert.equal(new Set(destinations).size,destinations.length,'No duplicate destinations');
      assert.equal(destinations.filter(p=>p==='/map').length,1,'One Map in the editorial index');
      assert.equal(await page.locator('footer a[href$="/map"]').count(),1,'One Map footer link');
      assert.equal(await main.evaluate(el=>el.lastElementChild?.dataset.testid),'home-map-section');
      await page.getByTestId('home-map-card').locator('img').evaluate(img=>img.decode());
      assert.equal(await main.locator('[data-card="feature"]').count(),3,'Only two portraits and Map remain as photographic cards');
      assert.equal(await quick.first().evaluate(el=>getComputedStyle(el.parentElement).gridTemplateColumns.split(' ').length),size==='mobile'?3:6);
      const priorities=await main.evaluate(el=>[...el.children].map(c=>c.dataset.testid));
      assert.deepEqual(priorities,['hero-section','compact-directory','characters-section','compact-news-media','home-map-section']);
      assert.deepEqual(await main.getByTestId('pause-routes').locator('strong').allTextContents(),['Map','Progress','Style','Garage','Guides','Story','News']);
      assert.ok((await main.getByTestId('pause-map-cta').getAttribute('href')).endsWith('/map'));
      await main.getByTestId('pause-map-illustration').locator('img').evaluate(img=>img.decode());
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.getByTestId('masthead-navigation').waitFor({state:size==='desktop'?'visible':'hidden'});
      await page.getByTestId(size==='mobile'?'open-search':'home-search').click();
      await page.getByTestId('catalog-search-input').waitFor({state:'visible'});
      await page.keyboard.press('Escape');
      await page.getByTestId('atlas-modal').waitFor({state:'hidden'});
      assert.equal(await page.getByTestId('pause-map-cta').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 175, 197)','Map CTA uses the screenshot rose accent');
      await page.getByTestId('vf-trailer').click();
      await page.getByTestId('cinema-play').waitFor({state:'visible'});
      assert.equal(new URL(page.url()).pathname,base+'videos/trailer-2','Trailer uses the exact Pages route');
      await page.goto('http://127.0.0.1:'+server.address().port+base,{waitUntil:'domcontentloaded'});
      for(const [marker,label] of [['compact-directory','directory'],['characters-section','protagonists'],['compact-news-media','news-media'],['home-map-section','map']]){
        await page.getByTestId(marker).scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(out,size+'-home-'+label+'.png'),animations:'disabled',timeout:30000});
      }
      if(size==='mobile'){
        await page.setViewportSize({width:320,height:740});
        await page.getByTestId('compact-group-5').locator('summary').click();
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),'320px expanded directory overflow');
        await page.getByTestId('compact-group-5').locator('summary').click();
        await page.getByTestId('quick-guides-cheats').scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(out,'mobile-320-home-start-here.png'),animations:'disabled'});
        await page.setViewportSize(viewport);
      }
      await page.evaluate(()=>window.scrollTo(0,0));
    }
    if(name==='character-dossier'){
      const frame=page.getByTestId('detail-media-frame');
      const img=frame.locator('img');
      if(await img.count()){
        await img.evaluate(el=>Promise.race([el.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,4000))]));
        const ratio=await img.evaluate(el=>{const p=el.parentElement.getBoundingClientRect();return el.naturalWidth&&el.naturalHeight?{image:el.naturalWidth/el.naturalHeight,frame:p.width/p.height}:null;});
        if(ratio)assert.ok(ratio.frame>0.6&&ratio.frame<3,'adaptive portrait frame must remain usable');
      }
    }
    const metrics=await page.evaluate(()=>{
     const root=document.documentElement;
     const h=document.querySelector('main h1');
     const box=h?.getBoundingClientRect();
     return {width:root.clientWidth,scrollWidth:root.scrollWidth,h1:document.querySelectorAll('main h1').length,headingWidth:box?.width||0,headingFont:h?getComputedStyle(h).fontFamily:'',architecture:!!document.querySelector('.va-architecture')};
    });
    await page.screenshot({path:path.join(out,size+'-'+name+'.png'),animations:'disabled',timeout:30000});
    const result={size,route:route||'/',...metrics,titlePaint,errors:[...errors]};
    viewportReport.push(result);await fs.writeFile(path.join(out,'report-'+size+'.json'),JSON.stringify(viewportReport,null,2));
    assert.equal(metrics.architecture,true,name+' missing root architecture');
    assert.ok(metrics.scrollWidth<=metrics.width+2,name+' horizontal overflow');
    assert.equal(metrics.h1,1,name+' must have exactly one main heading');
    assert.ok(metrics.headingWidth>0,name+' heading not laid out');
    assert.equal(errors.length,0,name+' runtime error: '+errors.join('; '));
   }
   await page.goto('http://127.0.0.1:'+server.address().port+base+'vehicles');
   assert.equal(await page.getByTestId('mobile-atlas-toggle').count(),0,'Browse menu removed');
   assert.equal(await page.getByRole('link',{name:'Full index',exact:true}).count(),0);
   await page.getByTestId('open-menu').click();
   await page.getByRole('dialog').waitFor({state:'visible'});
   assert.ok(await page.getByTestId('rockstar-navigation-drawer').evaluate(el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)>=18),'Rounded main navigation');
   const referenceDrawer=await page.getByTestId('rockstar-navigation-drawer').evaluate(el=>{
    const css=getComputedStyle(el), item=el.querySelector('.vice-rs-nav-list a');
    return {right:css.right,top:css.top,width:parseFloat(css.width),viewport:window.innerWidth,background:css.backgroundImage,case:getComputedStyle(item).textTransform,active:getComputedStyle(el.querySelector('.vice-rs-nav-list [aria-current=page]')||item).color};
   });
   assert.equal(referenceDrawer.right,'0px','Reference menu docks to the right edge');
   assert.equal(referenceDrawer.top,'0px','Reference menu docks to the top edge');
   assert.ok(referenceDrawer.width<=referenceDrawer.viewport*.85+2,'Reference menu preserves an exposed backdrop');
   assert.match(referenceDrawer.background,/linear-gradient/,'Reference menu uses navy gradient');
   assert.equal(referenceDrawer.case,'uppercase','Reference navigation uses uppercase display titles');
   await page.screenshot({path:path.join(out,size+'-sss-menu.png'),animations:'disabled'});
   await page.keyboard.press('Escape');
   await page.getByRole('dialog').waitFor({state:'hidden'});
   await page.getByTestId('catalog-view-list').click();
   assert.equal(await page.getByTestId('catalog-view-list').getAttribute('aria-pressed'),'true');
   const activeSurface=await page.getByTestId('catalog-view-list').evaluate(el=>({bg:getComputedStyle(el).backgroundColor,fg:getComputedStyle(el).color}));
   assert.equal(activeSurface.bg,'rgb(249, 248, 255)','Selected view uses the shared light surface');
   assert.equal(activeSurface.fg,'rgb(18, 20, 33)','Selected view retains dark contrast');
   await page.locator('.portal-grid.is-list').first().waitFor({state:'visible'});
   await page.getByTestId('catalog-view-grid').click();
   assert.equal(await page.getByTestId('catalog-view-grid').getAttribute('aria-pressed'),'true');
   await page.getByTestId('catalog-filter').fill('zzzz-visual-qa-no-match');
   await page.getByTestId('catalog-empty').waitFor({state:'visible'});
   assert.equal(await page.getByTestId('catalog-empty').getAttribute('data-state-kind'),'search');
   await page.screenshot({path:path.join(out,size+'-sss-empty.png'),animations:'disabled'});
   await page.getByTestId('catalog-clear').click();
   await page.getByTestId('catalog-filter-panel').locator('button').first().click();
   const filters=page.locator('.site-filter-popover');
   await filters.waitFor({state:'visible'});
   assert.ok(await filters.evaluate(el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)>=14),'Rounded filters');
   assert.equal(await filters.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(37, 38, 65)','Portalled filters inherit the same sheet colours');
   await page.screenshot({path:path.join(out,size+'-sss-filters.png'),animations:'disabled'});
   await page.keyboard.press('Escape');
   await filters.waitFor({state:'hidden'});
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.getByTestId('open-search').click();
   await page.getByTestId('catalog-search-input').waitFor({state:'visible'});
   assert.equal(await page.locator('.search-quick-card').count(),6,'Six quick destinations');
   assert.ok(await page.getByTestId('search-results').locator('button[data-search-result]').count()>0,'search must display destinations');
   const modal=page.getByTestId('atlas-modal');
   assert.ok(await modal.evaluate(el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)>=20),'Rounded editorial search');
   await page.screenshot({path:path.join(out,size+'-search-quick.png'),animations:'disabled'});
   await page.getByTestId('search-scope-pages').click();
   await page.getByTestId('catalog-search-input').fill('Map');
   assert.ok(await page.getByTestId('search-results').locator('button[data-search-result]').count()>0);
   await page.getByTestId('search-scope-all').click();
   await page.getByTestId('catalog-search-input').fill('Jason Duval');
   assert.match(await page.getByTestId('search-results').locator('button[data-search-result]').first().innerText(),/Jason Duval/i,'Exact title first');
   await page.getByTestId('catalog-search-input').press('ArrowDown');
   assert.ok(await page.getByTestId('search-results').locator('button[data-search-result]').first().evaluate(el=>el===document.activeElement),'Keyboard result focus');
   await page.screenshot({path:path.join(out,size+'-search-results.png'),animations:'disabled'});
   assert.ok(await page.getByTestId('search-results').locator('button').count()>0);
   const searchPanel=page.getByTestId('atlas-modal');
   assert.ok(await searchPanel.evaluate(el=>el.getBoundingClientRect().width<=window.innerWidth),'Search modal fits viewport');
   await page.keyboard.press('Escape');
   await page.getByTestId('atlas-modal').waitFor({state:'hidden'});
   await page.goto('http://127.0.0.1:'+server.address().port+base+'directory');
   await page.getByTestId('hero-heading').waitFor({state:'visible'});
   const redirected=new URL(page.url());
   assert.equal(redirected.pathname.replace(/\/+$/,''),base.replace(/\/+$/,''),'Old directory route redirects home');
   assert.equal(redirected.searchParams.get('scope'),'directory','Legacy scope retained');
   assert.equal(redirected.hash,'#start-here','Legacy directory opens homepage destinations');
   await page.goto('http://127.0.0.1:'+server.address().port+base+'guides/faq');
   const faq=page.getByTestId('faq-list');
   await faq.waitFor({state:'visible'});
   assert.equal(await faq.locator('details').count(),6,'All FAQ answers retained');
   await page.getByTestId('faq-question-0').click();
   await page.getByTestId('faq-answer-0').waitFor({state:'visible'});
   assert.ok(await faq.locator('details').first().evaluate(el=>parseFloat(getComputedStyle(el).borderTopLeftRadius)>=14),'Rounded FAQ cards');
   await page.screenshot({path:path.join(out,size+'-sss-faq.png'),animations:'disabled'});
   return viewportReport;
   }finally{await context.close();}
  };
  const parallel=availableParallelism()>=4&&process.env.VICE_QA_SERIAL!=='1';
  console.log('Viewport QA mode:',parallel?'two isolated contexts in parallel':'serial');
  if(parallel){
   const completed=await Promise.allSettled(viewports.map(verifyViewport));
   for(const result of completed)if(result.status==='fulfilled')report.push(...result.value);
   const failures=completed.filter(result=>result.status==='rejected');
   if(failures.length)throw new AggregateError(failures.map(result=>result.reason),'Viewport QA failed');
  }else for(const viewport of viewports)report.push(...await verifyViewport(viewport));
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  // Probe the actual IGN iframe without intercepting requests. Record policy failures separately.
  if(selectedRoutes.some(route=>route[2]==='map')){
    const context=await browser.newContext({viewport:{width:1440,height:900}});
    const live=await context.newPage();
    const probe={provider:'IGN',url:'https://www.ign.com/maps/gta-6/leonida',verified:false,diagnostics:[]};
    live.on('console',msg=>{if(/frame|refused|content security policy/i.test(msg.text()))probe.diagnostics.push(msg.text().slice(0,500));});
    live.on('response',response=>{if(response.url().startsWith(probe.url)){const headers=response.headers();probe.httpStatus=response.status();probe.frameOptions=headers['x-frame-options']||null;probe.csp=headers['content-security-policy']||null;}});
    try{
      await live.goto('http://127.0.0.1:'+server.address().port+base+'map',{waitUntil:'domcontentloaded',timeout:30000});
      const frame=live.frameLocator('[data-testid="map-iframe"]');
      await frame.locator('canvas.maplibregl-canvas,canvas.mapboxgl-canvas,#map canvas,.leaflet-container,.maplibregl-map,.mapboxgl-map').first().waitFor({state:'visible',timeout:30000});
      probe.verified=true;
      await live.screenshot({path:path.join(out,'desktop-ign-live.png'),timeout:15000});
    }catch(error){probe.error=String(error).slice(0,600);}
    finally{await context.close();}
    console.log('Live IGN iframe verification:',JSON.stringify(probe));
    await fs.writeFile(path.join(out,'map-live-provider.json'),JSON.stringify(probe,null,2));
  }
  if(!selective)await require('./verify-photo-archive.cjs').verifyPhotoArchive(browser,'http://127.0.0.1:'+server.address().port+base,out);
  if(!selective)await require('./verify-town-responsive.cjs').verifyTownResponsive(browser,'http://127.0.0.1:'+server.address().port+base);
  console.log('Browser visual QA passed:',report.length,'route/viewport combinations and navigation/search smoke checks');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
