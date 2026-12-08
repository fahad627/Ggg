import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';

const require = createRequire(import.meta.url);
const { chromium, webkit } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const mime = { html: 'text/html', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', svg: 'image/svg+xml' };
let server;
let browser;
let url;
let originUnavailable = false;

before(async () => {
  server = createServer(async (request, response) => {
    if (originUnavailable) {
      response.destroy();
      return;
    }
    const path = (new URL(request.url, 'http://localhost').pathname).replace(/^\/Ggg\//, '') || 'index.html';
    if (!/^[a-z\d.-]+$/i.test(path)) {
      response.writeHead(404).end();
      return;
    }
    try {
      const content = await readFile(new URL('../' + path, import.meta.url));
      response.writeHead(200, { 'Content-Type': mime[path.split('.').at(-1)] || 'application/octet-stream' }).end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  url = `http://127.0.0.1:${server.address().port}/Ggg/`;
  const engine = process.env.PLAYWRIGHT_ENGINE === 'webkit' ? webkit : chromium;
  browser = await engine.launch({ executablePath: process.env.PLAYWRIGHT_EXECUTABLE || undefined });
});

after(async () => {
  await browser?.close();
  server?.close();
});

async function open(locale, options = {}) {
  const context = await browser.newContext({ locale, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url);
  await page.waitForFunction(() => !document.querySelector('#start').disabled);
  return { context, page, errors };
}

async function start(page, age = '3') {
  await page.locator('#age').selectOption(age);
  await page.locator('#adult').check();
  await page.locator('#start').click();
  await page.locator('#round-title').waitFor();
}

test('Arabic and English sessions preserve the same card and recover from cancel', async () => {
  const { context, page, errors } = await open('ar-SA');
  try {
    assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
    await page.locator('#start').click();
    assert.equal(await page.locator('#play').isVisible(), false);
    await start(page);
    assert.equal(await page.locator('#reveal').innerText(), 'دور الزوج');
    assert.equal(await page.locator('#prompt').isVisible(), false);
    assert.equal(await page.locator('#instruction').textContent(), '');
    assert.equal(await page.locator('#done').isDisabled(), true);
    assert.equal(await page.evaluate(() => localStorage.getItem('baynana.history.v2')), null);
    await page.locator('#language').click();
    assert.equal(await page.locator('#reveal').innerText(), 'Husband’s turn');
    assert.equal(await page.locator('#prompt').isVisible(), false);
    await page.locator('#reveal').click();
    const historyBefore = await page.evaluate(() => localStorage.getItem('baynana.history.v2'));
    assert.equal(JSON.parse(historyBefore).length, 1);
    assert.equal(await page.locator('html').getAttribute('dir'), 'ltr');
    assert.match(await page.locator('#instruction').innerText(), /[A-Za-z]/);
    assert.equal(await page.evaluate(() => localStorage.getItem('baynana.history.v2')), historyBefore);
    await page.locator('#exit').click();
    await page.getByRole('button', { name: 'Keep playing' }).click();
    assert.equal(await page.locator('#round-title').innerText(), 'The little things you love');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('12-round game completes with hidden envelope, timer, skip and history reset', async () => {
  const { context, page, errors } = await open('en-US');
  try {
    await page.clock.install();
    await start(page, '5');
    await page.locator('#reveal').click();
    await page.locator('#done').click();
    assert.equal(await page.locator('#turn').innerText(), 'Together');
    assert.equal(await page.locator('#prompt').isVisible(), false);
    assert.equal(await page.locator('#timer').isVisible(), false);
    await page.locator('#reveal').click();
    await page.locator('#timer').click();
    assert.equal(await page.locator('#timer').innerText(), '30');
    await page.clock.fastForward(31_000);
    assert.equal(await page.locator('#timer').innerText(), 'Restart timer');
    await page.locator('#pass').click();
    assert.equal(await page.locator('#timer').isVisible(), false);
    assert.equal(await page.locator('#reveal').innerText(), 'Wife’s turn');
    assert.equal(await page.locator('#instruction').textContent(), '');
    await page.locator('#reveal').click();
    await page.locator('#done').click();
    assert.equal(await page.locator('#prompt').isVisible(), false);
    assert.equal(await page.locator('#done').isDisabled(), true);
    await page.locator('#reveal').click();
    assert.equal(await page.locator('#done').isDisabled(), false);
    await page.locator('#done').click();
    for (let round = 5; round <= 12; round++) {
      assert.equal(await page.locator('#prompt').isVisible(), false);
      assert.equal(await page.locator('#instruction').textContent(), '');
      assert.equal(await page.locator('#done').isDisabled(), true);
      await page.locator('#reveal').click();
      await page.locator('#done').click();
    }
    assert.equal(await page.locator('#summary').innerText(), '11 of 12 cards completed · 1 skipped');
    await page.locator('#privacy').click();
    await page.locator('#clear').click();
    assert.equal(await page.evaluate(() => localStorage.getItem('baynana.history.v2')), null);
    await page.getByRole('button', { name: 'Close' }).click();
    await page.locator('#again').click();
    assert.equal(await page.locator('#count').innerText(), '1 / 12');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});

test('service worker enables offline reload, privacy and play under a subpath', async () => {
  const { context, page, errors } = await open('en-US');
  try {
    await page.locator('#offline').waitFor({ timeout: 20_000 });
    originUnavailable = true;
    await assert.rejects(fetch(url + 'uncached'));
    await page.reload();
    await page.waitForFunction(() => !document.querySelector('#start').disabled);
    await start(page, '2');
    await page.locator('#reveal').click();
    await page.locator('#done').click();
    assert.equal(await page.locator('#count').innerText(), '2 / 12');
    await page.goto(url + 'privacy.html');
    assert.equal(await page.locator('h2').innerText(), 'Between Us privacy policy');
    assert.deepEqual(errors, []);
  } finally {
    originUnavailable = false;
    await context.close();
  }
});

test('small viewport, reduced motion and blocked storage preserve usability', async () => {
  const { context, page, errors } = await open('en-US', { viewport: { width: 320, height: 700 }, reducedMotion: 'reduce' });
  try {
    await page.addInitScript(() => {
      Storage.prototype.getItem = Storage.prototype.setItem = Storage.prototype.removeItem = () => { throw new Error('Blocked'); };
    });
    await page.reload();
    await start(page);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    assert.equal(await page.locator('#card').evaluate(node => getComputedStyle(node).animationName), 'none');
    await page.locator('#sound').click();
    assert.equal(await page.locator('#sound').getAttribute('aria-pressed'), 'true');
    assert.deepEqual(errors, []);
  } finally { await context.close(); }
});
