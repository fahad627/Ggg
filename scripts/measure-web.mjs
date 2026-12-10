import {chromium} from '@playwright/test';
import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import {createWebServer} from './serve-web.mjs';
const info=JSON.parse(fs.readFileSync('dist/build-info.json'));
const sizes=Object.fromEntries(Object.keys(info.assets).map(file=>{const b=fs.readFileSync('dist/'+file);return [file,{bytes:b.length,gzipBytes:gzipSync(b).length}]}));
const server=createWebServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||undefined,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const runs=[];
try {
 for(let i=0;i<3;i++) {
  const context=await browser.newContext({locale:'en-US',viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const page=await context.newPage(),cdp=await context.newCDPSession(page);
  await cdp.send('Performance.enable');await cdp.send('Network.enable');await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:100000});await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));const start=Date.now();
  await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.locator('#start-experience').waitFor();
  const interactiveMs=Date.now()-start;
  const heap=async()=> (await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='JSHeapUsedSize')?.value;
  const initialHeap=await heap();
  for(let j=0;j<10;j++){await page.locator('#nav-settings').click();await page.locator('#nav-discover').click();}
  runs.push({interactiveMs,heapInitialBytes:initialHeap,heapAfter20NavigationsBytes:await heap(),errors});
  await context.close();
 }
 const report={buildId:info.buildId,reviewBuild:info.reviewBuild,browser:await browser.version(),scenario:'Linux software-rendered Chromium, 390x844, 4x CPU slowdown, 150ms latency, 200000 bytes/sec downstream, reduced motion, no service worker, three cold contexts. Not an iPhone battery or human usability result.',sizes,runs};
 fs.mkdirSync('docs/v3/evidence',{recursive:true});fs.writeFileSync('docs/v3/evidence/performance.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}finally{await browser.close();await new Promise(r=>server.close(r));}
