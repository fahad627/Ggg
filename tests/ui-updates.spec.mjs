import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {createWebServer} from '../scripts/serve-web.mjs';
const legacyWorker=await readFile(new URL('./fixtures/legacy-sw-v1.js',import.meta.url),'utf8');
const legacyV2HTML=await readFile(new URL('./fixtures/legacy-index-v2.html',import.meta.url),'utf8');
const modernHTML=await readFile(new URL('../dist/index.html',import.meta.url),'utf8');
const build=JSON.parse(await readFile(new URL('../dist/build-info.json',import.meta.url),'utf8'));
const legacyHTML='<title>Old installed game</title><h1 id="legacy">Old installed game</h1><script>navigator.serviceWorker.register("./sw.js")</script>';
async function fixture(mode='legacy',failure='optional') {
  const server=createWebServer(),serve=server.listeners('request')[0];server.removeAllListeners('request');
  let modern=false;
  server.on('request',(request,response)=>{
    const path=new URL(request.url,'http://localhost').pathname;
    if(!path.startsWith('/Ggg/'))return response.writeHead(404).end();
    const relative=path.slice(4);
    if(mode==='compat'&&!modern&&relative==='/') {
      modern=true;
      return response.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'}).end(legacyV2HTML);
    }
    if(mode==='legacy'&&!modern) {
      const body=relative==='/sw.js'?legacyWorker:['/','/index.html'].includes(relative)?legacyHTML:'/* legacy fixture asset */';
      return response.writeHead(200,{'Content-Type':relative==='/sw.js'?'text/javascript':'text/html','Cache-Control':'no-store'}).end(body);
    }
    if(mode==='restored'&&!modern) {
      if(relative==='/')return response.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'}).end(modernHTML.replace('data-build="'+build.buildId+'"','data-build="previous-build"'));
      if(relative==='/build-info.json')return response.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify({...build,buildId:'previous-build'}));
    }
    if(modern&&failure==='optional'&&/\/assets\/(fonts|audio)\//.test(relative))return response.writeHead(404).end();
    if(modern&&failure==='required'&&relative==='/'+build.content)return response.writeHead(503).end();
    request.url=request.url.slice(4);serve(request,response);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  return {base:'http://127.0.0.1:'+server.address().port+'/Ggg/',publish(){modern=true},close:()=>new Promise(resolve=>server.close(resolve))};
}
for(const failure of ['optional','required'])test('real V1 installed cache: '+failure+' asset failure during recovery',async({browser,browserName})=>{
  test.skip(browserName!=='chromium','Actual service-worker lifecycle is exercised in Chromium; restore checks also run in WebKit.');
  const site=await fixture('legacy',failure),context=await browser.newContext({locale:'en-US',serviceWorkers:'allow',reducedMotion:'reduce'});
  try{
    const old=await context.newPage();await old.goto(site.base);await old.evaluate(()=>navigator.serviceWorker.ready);await old.waitForFunction(()=>navigator.serviceWorker.controller!==null);
    await old.evaluate(async()=>{localStorage.setItem('preserve-private-save-marker','yes');await caches.open('unrelated-site-cache')});
    await expect(old.locator('#legacy')).toBeVisible();site.publish();
    const recovery=await context.newPage();await recovery.goto(site.base+'update.html');
    if(failure==='optional'){
      await expect(recovery).toHaveURL(site.base,{timeout:30000});await expect(recovery.locator('#start-experience')).toBeVisible();
      await expect(old.locator('#start-experience')).toBeVisible();
      expect(await recovery.evaluate(()=>localStorage.getItem('preserve-private-save-marker'))).toBe('yes');
      const keys=await recovery.evaluate(()=>caches.keys());expect(keys).not.toContain('baynana-release-22');expect(keys).toContain('unrelated-site-cache');
      await context.setOffline(true);await recovery.reload();await expect(recovery.locator('#start-experience')).toBeVisible();
    } else {
      await expect(recovery.locator('#retry')).toBeVisible({timeout:30000});await expect(recovery).toHaveURL(site.base+'update.html');
      await expect(old.locator('#legacy')).toBeVisible();expect(await old.evaluate(()=>caches.keys())).toContain('baynana-release-22');
      expect(await old.evaluate(()=>localStorage.getItem('preserve-private-save-marker'))).toBe('yes');
    }
  }finally{await context.close();await site.close()}
});
test('a restored old document checks for a newer release on pageshow without manual reload',async({browser})=>{
  const site=await fixture('restored','none'),context=await browser.newContext({locale:'en-US',serviceWorkers:'block',reducedMotion:'reduce'});
  try{
    const page=await context.newPage();await page.goto(site.base);await expect(page.locator('#start-experience')).toBeVisible();
    await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.build)).toBe('previous-build');
    site.publish();await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
    await expect(page.locator('html')).toHaveAttribute('data-build',build.buildId);
    await expect(page).toHaveURL(site.base);await expect(page.locator('#start-experience')).toBeVisible();
  }finally{await context.close();await site.close()}
});
test('focus and pageshow keep a current private handoff intact',async({page})=>{
  await page.goto('/');await page.locator('#start-experience').click();await page.locator('#adult-consent').check();await page.locator('#begin-game').click();
  await page.locator('#reveal-card').click();await page.locator('.option').first().click();
  await page.route('**/build-info.json',route=>route.fulfill({json:{...build,buildId:'stale-cdn-metadata'}}));
  const checkedShell=page.waitForResponse(response=>new URL(response.url()).pathname==='/index.html');
  await page.evaluate(()=>{window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));window.dispatchEvent(new Event('focus'))});
  await checkedShell;
  await expect(page.locator('#reveal-card')).toBeVisible();await expect(page.locator('#prompt-text')).toHaveCount(0);await expect(page.locator('.answer-result')).toHaveCount(0);
});
test('a cached V2 document loading the fixed-name module enters the current shell',async({browser})=>{
  const site=await fixture('compat','none'),context=await browser.newContext({locale:'en-US',serviceWorkers:'block',reducedMotion:'reduce'});
  try{
    const page=await context.newPage();await page.goto(site.base);
    await expect(page.locator('html')).toHaveAttribute('data-build',build.buildId);
    await expect(page.locator('#start-experience')).toBeVisible();await expect(page).toHaveURL(site.base);
  }finally{await context.close();await site.close()}
});
test('an update does not interrupt an unsubmitted private draft',async({page})=>{
  test.skip(process.env.BETWEEN_UI_MODE==='production','Private writing is exercised with paid access in the review build.');
  await page.goto('/');await page.locator('.scene-pagination').getByRole('button',{name:'Between the Lines',exact:true}).click();
  await page.locator('#start-experience').click();await page.locator('#adult-consent').check();await page.locator('#begin-game').click();await page.locator('#reveal-card').click();
  await page.locator('#answer-text').fill('UNSUBMITTED PRIVATE DRAFT');
  await page.evaluate(()=>window.dispatchEvent(new CustomEvent('between-update',{cancelable:true,detail:{recover:false}})));
  await expect(page.getByText('An update is ready. It will apply when you return to the menu.',{exact:true})).toBeVisible();
  await expect(page.locator('#answer-text')).toHaveValue('UNSUBMITTED PRIVATE DRAFT');
  const reloaded=page.waitForEvent('framenavigated',{predicate:frame=>frame===page.mainFrame()});
  await page.locator('#nav-discover').click();await reloaded;
  await expect(page.locator('#start-experience')).toBeVisible();await expect(page.locator('#resume-last')).toBeVisible();
});
