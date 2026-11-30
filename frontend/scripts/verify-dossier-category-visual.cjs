const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const {availableParallelism}=require('node:os');
const root=path.resolve(__dirname,'../build');
const out=path.resolve(__dirname,'../dossier-visual-qa');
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

// Audit one representative actual route per record kind at two widths.
// Use the exact deployed artifact, not a separately compiled version.
(async()=>{
 await fs.mkdir(out,{recursive:true});
 const samples=JSON.parse(await fs.readFile(path.join(__dirname,'../dossier-visual-samples.json'),'utf8'));
 const release=JSON.parse(await fs.readFile(path.join(root,'release.json'),'utf8'));
 assert.equal(release.commit,process.env.EXPECTED_RELEASE);
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port+base;
 const browser=await chromium.launch({headless:true});
 const report=[];
 const tasks=['desktop','mobile'].flatMap(size=>samples.map(sample=>({...sample,size})));
 let next=0;
 try{
  async function worker(){
   while(next<tasks.length){
    const sample=tasks[next++];const mobile=sample.size==='mobile';
    const context=await browser.newContext({viewport:{width:mobile?390:1440,height:mobile?844:900},reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1});
    const result={...sample,errors:[],issues:[]};
    const check=(condition,message)=>{if(!condition)result.issues.push(message);};
    try{
     const page=await context.newPage();page.on('pageerror',e=>result.errors.push(e.message));
     await page.goto(origin+sample.path.replace(/^\//,''),{waitUntil:'domcontentloaded',timeout:45000});
     if(sample.spoilers){const reveal=page.getByRole('button',{name:'Show spoilers',exact:true});if(await reveal.count())await reveal.click();}
     const dossier=page.getByTestId('dossier-page');await dossier.waitFor({state:'visible',timeout:20000});
     await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2000))]));
     const metrics=await dossier.evaluate(el=>{
      const h=el.querySelector('h1'),media=el.querySelector('[data-testid="detail-media-frame"]'),nav=el.querySelector('.adaptive-chapter-nav');
      const blocks=[...el.querySelectorAll('[data-adaptive-section]')];const root=document.documentElement;
      return {viewport:root.clientWidth,scrollWidth:root.scrollWidth,heading:h?.innerText,headingWidth:h?.getBoundingClientRect().width,headings:document.querySelectorAll('main h1').length,profile:el.dataset.adaptiveProfile,kind:el.dataset.recordKind,mediaHeight:media?.getBoundingClientRect().height,navLinks:nav?[...nav.querySelectorAll('a[href^="#"]')].map(a=>({target:a.getAttribute('href'),exists:!!document.getElementById(a.getAttribute('href').slice(1))})):[],sections:blocks.map(b=>({id:b.id,width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height,scroll:b.scrollWidth,client:b.clientWidth}))};
     });
     Object.assign(result,metrics);
     check(metrics.kind===sample.kind,'wrong record kind');check(metrics.profile===sample.profile,'wrong adaptive profile');check(metrics.headings===1&&metrics.headingWidth>0,'missing or duplicated heading');check(metrics.scrollWidth<=metrics.viewport+2,'horizontal page overflow');check(metrics.mediaHeight>20,'collapsed media');check(metrics.navLinks.length>0&&metrics.navLinks.every(l=>l.exists),'broken section navigation');check(new Set(metrics.sections.map(s=>s.id)).size===metrics.sections.length,'duplicate sections');check(metrics.sections.every(s=>s.height>0&&s.scroll<=s.client+3),'section content overflow');
     const image=dossier.getByTestId('detail-image');
     if(await image.count()){await image.evaluate(el=>Promise.race([el.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,2500))]));result.image=await image.evaluate(el=>({loaded:el.naturalWidth>0,alt:el.alt})).catch(()=>({loaded:false}));}
     const name=sample.size+'-'+sample.kind.toLowerCase().replace(/[^a-z0-9]+/g,'-');
     await page.screenshot({path:path.join(out,name+'-opening.png'),animations:'disabled',timeout:20000});
     const content=dossier.locator('.record-reading-grid');if(await content.count()){await content.scrollIntoViewIfNeeded();await page.screenshot({path:path.join(out,name+'-content.png'),animations:'disabled',timeout:20000});}
     check(result.errors.length===0,'runtime errors');
    }catch(e){result.issues.push(String(e));}finally{await context.close();report.push(result);console.log('DOSSIER_VISUAL '+JSON.stringify({kind:sample.kind,size:sample.size,path:sample.path,issues:result.issues,image:result.image}));}
   }
  }
  await Promise.all(Array.from({length:availableParallelism()>=4?4:2},worker));
  await fs.writeFile(path.join(out,'report.json'),JSON.stringify({release:release.commit,types:samples.length,checks:report.length,failed:report.filter(r=>r.issues.length).length,report},null,2));
  console.log('DOSSIER_VISUAL_TOTAL '+JSON.stringify({types:samples.length,checks:report.length,failed:report.filter(r=>r.issues.length).length}));
  assert.equal(report.filter(r=>r.issues.length).length,0,'Category visual QA has findings');
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
