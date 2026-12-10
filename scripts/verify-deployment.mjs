import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const base=new URL(process.argv[2] ?? 'https://fahad627.github.io/Ggg/');
const expected=JSON.parse(await readFile(new URL('../dist/build-info.json',import.meta.url),'utf8'));
const actual=await (await fetch(new URL('build-info.json',base),{cache:'no-store'})).json();
if(actual.buildId!==expected.buildId||actual.sourceCommit!==expected.sourceCommit||actual.reviewBuild!==false)throw Error('The live build is not this verified production artifact');
for(const [file,metadata] of Object.entries(expected.assets)) {
  const response=await fetch(new URL(file,base),{cache:'no-store'});
  if(!response.ok)throw Error('Missing deployed asset '+file);
  const bytes=Buffer.from(await response.arrayBuffer());
  if(createHash('sha256').update(bytes).digest('hex')!==metadata.sha256)throw Error('Deployed bytes differ: '+file);
}
const html=await (await fetch(base,{cache:'no-store'})).text();
if(!html.includes(actual.script)||!html.includes(actual.style)||!html.includes('data-build="'+actual.buildId+'"'))throw Error('The canonical root is serving an outdated shell');
console.log(JSON.stringify({verified:true,buildId:actual.buildId,sourceCommit:actual.sourceCommit,assets:Object.keys(expected.assets).length,url:base.href}));
