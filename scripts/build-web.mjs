import {build} from 'esbuild';
import {readFile,writeFile,cp,mkdir,rm,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const destination=path.join(root,'dist');
const review=process.argv.includes('--review');
await rm(destination,{recursive:true,force:true});
await mkdir(path.join(destination,'assets/fonts'),{recursive:true});
const library=JSON.parse(await readFile(path.join(root,'content/library.json'),'utf8'));
if(library.length<1000) throw new Error('The release needs at least 1000 reviewed interactions.');
const digest = value => createHash('sha256').update(value).digest('hex').slice(0,12);
const libraryFile = 'content/library-'+digest(JSON.stringify(library))+'.json';
async function sourceFiles(folder) {
  const entries = await readdir(path.join(root,folder),{withFileTypes:true});
  const nested = await Promise.all(entries.map(entry=>entry.isDirectory()?sourceFiles(path.join(folder,entry.name)):[path.join(folder,entry.name)]));
  return nested.flat();
}
const inputHash=createHash('sha256').update(String(review));
for(const name of [...await sourceFiles('web'),...await sourceFiles('core'),...await sourceFiles('content'),'index.html','scripts/build-web.mjs','package-lock.json'].sort()) inputHash.update(name).update(await readFile(path.join(root,name)));
const buildId=inputHash.digest('hex').slice(0,12);
const result=await build({entryPoints:{world:path.join(root,'web/app.mjs')},bundle:true,splitting:true,format:'esm',target:['safari17','chrome120'],outdir:destination,entryNames:'[name]-[hash]',chunkNames:'chunks/[name]-[hash]',outExtension:{'.js':'.mjs'},minify:true,metafile:true,legalComments:'eof',define:{__REVIEW_BUILD__:JSON.stringify(review),__BUILD_ID__:JSON.stringify(buildId),__CONTENT_URL__:JSON.stringify('./'+libraryFile)}});
const entry=Object.entries(result.metafile.outputs).find(([,info])=>info.entryPoint?.endsWith('web/app.mjs'))[0];
const scriptFile=path.relative(destination,path.resolve(entry));
const css=await readFile(path.join(root,'web/world.css'));
const styleFile='world-'+digest(css)+'.css';
await writeFile(path.join(destination,styleFile),css);
// Transitional aliases let an old document load while its service worker migrates.
await cp(path.join(destination,scriptFile),path.join(destination,'world.mjs'));
await writeFile(path.join(destination,'world.css'),css);
let html=await readFile(path.join(root,'index.html'),'utf8');
html=html.replace('<html ', '<html data-build="'+buildId+'" data-review="'+review+'" ')
  .replace('/* BETWEEN_UPDATE_BOOTSTRAP */', await readFile(path.join(root,'web/update-bootstrap.js'),'utf8'));
html=html.replace('./world.mjs','./'+scriptFile).replace('./world.css','./'+styleFile);
await writeFile(path.join(destination,'index.html'),html);
await writeFile(path.join(destination,'update.html'),(await readFile(path.join(root,'web/update-recovery.html'),'utf8')).replaceAll('__BUILD__',buildId));
await cp(path.join(root,'assets'),path.join(destination,'assets'),{recursive:true});
await cp(path.join(root,'content/library.json'),path.join(destination,'content/library.json'),{recursive:false,force:true}).catch(async error=>{
  if(error.code!=='ENOENT') throw error;
  await mkdir(path.join(destination,'content'),{recursive:true});
  await cp(path.join(root,'content/library.json'),path.join(destination,'content/library.json'));
});
const fontRoot=path.join(root,'node_modules/@fontsource-variable/noto-sans-arabic');
for(const subset of ['arabic','latin']) await cp(path.join(fontRoot,`files/noto-sans-arabic-${subset}-wght-normal.woff2`),path.join(destination,'assets/fonts',`noto-sans-arabic-${subset}-wght-normal.woff2`));
await cp(path.join(fontRoot,'LICENSE'),path.join(destination,'assets/fonts/LICENSE.txt'));
await mkdir(path.join(destination,'marketing'),{recursive:true});
for(const file of ['world-for-two.webp','message-capsules.webp','mystery-doors.webp']) {
  try { await cp(path.join(root,'marketing/visuals',file),path.join(destination,'marketing',file)); }
  catch(error) {if(error.code!=='ENOENT') throw error;}
}
const manifest={id:'./',name:'بيننا | Between Us',short_name:'بيننا',start_url:'./',scope:'./',display:'standalone',background_color:'#101C35',theme_color:'#101C35',lang:'ar',icons:[192,512].map(size=>({src:`assets/app-icon-${size}.png`,sizes:`${size}x${size}`,type:'image/png',purpose:'any'}))};
await writeFile(path.join(destination,'manifest.webmanifest'),JSON.stringify(manifest,null,2)+'\n');

function escape(text){return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');}
function inline(text){
  return escape(text).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" rel="noopener">$1</a>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
}
function markdown(text){
  const blocks=text.trim().split(/\n\s*\n/);
  return blocks.map(block=>{
    if(/^#{1,3} /.test(block)) {const level=block.match(/^#+/)[0].length;return `<h${level}>${inline(block.replace(/^#+ /,''))}</h${level}>`;}
    const lines=block.split('\n');
    if(lines.every(line=>/^[-*] /.test(line))) return '<ul>'+lines.map(line=>`<li>${inline(line.slice(2))}</li>`).join('')+'</ul>';
    if(lines.every(line=>/^\d+\. /.test(line))) return '<ol>'+lines.map(line=>`<li>${inline(line.replace(/^\d+\. /,''))}</li>`).join('')+'</ol>';
    if(lines[0].startsWith('|')) return '<div style="overflow:auto"><table>'+lines.filter(line=>!/^\|[- :|]+\|$/.test(line)).map((line,index)=>'<tr>'+line.split('|').slice(1,-1).map(cell=>`<${index===0?'th':'td'}>${inline(cell.trim())}</${index===0?'th':'td'}>`).join('')+'</tr>').join('')+'</table></div>';
    return '<p>'+lines.map(inline).join('<br>')+'</p>';
  }).join('\n');
}
const page=(title,body,extra='')=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} | بيننا</title><link rel="stylesheet" href="./world.css"><style>body{background:#101c35}.source-copy table{border-collapse:collapse;min-width:600px}.source-copy td,.source-copy th{border:1px solid #91c9e83a;padding:12px;text-align:start}.source-copy img{max-width:100%;border-radius:25px}.source-copy h1{line-height:1.6}body:has(.landing){background:radial-gradient(ellipse at top,#213e54,#101c35 70%)}.landing .hero-art{width:100%;aspect-ratio:16/9;object-fit:cover}.landing header{display:flex;justify-content:space-between;align-items:center;padding:12px 0 35px}.landing .hero-title{font-size:clamp(2.4rem,8vw,5rem);margin:24px 0 10px}.landing .subhead{color:#91c9e8;max-width:620px;font-size:1.2rem}.landing .primary{margin:20px 0 35px}.landing section{margin-block:40px}.landing .game-description{padding:18px 0;border-bottom:1px solid #91c9e833}.landing .game-description h3{color:#91c9e8}.landing footer{border-top:1px solid #91c9e833;padding:30px 0}.landing .facts{display:flex;gap:24px;flex-wrap:wrap;color:#a8d5ba}.source-copy [lang=en]{direction:ltr;text-align:left}</style>${extra}</head><body><main class="source-copy">${body}</main></body></html>`;
for(const [name,title] of [['privacy','الخصوصية | Privacy'],['terms','شروط الاستخدام | Terms']]) {
  const text=await readFile(path.join(root,'docs',name+'.md'),'utf8');
  await writeFile(path.join(destination,name+'.html'),page(title,markdown(text)+'<p><a href="./">بيننا | Between Us</a></p>'));
}
const faq=await readFile(path.join(root,'marketing/faq.md'),'utf8');
await writeFile(path.join(destination,'faq.html'),page('أسئلة شائعة | FAQ',markdown(faq)+'<p><a href="./">بيننا | Between Us</a></p>'));
const support=`<h1>نسمعكم | We are listening</h1><p>للمساعدة أو الإبلاغ عن مشكلة، افتحوا بلاغًا في مستودع المشروع. اذكروا إصدار الجهاز واسم التجربة والخطوات. البلاغات عامة، فخلّوا أسماءكم ورسائلكم وإجاباتكم الخاصة خارجها.</p><p lang="en">For help, open an issue in the project repository with your device version, experience name, and the steps you took. Issues are public, so keep names, messages, and private answers out of the report.</p><p><a href="https://github.com/fahad627/Ggg/issues">افتحوا بلاغًا | Open an issue</a></p><h2>ما نسمع الصوت | No sound</h2><p>تأكدوا من تشغيل الصوت داخل التطبيق ومن وضع الجهاز الصامت. جميع الألعاب تسمح بالتخطي. تقدرون تحذفون بيانات اللعب من الإعدادات.</p><p lang="en">Check the in-app sound setting and your device’s silent mode. You can skip any interaction and erase game data in Settings.</p><p><a href="./faq.html">الأسئلة الشائعة | FAQ</a> · <a href="./privacy.html">الخصوصية | Privacy</a> · <a href="./">بيننا | Between Us</a></p>`;
await writeFile(path.join(destination,'support.html'),page('الدعم | Support',support));
const {games}=await import('../web/catalog.mjs');
const landing=`<div class="landing"><header><strong>بيننا | Between Us</strong><a href="./support.html">الدعم | Support</a></header><p class="subhead">عالم خاص لشخصين · A world for two</p><h1 class="hero-title">كل ليلة لها حكاية.</h1><p class="subhead">عشر تجارب مختلفة تفتح سوالفكم، تضحّككم، وتترك لكم وقتًا على راحتكم.</p><p lang="en">Ten distinct experiences for conversation, laughter, and time together at your own pace.</p><a class="primary warm" href="./">جرّبوا الألعاب المجانية · Play free</a><img class="hero-art" src="./marketing/world-for-two.webp" alt="جزر خيالية مضيئة متصلة بجسور فوق عالم ليلي" loading="eager"><p class="small muted">رسم ترويجي أصلي لعالم بيننا · Original campaign artwork</p><section><div class="facts"><span>١٠ تجارب · 10 experiences</span><span>${library.length} تفاعل أصلي · original interactions</span><span>عربي + English</span></div><h2>اختاروا حكايتكم</h2>${games.map(game=>`<div class="game-description"><h3>${escape(game.name.ar)} | ${escape(game.name.en)}</h3><p>${escape(game.line.ar)}</p><p lang="en">${escape(game.line.en)}</p></div>`).join('')}</section><section><h2>على جهازكم، وعلى راحتكم.</h2><p>اللعب المحلي بدون حسابات أو إعلانات، ويعمل دون نت بعد التحميل الأول. كل بطاقة تبقى مخفية لين يفتحها صاحب الدور. تقدرون تحفظون جلساتكم وتكملونها أو تحذفون بياناتها.</p><p lang="en">Local play needs no account or ads and works offline after the first download. Each prompt stays hidden until its player opens it. Save a session for later or erase its data.</p></section><section><h2>جرّبوا قبل ما تختارون النسخة الكاملة</h2><p>على بالك ونظرة تكفي متاحتان مجانًا، ومعهما بداية حكايتنا. النسخة الكاملة مخطط لها كشراء مرة واحدة داخل تطبيق iPhone. السعر المقترح ١٩٫٩٩ ريال ويعتمد بعد مراجعة الجدوى وإعداد المتجر.</p><p lang="en">On Your Mind and Unspoken are free, alongside the first Our Story island. The full iPhone edition is planned as a one-time purchase. The proposed SAR 19.99 price is subject to commercial review and store configuration.</p><p class="notice">نسخة iPhone قيد التجهيز للنشر. اللعب من جوالين يحتاج خدمة غرف مهيأة، وهو حاليًا متاح للاختبار على خادم يحدده الناشر. · The iPhone release is being prepared. Two-phone play needs a configured room service and is currently available for testing with a publisher-provided server.</p></section><footer><a href="./faq.html">الأسئلة الشائعة | FAQ</a> · <a href="./privacy.html">الخصوصية | Privacy</a> · <a href="./terms.html">الشروط | Terms</a> · <a href="./support.html">الدعم | Support</a></footer></div>`;
await writeFile(path.join(destination,'about.html'),page('عالم خاص لشخصين | A World for Two',landing));
// Keep the old deep link working, but the root is the canonical updated experience.
await cp(path.join(destination,'index.html'),path.join(destination,'v2.html'));
await cp(path.join(destination,'content/library.json'),path.join(destination,libraryFile));
for(const name of ['privacy','terms','support','faq','about']) {
  const file=path.join(destination,name+'.html');
  await writeFile(file,(await readFile(file,'utf8')).replace('./world.css','./'+styleFile));
}
const chunks=Object.keys(result.metafile.outputs).map(file=>'./'+path.relative(destination,path.resolve(file)));
const coreAssets=['./assets/audio/a-world-for-two.mp3','./assets/licenses/three-MIT.txt','./assets/fonts/LICENSE.txt','./','./index.html','./v2.html',...chunks,'./'+styleFile,'./'+libraryFile,'./manifest.webmanifest','./assets/brand-mark.svg','./assets/app-icon-192.png','./assets/app-icon-512.png','./assets/fonts/noto-sans-arabic-arabic-wght-normal.woff2','./assets/fonts/noto-sans-arabic-latin-wght-normal.woff2','./privacy.html','./terms.html','./support.html','./faq.html'];
const hash=createHash('sha256').update('v3-mobile-update-recovery-1');
for(const asset of coreAssets.filter(asset=>asset!=='./')) hash.update(await readFile(path.join(destination,asset)));
const cache='between-world-v3-'+hash.digest('hex').slice(0,12);
const requiredAssets=['./','./index.html','./'+scriptFile,'./'+styleFile,'./'+libraryFile];
const worker=`const BUILD=${JSON.stringify(buildId)};const CACHE=${JSON.stringify(cache)};const ASSETS=${JSON.stringify(coreAssets)};const REQUIRED=${JSON.stringify(requiredAssets)};
async function cacheAsset(cache,path,timeout){const abort=new AbortController();const timer=setTimeout(()=>abort.abort(),timeout);try{const response=await fetch(new Request(path,{cache:'reload',signal:abort.signal}));if(!response.ok)throw Error('Unavailable asset '+path);await cache.put(path,response);}finally{clearTimeout(timer);}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.all(REQUIRED.map(path=>cacheAsset(cache,path,15000)));await Promise.allSettled(ASSETS.filter(path=>!REQUIRED.includes(path)).map(path=>cacheAsset(cache,path,4000)));await self.skipWaiting();})()));
self.addEventListener('message',e=>{if(e.data?.type==='BETWEEN_GET_VERSION')e.ports[0]?.postMessage({type:'BETWEEN_VERSION',buildId:BUILD});if(e.data?.type==='BETWEEN_SKIP_WAITING')self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys();
 const old=keys.filter(k=>(k.startsWith('between-world-')||k.startsWith('baynana-'))&&k!==CACHE);
 const legacy=old.some(k=>!k.startsWith('between-world-v3-'));
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
 if(old.length)for(const client of await self.clients.matchAll({type:'window'})){
   if(!client.url.startsWith(self.registration.scope))continue;
   if(new URL(client.url).pathname.endsWith('/update.html'))continue;
   if(legacy){client.navigate(client.url).catch(()=>{});}else{client.postMessage({type:'BETWEEN_UPDATE',buildId:BUILD});}
 }
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const url=new URL(e.request.url);
 if(!url.href.startsWith(self.registration.scope))return;
 if(e.request.mode!=='navigate'&&(e.request.cache==='reload'||e.request.cache==='no-store'))return;
 if(e.request.mode==='navigate'){
   e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Navigation unavailable');return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;
 }
 if(url.pathname.endsWith('/build-info.json')||url.pathname.endsWith('/sw.js'))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});`;
await writeFile(path.join(destination,'sw.js'),worker);
let sourceCommit='local';try{sourceCommit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();}catch{}
const info={version:'3.0.0-beta.1',buildId,sourceCommit,reviewBuild:review,contentCount:library.length,cache,script:scriptFile,style:styleFile,content:libraryFile,
  assets: Object.fromEntries(await Promise.all([...chunks.map(file=>file.slice(2)),styleFile,libraryFile,'index.html','sw.js','update.html'].map(async file=>[file,{sha256:createHash('sha256').update(await readFile(path.join(destination,file))).digest('hex'),bytes:(await readFile(path.join(destination,file))).length}])))};
await writeFile(path.join(destination,'build-info.json'),JSON.stringify(info,null,2)+'\n');
console.log(`Built ${review?'review':'production'} ${info.version} (${buildId}), ${library.length} interactions; ${scriptFile}.`);
