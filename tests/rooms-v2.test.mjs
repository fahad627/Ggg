import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { request as secureRequest } from 'node:https';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createRoomServer } from '../server/rooms.mjs';
import { RoomClient, RoomError } from '../core/room-client.mjs';

test('default room transport preserves the browser global fetch receiver', async () => {
  const original = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async function () {
    assert.equal(this, globalThis);
    calls += 1;
    return { ok: true, json: async () => ({ token: 'test-token', room: { version: 0 }, state: { version: 0 } }) };
  };
  try {
    const client = new RoomClient('https://rooms.example.com');
    await client.create({ gameId: 'mind', role: 'husband', name: 'Player', privateAnswersConsent: true });
    assert.equal(calls, 1);
    client.disconnect();
  } finally {
    globalThis.fetch = original;
  }
});

const choices = [
  { id: 'coffee', label: { ar: 'قهوة', en: 'Coffee' } },
  { id: 'walk', label: { ar: 'تمشية', en: 'A walk' } },
  { id: 'home', label: { ar: 'جلسة بالبيت', en: 'Time at home' } },
];
const library = ['mind', 'unspoken', 'story'].flatMap(game => Array.from({ length: 8 }, (_, index) => ({
  id: `${game}-${index}`, game, stage: 1, age: 0,
  kind: game === 'mind' ? 'choice' : game === 'unspoken' ? 'action' : 'question',
  title: { ar: 'لحظة لنا', en: 'A moment for us' },
  text: { ar: `سؤال خاص ${index}`, en: `Private prompt ${game} ${index}` },
  options: game === 'mind' ? choices : undefined,
  duration: 30, tags: ['connection'], role: 'either', premium: false,
})));
library.push({ ...library[0], id: 'paid-story', game: 'story', stage: 5, premium: true });

async function start(config = {}) {
  const server = await createRoomServer({ library, ...config });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const endpoint = `${config.tls ? 'https' : 'http'}://127.0.0.1:${server.address().port}`;
  return { server, endpoint, async close() { await new Promise(resolve => server.close(resolve)); } };
}

async function request(endpoint, method, path, body, token, extraHeaders = {}) {
  const response = await fetch(endpoint + path, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}), ...extraHeaders },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: response.status, data: await response.json(), response };
}

async function pair(endpoint, gameId = 'mind') {
  const husband = await request(endpoint, 'POST', '/v1/rooms', {
    gameId, role: 'husband', name: 'فهد', settings: { rounds: 5 }, privateAnswersConsent: true,
  });
  assert.equal(husband.status, 201);
  const wife = await request(endpoint, 'POST', '/v1/rooms/join', {
    code: husband.data.room.code, role: 'wife', name: 'شريكتي', privateAnswersConsent: true,
  });
  assert.equal(wife.status, 200);
  return { husband: husband.data, wife: wife.data };
}

async function event(endpoint, player, type, rest = {}) {
  const current = await request(endpoint, 'GET', '/v1/rooms/state', undefined, player.token);
  return request(endpoint, 'POST', '/v1/rooms/events', {
    expectedVersion: current.data.room.version, event: { type, ...rest },
  }, player.token);
}

test('room creation needs explicit consent, validates settings, and rejects unverified paid access', async () => {
  const app = await start();
  try {
    const base = { gameId: 'mind', role: 'husband', name: 'Husband' };
    assert.equal((await request(app.endpoint, 'POST', '/v1/rooms', base)).data.error.code, 'CONSENT_REQUIRED');
    assert.equal((await request(app.endpoint, 'POST', '/v1/rooms', { ...base, privateAnswersConsent: true, settings: { rounds: -1 } })).status, 400);
    assert.equal((await request(app.endpoint, 'POST', '/v1/rooms', { ...base, privateAnswersConsent: true, gameId: 'afterhours', premium: true })).data.error.code, 'ENTITLEMENT_REQUIRED');
    assert.equal((await request(app.endpoint, 'POST', '/v1/rooms', { ...base, privateAnswersConsent: true, name: 'x'.repeat(41) })).status, 400);
  } finally { await app.close(); }
});

test('codes grant one vacant role; room tokens authorize reconnects without a login', async () => {
  const app = await start();
  try {
    const { husband, wife } = await pair(app.endpoint);
    assert.match(husband.room.code, /^[A-HJ-NP-Z2-9]{8}$/);
    assert.match(husband.token, /^[A-Za-z0-9_-]{43}$/);
    assert.notEqual(husband.token, wife.token);
    assert.equal(wife.room.joined, true);
    assert.equal(wife.room.players.husband, 'فهد');
    assert.equal(wife.room.players.wife, 'شريكتي');
    const extra = await request(app.endpoint, 'POST', '/v1/rooms/join', { code: husband.room.code, role: 'wife', name: 'third', privateAnswersConsent: true });
    assert.equal(extra.data.error.code, 'ROLE_TAKEN');
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, husband.room.code)).status, 401);
    const client = new RoomClient(app.endpoint);
    const reconnected = await client.reconnect(wife.token);
    assert.equal(reconnected.room.role, 'wife');
    assert.equal(reconnected.room.code, husband.room.code);
    client.disconnect();
  } finally { await app.close(); }
});

test('hidden prompts, private answers, simultaneous reveal, and role authorization use the real engine', async () => {
  const app = await start();
  try {
    const { husband, wife } = await pair(app.endpoint);
    assert.ok(!JSON.stringify(wife.state).includes('Private prompt'));
    const denied = await event(app.endpoint, wife, 'reveal', { role: 'husband' });
    assert.equal(denied.status, 403);
    const revealed = await event(app.endpoint, husband, 'reveal');
    assert.equal(revealed.status, 200);
    const waitingPartner = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token);
    assert.equal(waitingPartner.data.state.current, null);
    assert.equal((await event(app.endpoint, husband, 'answer', { value: 'coffee' })).status, 200);
    const beforeGuess = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token);
    assert.ok(!Object.values(beforeGuess.data.state.answers ?? {}).includes('coffee'));
    assert.equal((await event(app.endpoint, wife, 'reveal')).status, 200);
    const compared = await event(app.endpoint, wife, 'guess', { value: 'coffee' });
    assert.equal(compared.status, 200);
    assert.equal(compared.data.state.result.match, true);
    assert.equal(compared.data.state.score.matches, 1);
    assert.deepEqual(compared.data.state.result.answers, { husband: 'coffee', wife: 'coffee' });
  } finally { await app.close(); }
});

test('a mime prompt stays hidden from the guessing partner after performer reveal', async () => {
  const app = await start();
  try {
    const { husband, wife } = await pair(app.endpoint, 'unspoken');
    const performer = await event(app.endpoint, husband, 'reveal');
    assert.ok(JSON.stringify(performer.data.state).includes('Private prompt unspoken'));
    const guesser = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token);
    assert.ok(!JSON.stringify(guesser.data.state).includes('Private prompt unspoken'));
    const earlyTimer = await event(app.endpoint, husband, 'timer-expired', { now: Date.now() + 999999 });
    assert.equal(earlyTimer.status, 400);
    assert.equal((await event(app.endpoint, husband, 'start-timer')).status, 200);
    assert.equal((await event(app.endpoint, wife, 'guess', { value: 'A friendly gesture' })).status, 200);
    const judged = await event(app.endpoint, husband, 'judge', { success: true });
    assert.equal(judged.status, 200);
    assert.equal(judged.data.state.result.success, true);
    assert.equal((await event(app.endpoint, husband, 'next')).status, 200);
  } finally { await app.close(); }
});

test('concurrent submissions have one winner and a stale-version response, with no double transition', async () => {
  const app = await start();
  try {
    const { husband } = await pair(app.endpoint);
    const state = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, husband.token);
    const body = { expectedVersion: state.data.room.version, event: { type: 'reveal' } };
    const results = await Promise.all([request(app.endpoint, 'POST', '/v1/rooms/events', body, husband.token), request(app.endpoint, 'POST', '/v1/rooms/events', body, husband.token)]);
    assert.deepEqual(results.map(result => result.status).sort(), [200, 409]);
    assert.equal(results.find(result => result.status === 409).data.error.code, 'STALE_VERSION');
    const refreshed = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, husband.token);
    assert.equal(refreshed.data.room.version, state.data.room.version + 1);
  } finally { await app.close(); }
});

test('server timestamps prevent timer fast-forwarding from a client', async () => {
  let now = 1_000_000;
  const app = await start({ clock: () => now });
  try {
    const { husband } = await pair(app.endpoint, 'unspoken');
    await event(app.endpoint, husband, 'reveal');
    assert.equal((await event(app.endpoint, husband, 'start-timer', { now: 0 })).status, 200);
    const tooEarly = await event(app.endpoint, husband, 'timer-expired', { now: now + 999999 });
    assert.equal(tooEarly.data.error.code, 'TIMER_RUNNING');
    now += 31_000;
    assert.equal((await event(app.endpoint, husband, 'timer-expired', { now: 0 })).status, 200);
  } finally { await app.close(); }
});

test('ending a room invalidates both tokens and removes the join code', async () => {
  const app = await start();
  try {
    const { husband, wife } = await pair(app.endpoint);
    assert.equal((await request(app.endpoint, 'DELETE', '/v1/rooms', undefined, wife.token)).data.ended, true);
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, husband.token)).status, 401);
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token)).status, 401);
    const joinAgain = await request(app.endpoint, 'POST', '/v1/rooms/join', { code: husband.room.code, role: 'wife', name: 'Wife', privateAnswersConsent: true });
    assert.equal(joinAgain.data.error.code, 'ROOM_NOT_FOUND');
  } finally { await app.close(); }
});

test('idle expiry and absolute room expiry are enforced despite reconnect attempts', async () => {
  let now = 1_000_000;
  const app = await start({ clock: () => now, idleMs: 1000, lifetimeMs: 5000 });
  try {
    const first = await pair(app.endpoint);
    now += 1001;
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, first.husband.token)).status, 401);
    const second = await pair(app.endpoint);
    for (let i = 0; i < 4; i++) {
      now += 900;
      assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, second.husband.token)).status, 200);
    }
    now += 1401;
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, second.husband.token)).status, 401);
  } finally { await app.close(); }
});

test('encrypted persistence survives a restart and deletes completed room data', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'between-us-rooms-'));
  const storagePath = join(directory, 'private', 'rooms.enc');
  const storageKey = randomBytes(32);
  let app;
  try {
    app = await start({ storagePath, storageKey });
    const { husband, wife } = await pair(app.endpoint);
    await event(app.endpoint, husband, 'reveal');
    await event(app.endpoint, husband, 'answer', { value: 'coffee' });
    const stored = await readFile(storagePath, 'utf8');
    assert.ok(!stored.includes('coffee'));
    assert.ok(!stored.includes(husband.token));
    assert.ok(!stored.includes('فهد'));
    assert.equal((await stat(storagePath)).mode & 0o777, 0o600);
    await app.close();
    app = await start({ storagePath, storageKey });
    const restored = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, husband.token);
    assert.equal(restored.status, 200);
    const guest = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token);
    assert.ok(!Object.values(guest.data.state.answers ?? {}).includes('coffee'));
    await request(app.endpoint, 'DELETE', '/v1/rooms', undefined, husband.token);
    await app.close();
    app = await start({ storagePath, storageKey });
    assert.equal((await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, wife.token)).status, 401);
  } finally {
    await app?.close();
    await rm(directory, { recursive: true, force: true });
  }
});

test('brute-force joins and excess creation are rate limited', async () => {
  const app = await start({ joinsPerMinute: 2, createsPerHour: 1 });
  try {
    await pair(app.endpoint);
    const input = { code: 'ABCDEFGH', role: 'wife', name: 'Wife', privateAnswersConsent: true };
    assert.equal((await request(app.endpoint, 'POST', '/v1/rooms/join', input)).status, 404);
    const denied = await request(app.endpoint, 'POST', '/v1/rooms/join', input);
    assert.equal(denied.status, 429);
    assert.equal(denied.response.headers.get('Retry-After'), '60');
    const createAgain = await request(app.endpoint, 'POST', '/v1/rooms', { gameId: 'mind', role: 'husband', name: 'Husband', privateAnswersConsent: true });
    assert.equal(createAgain.status, 429);
  } finally { await app.close(); }
});

test('CORS, body limits, malformed JSON and production settings fail safely', async () => {
  await assert.rejects(createRoomServer({ library, production: true }), /encrypted persistence/);
  assert.throws(() => new RoomClient('http://example.com'), RoomError);
  assert.throws(() => new RoomClient(''), error => error.code === 'ENDPOINT_REQUIRED');
  const app = await start({ origins: ['https://example.com'] });
  try {
    assert.equal((await request(app.endpoint, 'GET', '/health', undefined, undefined, { Origin: 'https://evil.example' })).status, 403);
    const allowed = await request(app.endpoint, 'GET', '/health', undefined, undefined, { Origin: 'https://example.com' });
    assert.equal(allowed.response.headers.get('Access-Control-Allow-Origin'), 'https://example.com');
    const oversized = await request(app.endpoint, 'POST', '/v1/rooms', { text: 'x'.repeat(17000) });
    assert.equal(oversized.status, 413);
    const malformed = await fetch(app.endpoint + '/v1/rooms', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{' });
    assert.equal(malformed.status, 400);
    const notJSON = await fetch(app.endpoint + '/v1/rooms', { method: 'POST', body: '{}' });
    assert.equal(notJSON.status, 415);
  } finally { await app.close(); }
});


test('direct production HTTPS uses a verified certificate and production HTTP is refused', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'between-us-tls-'));
  let secureApp;
  let plainApp;
  try {
    const keyFile = join(directory, 'test.key');
    const certFile = join(directory, 'test.crt');
    execFileSync('openssl', [
      'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1',
      '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1',
      '-keyout', keyFile, '-out', certFile,
    ], { stdio: 'ignore' });
    const key = await readFile(keyFile);
    const cert = await readFile(certFile);
    const storageKey = randomBytes(32);
    secureApp = await start({
      production: true, origins: ['https://example.com'],
      storagePath: join(directory, 'tls-data', 'rooms.enc'), storageKey,
      tls: { key, cert },
    });
    const response = await new Promise((resolve, reject) => {
      const request = secureRequest(secureApp.endpoint + '/health', { ca: cert }, response => {
        const chunks = [];
        response.on('data', chunk => chunks.push(chunk));
        response.on('end', () => resolve({ status: response.statusCode, data: JSON.parse(Buffer.concat(chunks)) }));
      });
      request.on('error', reject);
      request.end();
    });
    assert.equal(response.status, 200);
    assert.equal(response.data.status, 'ok');
    plainApp = await start({
      production: true, origins: ['https://example.com'],
      storagePath: join(directory, 'plain-data', 'rooms.enc'), storageKey,
    });
    const rejected = await request(plainApp.endpoint, 'GET', '/health');
    assert.equal(rejected.data.error.code, 'HTTPS_REQUIRED');
  } finally {
    await secureApp?.close();
    await plainApp?.close();
    await rm(directory, { recursive: true, force: true });
  }
});

test('room client creates, joins, resynchronizes a stale action, and reports a real disconnection', async () => {
  const app = await start();
  const first = new RoomClient(app.endpoint);
  const second = new RoomClient(app.endpoint);
  try {
    const created = await first.create({ gameId: 'mind', role: 'husband', name: 'Husband', settings: { rounds: 5 }, privateAnswersConsent: true });
    await second.join({ code: created.room.code, role: 'wife', name: 'Wife', privateAnswersConsent: true });
    assert.equal('token' in first.snapshot, false);
    await first.send({ type: 'reveal' });
    await assert.rejects(second.send({ type: 'reveal' }), error => error.code === 'STALE_VERSION' && error.status === 409);
    await first.send({ type: 'answer', value: 'home' });
    const latest = await second.getState();
    assert.equal(latest.state.current, null);
    await second.send({ type: 'reveal' });
    const result = await second.send({ type: 'guess', value: 'home' });
    assert.equal(result.state.result.match, true);
    await app.close();
    await assert.rejects(first.getState(), error => error.code === 'CONNECTION_LOST');
  } finally {
    first.disconnect();
    second.disconnect();
    await app.close();
  }
});

test('room persistence rejects an incorrect key and tampering instead of silently resetting data', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'between-us-integrity-'));
  const storagePath = join(directory, 'private', 'rooms.enc');
  const storageKey = randomBytes(32);
  let app;
  try {
    await assert.rejects(createRoomServer({ library, storagePath, storageKey: Buffer.alloc(8) }), /32 bytes/);
    app = await start({ storagePath, storageKey });
    await pair(app.endpoint);
    await app.close();
    await assert.rejects(start({ storagePath, storageKey: randomBytes(32) }));
    const envelope = JSON.parse(await readFile(storagePath, 'utf8'));
    const bytes = Buffer.from(envelope.ciphertext, 'base64');
    bytes[0] ^= 1;
    envelope.ciphertext = bytes.toString('base64');
    const { writeFile } = await import('node:fs/promises');
    await writeFile(storagePath, JSON.stringify(envelope));
    await assert.rejects(start({ storagePath, storageKey }));
  } finally {
    await app?.close();
    await rm(directory, { recursive: true, force: true });
  }
});

test('free story rooms use stage one only and ignore client attempts to unlock later stages', async () => {
  const app = await start();
  try {
    const first = await request(app.endpoint, 'POST', '/v1/rooms', {
      gameId: 'story', role: 'husband', name: 'Husband', privateAnswersConsent: true,
      settings: { rounds: 5, maxStage: 5, level: 5, premium: true },
    });
    assert.equal(first.status, 201);
    const second = await request(app.endpoint, 'POST', '/v1/rooms/join', {
      code: first.data.room.code, role: 'wife', name: 'Wife', privateAnswersConsent: true,
    });
    assert.equal(second.status, 200);
    for (let round = 0; round < 5; round++) {
      const player = round % 2 === 0 ? first.data : second.data;
      const opened = await event(app.endpoint, player, 'reveal');
      assert.equal(opened.status, 200);
      assert.equal(opened.data.state.current.stage, 1);
      assert.equal(opened.data.state.current.premium, false);
      const advanced = await event(app.endpoint, player, 'done');
      assert.equal(advanced.status, 200);
    }
    const final = await request(app.endpoint, 'GET', '/v1/rooms/state', undefined, first.data.token);
    assert.equal(final.data.state.status, 'complete');
  } finally { await app.close(); }
});
