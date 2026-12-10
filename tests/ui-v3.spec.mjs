import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {createWebServer} from '../scripts/serve-web.mjs';
const production=process.env.BETWEEN_UI_MODE==='production';
async function start(page,name='Our Story') {
  if (page.url().startsWith('http://127.0.0.1:3100/')) await page.locator('#nav-discover').click();
  else await page.goto('/');
  await page.locator('.scene-pagination').getByRole('button',{name,exact:true}).click();
  await page.locator('#start-experience').click();
  await expect(page.locator('.setup-options, #setup-room, #husband-name, #wife-name')).toHaveCount(0);
  await page.locator('#adult-consent').check();
  await page.locator('#begin-game').click();
  await expect(page.locator('#game-page')).toBeVisible();
}
async function step(page) {
  if(await page.locator('#privacy-continue').isVisible())return page.locator('#privacy-continue').click();
  if(await page.locator('[data-path=heart]').isVisible())return page.locator('[data-path=heart]').click();
  if(await page.locator('#reveal-card').isVisible())return page.locator('#reveal-card').click();
  if(await page.locator('.door-choice').first().isVisible())return page.locator('.door-choice').first().click();
  if(await page.locator('#next-round').isVisible())return page.locator('#next-round').click();
  if(await page.locator('.option').first().isVisible())return page.locator('.option').first().click();
  if(await page.locator('#answer-text').isVisible()) {
    await page.locator('#answer-text').fill('Private words for this test only');
    if(await page.locator('#memory-date').isVisible())await page.locator('#memory-date').fill('2020-06-01');
    return page.locator('#submit-answer').click();
  }
  const agree=page.getByRole('button',{name:'Comfortable, I agree',exact:true});
  if(await agree.isVisible())return agree.click();
  if(await page.locator('#start-timer').isVisible()) {await page.locator('#start-timer').click();await page.clock.fastForward(181000);return;}
  const judge=page.getByRole('button',{name:'We got it',exact:true});
  if(await judge.isVisible())return judge.click();
  if(await page.locator('#done-card').isVisible())return page.locator('#done-card').click();
  const order=page.getByRole('button',{name:'Check the order',exact:true});
  if(await order.isVisible())return order.click();
  const now=page.getByRole('button',{name:'Now',exact:true});
  if(await now.isVisible())return now.click();
  const time=page.getByRole('button',{name:'Agree to this time',exact:true});
  if(await time.isVisible()){await time.click();await page.clock.fastForward(15000);return;}
  if(await page.locator('#reveal-messages').isVisible())return page.locator('#reveal-messages').click();
  throw Error('No playable action: '+await page.locator('#main').innerText());
}
for(const name of ['Our Story','On Your Mind','Between the Lines','First Moments','Unspoken','In Sync','Your Moment','Behind the Curtain','Just for You','After Hours']) {
  test('V3 completes all five real rounds: '+name,async({page},info)=>{
    test.skip(production&&!['Our Story','On Your Mind','Unspoken'].includes(name),'Paid access is tested in the review build.');
    await page.clock.install();await start(page,name);
    const errors=[];page.on('pageerror',error=>errors.push(error.message));
    let steps=0;
    while(!await page.locator('.completion').isVisible()&&steps++<100)await step(page);
    await expect(page.locator('.score-number')).toHaveText('5');
    await expect(page.locator('#save-keepsake')).toBeVisible();
    await expect(page.locator('#main')).not.toContainText('Private words');
    expect(errors).toEqual([]);
    await page.screenshot({path:info.outputPath('completed-'+name.replaceAll(' ','-')+'.png'),fullPage:true});
  });
}
test('first secret reveal needs no names or expanded settings and is fast',async({page})=>{
  const begin=Date.now();await start(page);await page.locator('#reveal-card').click();
  await expect(page.locator('.option')).toHaveCount(3);
  expect(Date.now()-begin).toBeLessThan(60000);
  await page.locator('.option').first().click();await expect(page.locator('#prompt-text')).toHaveCount(0);
  await expect(page.locator('.answer-result')).toHaveCount(0);
});
test('background and browser history show a neutral privacy screen',async({page})=>{
  await start(page,'On Your Mind');await page.locator('#reveal-card').click();
  const text=await page.locator('#prompt-text').innerText();
  await page.evaluate(()=>window.dispatchEvent(new PopStateEvent('popstate')));
  await expect(page.locator('#privacy-cover')).toBeVisible();
  await expect(page.locator('#app')).toBeHidden();
  await expect(page.locator('#privacy-cover')).not.toContainText(text);
  await page.locator('#privacy-continue').click();await expect(page.locator('#prompt-text')).toHaveText(text);
});
test('analytics opt-in and privacy-safe export can be erased',async({page})=>{
  await page.goto('/');await page.locator('#nav-settings').click();
  await expect(page.locator('#analytics-consent')).not.toBeChecked();
  await page.locator('#analytics-consent').check();
  await start(page,'On Your Mind');await page.locator('#reveal-card').click();
  await page.locator('#nav-settings').click();
  const downloadPromise=page.waitForEvent('download');await page.locator('#export-analytics').click();
  const file=await (await downloadPromise).path();const exported=JSON.parse(await readFile(file,'utf8'));
  expect(exported.events.some(event=>event.name==='first_reveal_completed')).toBe(true);
  expect(JSON.stringify(exported)).not.toMatch(/"players"|"answers"|"text"|"relationshipAge"/);
  await page.locator('#analytics-consent').uncheck();await expect(page.locator('#export-analytics')).toHaveCount(0);
});
test('root HTML uses hashed assets and shows the build identity',async({page,request})=>{
  const build=await (await request.get('/build-info.json')).json();
  const html=await (await request.get('/')).text();
  expect(html).toContain(build.script);expect(build.script).toMatch(/^world-[A-Z0-9]+\.mjs$/);
  expect(html).toContain(build.style);expect(build.content).toMatch(/library-[a-f0-9]+\.json/);
  await page.goto('/');await page.locator('#nav-settings').click();await expect(page.locator('#build-identity')).toContainText(build.buildId);
});

test('an installed V2 worker migrates the canonical root without clearing user storage',async({browser,browserName})=>{
  test.skip(browserName!=='chromium','Service-worker migration is exercised in Chromium; physical Safari remains a device gate.');
  const server=createWebServer();
  const serve=server.listeners('request')[0];server.removeAllListeners('request');
  let legacy=true;
  const oldHTML='<title>Old edition</title><h1 id="legacy">Old edition</h1><script>navigator.serviceWorker.register("./sw.js").then(r=>r.update())</script>';
  const oldWorker=`self.addEventListener('install',e=>e.waitUntil(caches.open('between-world-v2-test').then(c=>c.put('./index.html',new Response(${JSON.stringify(oldHTML)},{headers:{'Content-Type':'text/html'}}))).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(caches.open('between-world-v2-test').then(c=>c.match('./index.html')))});`;
  server.on('request',(request,response)=>{
    const path=new URL(request.url,'http://localhost').pathname;
    if(legacy&&(path==='/'||path==='/sw.js')) {
      response.writeHead(200,{'Content-Type':path==='/sw.js'?'text/javascript':'text/html','Cache-Control':'no-store'}).end(path==='/sw.js'?oldWorker:oldHTML);
    } else serve(request,response);
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const context=await browser.newContext({locale:'en-US',serviceWorkers:'allow',reducedMotion:'reduce'});
  const page=await context.newPage();
  try {
    await page.goto('http://127.0.0.1:'+server.address().port+'/');
    await page.evaluate(()=>navigator.serviceWorker.ready);
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
    await page.evaluate(()=>localStorage.setItem('migration-preserved','yes'));
    await expect(page.locator('#legacy')).toBeVisible();
    legacy=false;
    await page.evaluate(async()=>{const registration=await navigator.serviceWorker.getRegistration();await registration.update()});
    await expect(page.locator('#start-experience')).toBeVisible({timeout:30000});
    expect(await page.evaluate(()=>localStorage.getItem('migration-preserved'))).toBe('yes');
    expect(await page.evaluate(()=>caches.keys())).not.toContain('between-world-v2-test');
    await context.setOffline(true);await page.reload();
    await expect(page.locator('#start-experience')).toBeVisible();
  } finally {await context.close();await new Promise(resolve=>server.close(resolve));}
});
