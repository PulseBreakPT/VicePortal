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
  try{if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');await fs.access(file);}
  catch{if(path.extname(file)){res.writeHead(404);res.end();return;}file=path.join(root,'404.html');}
  const bytes=await fs.readFile(file);res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});res.end(bytes);
 }catch(e){res.writeHead(500);res.end(String(e));}
});
const routes=[
 ['', 'hero-heading','home'],['characters','page-title','characters'],['characters/jason-duval','detail-title','character-dossier'],
 ['vehicles','page-title','vehicles'],['collectibles','page-title','collectibles'],['trophies','page-title','trophies'],['challenges','page-title','challenges'],['missions','page-title','missions'],['locations','page-title','locations'],['activities','page-title','activities'],['weapons','page-title','weapons'],['regions','page-title','regions'],
 ["radio","page-title","radio"],["radio/station/afrobank-fm","radio-station-detail","radio-station"],["radio/station/vcrr","radio-station-detail","radio-vcrr"],["radio/station/the-album","radio-station-detail","radio-album"],["archive/appearance","page-title","archive-appearance"],["news","page-title","news"],["news/features","page-title","news-features"],["archive/gameplay","page-title","archive-gameplay"],["archive/world/regions","page-title","archive-world-regions"],["archive/collections/1010-murals","page-title","archive-collections-1010-murals"],
 ['map','region-map','map'],['compare','compare-select-0','compare'],['weapons/compare','compare-select-0','weapon-compare'],['progress','progress-summary','progress'],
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
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   for(const [route,marker,name] of selectedRoutes){
    errors.length=0;
    await page.goto('http://127.0.0.1:'+server.address().port+base+route,{waitUntil:'domcontentloaded',timeout:45000});
    await page.getByTestId(marker).first().waitFor({state:'visible',timeout:30000});
    await page.locator('.atlas-app.va-architecture').waitFor();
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
    if(name==='experience'){assert.ok(await page.locator('#rs-trailer').evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector('#rs-key-art')) & Node.DOCUMENT_POSITION_FOLLOWING)));const grid=page.getByTestId('experience-editorial-grid');assert.equal(await grid.locator('.rs-feature').count(),2);assert.equal(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),size==='desktop'?2:1,'experience photo layout');}
    assert.equal(await page.locator('.atlas-app').evaluate(el=>getComputedStyle(el).getPropertyValue('--va-cream').trim()),'#fff1dc',name+' shared cream token');
    assert.equal(await page.locator('.atlas-app').evaluate(el=>getComputedStyle(el).getPropertyValue('--uc-night').trim()),'#15131b',name+' universal art direction token');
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
    assert.equal(await page.locator('main h1').evaluate(el=>getComputedStyle(el).textAlign),'center',name+' heading alignment');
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
    if(name==='trophies'){
      const index=page.getByTestId('trophies-index'),rows=index.getByTestId('trophy-row');
      assert.equal(await rows.count(),55,'all trophy records');assert.equal(await index.locator('select').count(),0,'site-only filters');
      assert.equal(await page.getByTestId('page-hero').count(),0);
      assert.equal(await index.getByRole('heading',{name:'Just Like Paradise',exact:true}).count(),0,'hidden title protected');
      await index.getByRole('button',{name:'Reveal hidden trophies'}).click();assert.equal(await index.getByRole('heading',{name:'Just Like Paradise',exact:true}).count(),1);
      const expanded=rows.first().locator('.inline-record');await expanded.locator(':scope > summary').click();assert.equal(await expanded.getAttribute('open'),'');await expanded.locator(':scope > summary').click();
      const search=index.getByRole('textbox',{name:'Search trophies'});await search.fill('Cunning Stunts');assert.equal(await rows.count(),1);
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
    if(['radio-station','radio-vcrr'].includes(name)){const detail=page.getByTestId('radio-station-detail');assert.ok(Number(await detail.getByTestId('radio-local-tracks').innerText())>0,name+' licensed tracklist');assert.ok(await detail.locator('.radio-detail-tracks li').count()>0);}
    if(name==='radio-album'){const detail=page.getByTestId('radio-station-detail');assert.equal(Number(await detail.getByTestId('radio-local-tracks').innerText()),34);assert.equal(await detail.locator('.radio-detail-tracks li').count(),34);}
    if(name==='map'){
      const cards=page.locator('.region-explorer-card');
      assert.equal(await cards.count(),6);
      const positions=await cards.evaluateAll(els=>els.map(e=>({x:e.offsetLeft,y:e.offsetTop})));
      assert.ok(positions[1].x>positions[0].x&&positions[1].y===positions[0].y,'region choices must be side by side');
      await page.getByTestId('map-select-leonida-keys').click();
      assert.equal(await page.getByTestId('map-selected-region').textContent(),'Leonida Keys');
      assert.equal(await page.getByTestId('map-select-leonida-keys').getAttribute('aria-pressed'),'true');
      assert.match(await page.getByTestId('map-region-explore').getAttribute('href'),/regions\/leonida-keys$/);
      await page.getByTestId('map-select-vice-city').click();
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
      const launchDesign=await page.evaluate(()=>{
        const home=document.querySelector('.atlas-app[data-atlas-area="home"]');
        const card=document.querySelector('#start-here .quick-photo-card');
        const hub=document.querySelector('#jump-in .hub-tile');
        const hero=document.querySelector('.va-opening-scene');
        return {ink:getComputedStyle(home).getPropertyValue('--launch-ink').trim(),radius:getComputedStyle(card).borderTopLeftRadius,hubRadius:getComputedStyle(hub).borderTopLeftRadius,heroHeight:hero.getBoundingClientRect().height,quickColumns:getComputedStyle(card.parentElement).gridTemplateColumns.split(' ').length};
      });
      assert.equal(launchDesign.ink,'#15131b','homepage launch art direction must be loaded');
      assert.equal(launchDesign.radius,'8px','primary imagery uses editorial corners');
      assert.equal(launchDesign.hubRadius,'8px','secondary imagery uses editorial corners');
      assert.ok(launchDesign.heroHeight>=480,'opening scene must remain cinematic');
      assert.equal(launchDesign.quickColumns,size==='mobile'?2:4,'primary destination grid must remain responsive');
      const editorial=await page.evaluate(()=>{const cards=[...document.querySelectorAll('#start-here .quick-photo-card')],img=document.querySelector('#jump-in .home-hub-image'),caption=document.querySelector('#jump-in .hub-tile-caption');return {lead:cards[0].getBoundingClientRect().width,regular:cards[1].getBoundingClientRect().width,imageBottom:img.getBoundingClientRect().bottom,captionTop:caption.getBoundingClientRect().top};});
      if(size==='desktop')assert.ok(editorial.lead>editorial.regular*1.8,'featured navigation card must be wider');
      assert.ok(editorial.imageBottom<=editorial.captionTop+2,'secondary navigation caption must follow photography');
      assert.equal(await page.getByTestId('home-film-jump').getAttribute('href'),'#home-film');
      assert.ok((await page.getByTestId('home-experience-trailer').getAttribute('href')).endsWith('/videos/trailer-2'),'trailer route must remain available');
      for(const id of ['progress','timeline','rankings','prices','compare','weapon-compare']){
        const photo=page.getByTestId('pause-'+id).locator('.pause-thumbnail');
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate(img=>img.decode());
        const info=await photo.evaluate(img=>({src:img.currentSrc,w:img.naturalWidth,h:img.naturalHeight}));
        assert.match(info.src,/\.webp(?:\?|$)/i,id+' must render a photographic cover');
        assert.ok(info.w>0&&info.h>0,id+' missing thumbnail');
      }
      const headings=await page.locator('main h2').allTextContents();
      for(const selector of ['.world-panorama-top','.characters-intro>.eyebrow','.section-heading .eyebrow','.pause-overline','.wire-label-row>.eyebrow']){
       const el=page.locator(selector).first();if(await el.count())assert.equal(await el.evaluate(n=>getComputedStyle(n).display),'none',selector+' decorative label');
      }
      assert.equal(await page.locator('.region-card .save-button,.character-card .save-button,.article-card .save-button,.gallery-card .save-button').count(),0,'image cards must not render save buttons');
      for(const selector of ['.region-card-copy p','.gallery-overlay small','.hub-tile-caption p','.article-card>p','.character-read','.pause-row-copy>span']){const el=page.locator(selector).first();if(await el.count())assert.equal(await el.evaluate(n=>getComputedStyle(n).display),'none',selector+' secondary text must be hidden');}
      assert.equal(await page.getByTestId('gallery-heading').evaluate(el=>getComputedStyle(el).textAlign),'center');
      assert.ok(headings.every(t=>!t.includes('[object Object]')),'JSX editorial heading must remain text');
      assert.match(await page.getByTestId('gallery-heading').textContent(),/OFFICIAL\s*SCREENSHOTS/i);
      const geometry=await page.evaluate(()=>{
        const title=document.querySelector('.pause-title-area').getBoundingClientRect(),map=document.querySelector('.pause-art').getBoundingClientRect(),menu=document.querySelector('.pause-menu').getBoundingClientRect();
        return {titleBottom:title.bottom,mapTop:map.top,mapBottom:map.bottom,menuTop:menu.top};
      });
      if(size==='mobile'){assert.ok(geometry.titleBottom<=geometry.mapTop+2,'pause map must follow introduction');assert.ok(geometry.mapBottom<=geometry.menuTop+2,'pause map overlaps menu');}
      const selectedPaint=await page.getByTestId('pause-progress').locator('strong').evaluate(el=>({color:getComputedStyle(el).color,fill:getComputedStyle(el).webkitTextFillColor}));
      assert.equal(selectedPaint.color,'rgb(20, 21, 38)','selected map title must be dark on cream');
      assert.equal(selectedPaint.fill,selectedPaint.color,'selected map text fill must match color');
      const compact=await page.evaluate(()=>{
       const grid=sel=>{const el=document.querySelector(sel);return getComputedStyle(el).gridTemplateColumns.split(' ').length;};
       const shelf=document.querySelector('[data-testid="home-carousel-track-destinations"]');
       return {gallery:grid('.gallery-grid'),regions:grid('.region-grid'),characters:grid('.character-cards'),hub:shelf.children.length,hubColumns:grid('.home-destination-grid'),hubOverflow:shelf.scrollWidth>shelf.clientWidth+2};
      });
      assert.equal(compact.hub,6,'secondary navigation must remain focused');
      const hubCards=page.locator('[data-testid="home-carousel-track-destinations"] .hub-tile');
      assert.equal(await hubCards.count(),6,'all six secondary destination cards must exist');
      const expectedHubCovers=['vice_city_12','guides-preview','grassrivers_03','garage-preview','mount_kalaga_national_park_01','vice_city_09'];
      const renderedHubCovers=[];
      for(let i=0;i<6;i++){
        const card=hubCards.nth(i);
        const img=card.locator('img.hub-cover-photo');
        assert.equal(await img.count(),1,'destination card '+i+' requires a bundled cover');
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(el=>el.decode());
        const info=await img.evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {src:el.currentSrc,w:el.naturalWidth,h:el.naturalHeight,boxW:r.width,boxH:r.height,display:s.display,visibility:s.visibility,opacity:Number(s.opacity)};});
        assert.ok(info.w>0&&info.h>0&&info.boxW>0&&info.boxH>0&&info.display!=='none'&&info.visibility==='visible'&&info.opacity===1,'destination card '+i+' cover must be loaded and visible');
        renderedHubCovers.push(new URL(info.src).pathname.split('/').pop().replace(/\.webp$/,''));
      }
      assert.deepEqual(renderedHubCovers,expectedHubCovers,'destination covers must match their subjects');
      assert.equal(new Set(renderedHubCovers).size,6,'destination covers must be distinct');
      assert.equal(compact.characters,2,'character portraits side by side');
      if(size==='mobile'){assert.equal(compact.gallery,2,'mobile screenshot grid');assert.equal(compact.regions,2,'mobile region grid');assert.equal(compact.hubColumns,2,'mobile destination grid must have two columns');assert.equal(compact.hubOverflow,false,'secondary navigation must not scroll horizontally');}
      if(size==='mobile'){
        await page.getByRole('button',{name:'Next features'}).click();
        await page.waitForFunction(()=>document.querySelector('[data-testid="home-carousel-track-features"]').scrollLeft>20);
        await page.getByTestId('home-carousel-track-features').evaluate(el=>el.scrollTo({left:0,behavior:'instant'}));
      }
      const galleryTitle=await page.locator('.gallery-overlay strong').first().evaluate(el=>getComputedStyle(el).maxWidth);
      assert.equal(galleryTitle,'none','gallery title must use available width');
      // Verify the primary navigation contains the six highest-demand lookup tasks.
      const quickCards=page.locator('.explore-more .quick-photo-card');
      assert.equal(await quickCards.count(),6,'all six primary navigation cards must exist');
      assert.deepEqual(await quickCards.allTextContents(),['Missions','Characters','Vehicles','Weapons','Cheats','Trophies']);
      const quickSources=[];
      for(let i=0;i<6;i++){
        const card=quickCards.nth(i);
        await card.scrollIntoViewIfNeeded();
        const img=card.locator('img.quick-card-photo');
        assert.equal(await img.count(),1,'each Explore More card requires an image');
        await img.evaluate(el=>el.decode());
        const info=await img.evaluate(el=>({src:el.currentSrc,w:el.naturalWidth,h:el.naturalHeight,box:el.getBoundingClientRect().width,display:getComputedStyle(el).display}));
        assert.ok(info.w>0&&info.h>0&&info.box>0&&info.display!=='none','Explore More image must be loaded and visible');
        assert.ok(new URL(info.src).pathname.includes('/images/')&&new URL(info.src).pathname.endsWith('.webp'),'Explore More must use bundled WebP images');
        quickSources.push(info.src);
      }
      assert.equal(new Set(quickSources).size,6,'Explore More photographs must be distinct');
      // Check real rendered destination controls at each desktop/mobile viewport.
      const destinations=await page.locator('main').evaluate(main=>[...main.querySelectorAll('a[href],button[data-home-destination]')].map(el=>{
        const target=el.getAttribute('data-home-destination')||el.getAttribute('href');
        if(!target||target.startsWith('#'))return null;
        const url=new URL(target,location.origin);
        return url.pathname.replace(/^\/VicePortal(?=\/|$)/,'').replace(/\/+$/,'')+url.search;
      }).filter(Boolean));
      assert.equal(new Set(destinations).size,destinations.length,'Duplicate homepage destination: '+destinations.filter((p,i)=>destinations.indexOf(p)!==i).join(', '));
      assert.equal(destinations.filter(p=>p==='/map').length,1,'Single Map card outside footer/navigation');
      assert.equal(await page.locator('footer a[href$="/map"]').count(),1,'One Map footer link');
      assert.equal(await page.locator('.pause-art button,.pause-art a').count(),0,'Preview cannot duplicate destinations');
      assert.ok(await page.getByTestId('home-map-card').evaluate(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.right<=document.documentElement.clientWidth+2;}),'Map card must fit viewport');
      await page.getByTestId('home-map-card').locator('img').evaluate(img=>img.decode());
      assert.equal(await page.locator('main').evaluate(main=>main.lastElementChild?.dataset.testid),'home-map-section','Map immediately before footer');
      const priorityOrder=await page.evaluate(()=>['.town-destinations','#jump-in','#atlas-tools','#world','#characters','.town-experience-teaser','.wire-section','.gallery-section','.home-map-section'].map(selector=>{const el=document.querySelector(selector);return [selector,el?el.getBoundingClientRect().top+window.scrollY:null];}));
      assert.ok(priorityOrder.every((entry,index)=>index===0||entry[1]>priorityOrder[index-1][1]),'homepage sections must follow priority order');
      for(const [selector,label] of [['.pause-home','pause-menu'],['.town-destinations','start-here'],['.town-banner','game-information'],['.town-hub-grid','secondary-navigation'],['.gallery-section','gallery'],['.home-map-section','map']]){
        const target=page.locator(selector).first();
        await target.scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(out,size+'-home-'+label+'.png'),animations:'disabled',timeout:30000});
      }
      await page.evaluate(()=>window.scrollTo(0,0));
      if(size==='mobile'){
        await page.setViewportSize({width:320,height:740});
        const narrow=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));
        assert.ok(narrow.scroll<=narrow.w+2,'320px homepage overflow');
        await page.getByTestId('quick-guides-cheats').scrollIntoViewIfNeeded();
        await page.screenshot({path:path.join(out,'mobile-320-home-start-here.png'),animations:'disabled'});
        await page.setViewportSize(viewport);await page.evaluate(()=>window.scrollTo(0,0));
      }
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
   await page.screenshot({path:path.join(out,size+'-sss-menu.png'),animations:'disabled'});
   await page.keyboard.press('Escape');
   await page.getByRole('dialog').waitFor({state:'hidden'});
   await page.getByTestId('catalog-view-list').click();
   assert.equal(await page.getByTestId('catalog-view-list').getAttribute('aria-pressed'),'true');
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
  if(!selective)await require('./verify-photo-archive.cjs').verifyPhotoArchive(browser,'http://127.0.0.1:'+server.address().port+base,out);
  console.log('Browser visual QA passed:',report.length,'route/viewport combinations and navigation/search smoke checks');
 }finally{if(browser)await browser.close();server.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
