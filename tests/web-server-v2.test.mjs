import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, writeFile, mkdir, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createWebServer} from '../scripts/serve-web.mjs';

test('web server serves root and nested assets with a trailing directory separator', async () => {
  const directory=await mkdtemp(path.join(tmpdir(),'between-us-web-'));
  const root=path.join(directory,'public');
  await mkdir(root);
  await writeFile(path.join(root,'index.html'),'<h1>Between Us</h1>');
  await writeFile(path.join(root,'app.mjs'),'export const ready=true;');
  await writeFile(path.join(root,'sound.mp3'),new Uint8Array([1,2,3]));
  await writeFile(path.join(directory,'private.txt'),'private');
  const server=createWebServer(root+path.sep);
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin=`http://127.0.0.1:${server.address().port}`;
  try {
    const home=await fetch(origin+'/');
    assert.equal(home.status,200);
    assert.match(home.headers.get('content-type'),/text\/html/);
    assert.equal(await home.text(),'<h1>Between Us</h1>');
    const script=await fetch(origin+'/app.mjs');
    assert.equal(script.status,200);
    assert.match(script.headers.get('content-type'),/javascript/);
    assert.equal((await fetch(origin+'/sound.mp3')).headers.get('content-type'),'audio/mpeg');
    assert.equal((await fetch(origin+'/%2e%2e%2fprivate.txt')).status,403);
    assert.equal((await fetch(origin+'/missing')).status,404);
  } finally {
    await new Promise(resolve=>server.close(resolve));
    await rm(directory,{recursive:true,force:true});
  }
});
