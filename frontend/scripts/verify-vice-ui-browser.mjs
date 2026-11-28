import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {join,resolve,extname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const build=fileURLToPath(new URL('../build/',import.meta.url));
const dir=fileURLToPath(new URL('../vice-ui-review/',import.meta.url));
await mkdir(dir,{recursive:true});
const {chromium}=await import(pathToFileURL(join(process.env.VICE_PLAYWRIGHT_DIR,'node_modules/playwright/index.mjs')).href);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'};
const server=createServer(async(req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/VicePortal\/?/,'');
  let file=resolve(build,path||'index.html');
  if(!file.startsWith(build)){res.writeHead(403);res.end();return;}
  if(!(await stat(file).catch(()=>null))?.isFile()){if(extname(path)){res.writeHead(404);res.end();return;}file=join(build,'index.html');}
  res.setHeader('content-type',types[extname(file)]||'application/octet-stream');res.end(await readFile(file));
 }catch(e){res.writeHead(500);res.end(String(e));}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port+'/VicePortal/';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const report=[];
try{
 for(const [name,width,height] of [['desktop',1440,900],['tablet',820,1180],['mobile',390,844],['small-mobile',320,720]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',isMobile:width<651,hasTouch:width<951});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  // Local compiled assets are the test target; external media/network does not block navigation.
  await page.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
  const go=async path=>{await page.goto(origin+path,{waitUntil:'domcontentloaded'});await page.getByTestId('site-header').waitFor({state:'visible',timeout:45000});};
  const visible=async id=>page.getByTestId(id).waitFor({state:'visible',timeout:20000});
  const fit=async label=>{const size=await page.evaluate(()=>({w:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(size.scroll<=size.w+2,name+' '+label+' overflows: '+JSON.stringify(size));};
  await go('');await visible('hero-heading');await fit('home');
  assert.equal(await page.locator('#home h1').count(),1,name+' cinematic hero heading');
  const masthead=page.locator('.vice-cinematic-masthead');
  await masthead.waitFor({state:'visible'});
  await masthead.locator('img').evaluate(img=>img.decode());
  assert.ok(await masthead.locator('img').evaluate(img=>img.naturalWidth>0),name+' cinematic artwork unavailable');
  await masthead.getByRole('button',{name:'Watch trailer'}).waitFor({state:'visible'});
  await page.locator('#atlas-tools .pause-menu').waitFor({state:'visible'});
  await page.screenshot({path:join(dir,name+'-home.png'),animations:'disabled'});
  assert.equal(await page.locator('.editorial-people .character-card').count(),2,name+' character chapters');
  assert.equal(await page.locator('.region-grid .region-card').count(),6,name+' region postcards');
  await page.getByTestId('character-open-jason-duval').scrollIntoViewIfNeeded();
  await visible('character-open-jason-duval');
  await fit('character chapters');
  await page.screenshot({path:join(dir,name+'-people.png'),animations:'disabled'});
  await page.getByTestId('region-open-vice-city').scrollIntoViewIfNeeded();
  await visible('region-open-vice-city');
  await fit('region postcards');
  await page.screenshot({path:join(dir,name+'-places.png'),animations:'disabled'});
  await page.evaluate(()=>window.scrollTo(0,0));
  if(width>1120){
   await page.getByTestId('vice-mega-garage').click();await page.locator('.vice-mega-menu').waitFor({state:'visible'});assert.ok(await page.locator('.vice-mega-links a').count()>0);await page.screenshot({path:join(dir,name+'-navigation.png'),animations:'disabled'});await page.keyboard.press('Escape');
  }else{
   await page.getByTestId('vice-mobile-menu').click();await page.locator('.vice-fullscreen-sheet').waitFor({state:'visible'});await page.screenshot({path:join(dir,name+'-navigation.png'),animations:'disabled'});await page.keyboard.press('Escape');
  }
  await page.getByTestId('vice-mobile-menu').click();
  await page.locator('.vice-editorial-menu').waitFor({state:'visible'});
  await page.getByTestId('editorial-menu-places').click();
  await page.getByRole('navigation',{name:'Places destinations'}).getByRole('link',{name:'Vice City',exact:true}).waitFor({state:'visible'});
  await page.getByTestId('editorial-menu-media').click();
  await page.getByRole('navigation',{name:'Media destinations'}).getByRole('link',{name:'Screenshots',exact:true}).waitFor({state:'visible'});
  await page.getByTestId('editorial-menu-all').click();
  await page.locator('.vice-editorial-menu .atlas-tree').waitFor({state:'visible'});
  await page.screenshot({path:join(dir,name+'-editorial-menu.png'),animations:'disabled'});
  await page.keyboard.press('Escape');
  await page.locator('.vice-editorial-menu').waitFor({state:'hidden'});
  await page.locator('.gallery-grid').scrollIntoViewIfNeeded();
  await fit('media gallery');
  await page.screenshot({path:join(dir,name+'-gallery.png'),animations:'disabled'});
  assert.ok(!(await page.getByTestId('gallery-heading').innerText()).includes('[object Object]'),name+' gallery title');
  await go('experience');
  await visible('rs-trailer-section');
  assert.equal(await page.locator('.rs-trailer-controls button').count(),5);
  assert.match(await page.getByTestId('rs-trailer-heading').innerText(),/LAUNCH TRAILER/);
  await page.getByTestId('rs-select-out-now').click();
  assert.match(await page.getByTestId('rs-trailer-heading').innerText(),/OUT NOW/);
  await page.getByTestId('rs-select-trailer-1').click();
  assert.match(await page.getByTestId('rs-trailer-heading').innerText(),/TRAILER 1/);
  assert.equal(await page.locator('.rs-inline-player iframe').count(),0);
  await page.getByTestId('rs-trailer-play').click();
  const trailer=page.locator('.rs-inline-player iframe');
  await trailer.waitFor({state:'visible'});
  assert.match(await trailer.getAttribute('src'),/QdBZY2fkU-0/);
  await page.getByRole('button',{name:'Close trailer player'}).click();
  assert.equal(await trailer.count(),0);
  await page.getByTestId('rs-select-trailer-2').click();
  assert.match(await page.getByTestId('rs-trailer-heading').innerText(),/TRAILER 2/);
  await fit('trailer scene');
  await page.screenshot({path:join(dir,name+'-trailer.png'),animations:'disabled'});
  await page.getByRole('link',{name:'Official music',exact:true}).waitFor({state:'visible'});
  assert.equal(await page.getByRole('link',{name:'Official music',exact:true}).getAttribute('href'),'https://www.rockstargames.com/VI/music');
  await go('media');
  await visible('vice-media-tabs');await visible('vice-media-features');
  assert.equal(await page.getByTestId('vice-media-tabs').getByRole('link').count(),6);
  await fit('media features');
  await page.screenshot({path:join(dir,name+'-media-features.png'),animations:'disabled'});
  await page.getByTestId('vice-media-tabs').getByRole('link',{name:'Screenshots',exact:true}).click();
  await page.waitForURL('**/screenshots');
  await page.locator('[data-testid="vice-media-tabs"] a[aria-current="page"]').filter({hasText:'Screenshots'}).waitFor({state:'visible'});
  assert.equal(await page.getByTestId('vice-media-tabs').getByRole('link',{name:'Screenshots',exact:true}).getAttribute('aria-current'),'page');
  await fit('media collection');
  await go('vehicles');await visible('catalog-filter');await fit('catalogue');
  if(width>950){await page.getByTestId('vice-sidebar-toggle').click();assert.equal(await page.getByTestId('vice-sidebar-toggle').getAttribute('aria-expanded'),'false');await page.getByTestId('vice-sidebar-toggle').click();await visible('portal-sidebar');}
  await page.getByTestId('catalog-filter').fill('Emerus');await page.locator('[data-testid="catalog-results"] .portal-card').first().waitFor({state:'visible'});await fit('filtered catalogue');await page.screenshot({path:join(dir,name+'-catalogue.png'),animations:'disabled'});
  await page.getByTestId('open-search').click();await visible('catalog-search-input');await page.getByTestId('catalog-search-input').fill('Jason');await page.locator('[data-testid="search-results"] button').first().waitFor({state:'visible'});const search=await page.getByTestId('atlas-modal').boundingBox();assert.ok(search.width>=width-2&&search.height>=height-2,'Search is not fullscreen');await page.screenshot({path:join(dir,name+'-search.png'),animations:'disabled'});await page.keyboard.press('Escape');
  await go('characters/jason-duval');await visible('detail-title');await visible('detail-summary');await fit('dossier');await page.screenshot({path:join(dir,name+'-dossier.png'),animations:'disabled'});
  assert.deepEqual(errors,[],name+' uncaught browser errors');
  report.push({name,width,height,home:true,navigation:true,catalogue:true,search:true,dossier:true});
  await page.close();
 }
 await writeFile(join(dir,'report.json'),JSON.stringify(report,null,2)+'\n');
 console.log('VICE_UI_BROWSER '+JSON.stringify(report));
}finally{await browser.close();await new Promise(r=>server.close(r));}
