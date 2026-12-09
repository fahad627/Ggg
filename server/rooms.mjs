import http from 'node:http';
import https from 'node:https';
import { createCipheriv, createDecipheriv, createHash, randomBytes, randomInt } from 'node:crypto';
import { chmod, mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ROLES = ['husband', 'wife'];
const MAX_LIFETIME = 2 * 60 * 60 * 1000;
const MAX_IDLE = 30 * 60 * 1000;
const MAX_BODY = 16 * 1024;
const ALLOWED_EVENTS = new Set([
  'reveal', 'answer', 'guess', 'judge', 'consent', 'order', 'start-timer', 'timer-expired', 'done',
  'skip', 'next', 'choose-door', 'set-reveal-time', 'reveal-messages', 'delete-messages', 'end',
]);
const FREE_GAMES = new Set(['mind', 'unspoken', 'story']);

class RequestError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

function tokenHash(token) {
  return createHash('sha256').update(token).digest('hex');
}

function createCode() {
  return Array.from({ length: 8 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join('');
}

function parseName(value) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > 40 || /[\u0000-\u001f\u007f]/u.test(value)) {
    throw new RequestError(400, 'INVALID_NAME', 'Choose a name between 1 and 40 characters.');
  }
  return value.trim();
}

function parseRole(value) {
  if (!ROLES.includes(value)) throw new RequestError(400, 'INVALID_ROLE', 'Choose husband or wife.');
  return value;
}

function requireConsent(input) {
  if (input.privateAnswersConsent !== true) {
    throw new RequestError(400, 'CONSENT_REQUIRED', 'Agree to transmit session choices and written answers to this room server.');
  }
}

function parseSettings(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new RequestError(400, 'INVALID_SETTINGS', 'Settings must be an object.');
  }
  const settings = {
    relationshipAge: input.relationshipAge ?? 1,
    rounds: input.rounds ?? 10,
    level: input.level ?? 5,
    durationMinutes: input.durationMinutes ?? 15,
    sound: input.sound === true,
    haptics: input.haptics === true,
  };
  if (!Number.isInteger(settings.relationshipAge) || settings.relationshipAge < 1 || settings.relationshipAge > 5 ||
      !Number.isInteger(settings.rounds) || settings.rounds < 5 || settings.rounds > 50 ||
      !Number.isInteger(settings.level) || settings.level < 1 || settings.level > 5 ||
      ![0, 5, 15, 30, 60].includes(settings.durationMinutes)) {
    throw new RequestError(400, 'INVALID_SETTINGS', 'Check relationship length, rounds, level, and duration.');
  }
  for (const key of ['excludedTags', 'preferredTags']) {
    const values = input[key] ?? [];
    if (!Array.isArray(values) || values.length > 20 || values.some(value => typeof value !== 'string' || value.length > 60)) {
      throw new RequestError(400, 'INVALID_SETTINGS', 'Content preferences must be short tag lists.');
    }
    settings[key] = [...new Set(values)];
  }
  return settings;
}

async function readJSON(request) {
  const type = request.headers['content-type']?.split(';')[0];
  if (type !== 'application/json') throw new RequestError(415, 'JSON_REQUIRED', 'Use application/json.');
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY) throw new RequestError(413, 'BODY_TOO_LARGE', 'The request is too large.');
    chunks.push(chunk);
  }
  let data;
  try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new RequestError(400, 'INVALID_JSON', 'The request contains invalid JSON.'); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new RequestError(400, 'INVALID_JSON', 'Use a JSON object.');
  return data;
}

function encryptRooms(data, key) {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from('between-us-rooms-v1'));
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(data), 'utf8'), cipher.final()]);
  return JSON.stringify({ format: 1, iv: iv.toString('base64'), tag: cipher.getAuthTag().toString('base64'), ciphertext: ciphertext.toString('base64') });
}

function decryptRooms(text, key) {
  const envelope = JSON.parse(text);
  if (envelope.format !== 1) throw new Error('Unsupported room storage format.');
  const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(envelope.iv, 'base64'));
  decipher.setAAD(Buffer.from('between-us-rooms-v1'));
  decipher.setAuthTag(Buffer.from(envelope.tag, 'base64'));
  return JSON.parse(Buffer.concat([decipher.update(Buffer.from(envelope.ciphertext, 'base64')), decipher.final()]).toString('utf8'));
}

/** Creates an HTTP(S) server. Production must provide TLS directly or use a trusted TLS reverse proxy. */
export async function createRoomServer(config = {}) {
  const engine = config.engine ?? await import('../core/game-engine.mjs');
  const library = config.library ?? JSON.parse(await readFile(new URL('../content/library.json', import.meta.url), 'utf8'));
  const production = config.production ?? process.env.NODE_ENV === 'production';
  const clock = config.clock ?? Date.now;
  const lifetime = Math.min(config.lifetimeMs ?? MAX_LIFETIME, MAX_LIFETIME);
  const idleTime = Math.min(config.idleMs ?? MAX_IDLE, MAX_IDLE);
  const maxRooms = config.maxRooms ?? 1000;
  const storagePath = config.storagePath ? resolve(config.storagePath) : null;
  const keyInput = config.storageKey ?? process.env.ROOM_STORAGE_KEY;
  const storageKey = Buffer.isBuffer(keyInput) ? keyInput : keyInput ? Buffer.from(keyInput, 'base64') : null;
  const origins = new Set(config.origins ?? []);
  const trustProxy = config.trustProxy === true;
  const rooms = new Map();
  const tokens = new Map();
  const limits = new Map();
  let persistence = Promise.resolve();
  let operations = Promise.resolve();

  if (storagePath && storageKey?.length !== 32) throw new Error('ROOM_STORAGE_KEY must decode to 32 bytes.');
  if (production && (!storagePath || storageKey?.length !== 32)) throw new Error('Production rooms require encrypted persistence and a 32-byte storage key.');
  if (production && origins.size === 0) throw new Error('Production rooms require an explicit list of allowed web origins.');
  if (lifetime <= 0 || idleTime <= 0) throw new Error('Room expiry durations must be positive.');

  function removeRoom(code) {
    const room = rooms.get(code);
    if (!room) return;
    for (const player of Object.values(room.members)) if (player) tokens.delete(player.tokenHash);
    rooms.delete(code);
  }

  function sweep() {
    let changed = false;
    for (const [code, room] of rooms) {
      if (clock() >= room.expiresAt || clock() - room.lastSeenAt >= idleTime) {
        removeRoom(code);
        changed = true;
      }
    }
    for (const [key, entry] of limits) if (clock() >= entry.until) limits.delete(key);
    return changed;
  }

  async function persist() {
    if (!storagePath) return;
    const snapshot = structuredClone([...rooms.values()]);
    const task = persistence.then(async () => {
      const directory = dirname(storagePath);
      await mkdir(directory, { recursive: true, mode: 0o700 });
      await chmod(directory, 0o700);
      const temporary = storagePath + '.' + randomBytes(6).toString('hex') + '.tmp';
      try {
        await writeFile(temporary, encryptRooms(snapshot, storageKey), { mode: 0o600, flag: 'wx' });
        await rename(temporary, storagePath);
        await chmod(storagePath, 0o600);
      } finally {
        await rm(temporary, { force: true });
      }
    });
    persistence = task.catch(() => {});
    await task;
  }

  if (storagePath) {
    let saved;
    try { saved = await readFile(storagePath, 'utf8'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (saved) {
      const restored = decryptRooms(saved, storageKey);
      if (!Array.isArray(restored)) throw new Error('Invalid room storage.');
      for (const room of restored) {
        if (!/^[A-Z2-9]{8}$/.test(room.code) || !room.members || !room.state) throw new Error('Invalid stored room.');
        room.state = engine.restoreSession ? engine.restoreSession(JSON.stringify(room.state)) : room.state;
        rooms.set(room.code, room);
        for (const role of ROLES) {
          if (room.members[role]) tokens.set(room.members[role].tokenHash, { code: room.code, role });
        }
      }
      sweep();
      await persist();
    }
  }

  function limit(key, count, period) {
    if (!limits.has(key) && limits.size >= 10_000) throw new RequestError(503, 'SERVER_BUSY', 'Please try again shortly.');
    let entry = limits.get(key);
    if (!entry || clock() >= entry.until) entry = { count: 0, until: clock() + period };
    entry.count += 1;
    limits.set(key, entry);
    if (entry.count > count) throw new RequestError(429, 'RATE_LIMITED', 'Too many requests. Try again shortly.');
  }

  function authenticate(request) {
    const bearer = request.headers.authorization;
    if (!bearer?.startsWith('Bearer ') || bearer.length > 160) throw new RequestError(401, 'INVALID_TOKEN', 'Reconnect using your saved room token.');
    const entry = tokens.get(tokenHash(bearer.slice(7)));
    const room = entry && rooms.get(entry.code);
    if (!room) throw new RequestError(401, 'INVALID_TOKEN', 'This room has expired or its token is invalid.');
    return { room, role: entry.role };
  }

  function snapshot(room, role) {
    return {
      room: {
        code: room.code, role,
        players: Object.fromEntries(ROLES.map(key => [key, room.members[key]?.name ?? ''])),
        joined: ROLES.every(key => Boolean(room.members[key])),
        expiresAt: room.expiresAt,
        idleExpiresAt: Math.min(room.expiresAt, room.lastSeenAt + idleTime),
        version: room.state.version,
      },
      state: engine.publicView(room.state, role),
    };
  }

  function member(role, name) {
    const token = randomBytes(32).toString('base64url');
    return { token, record: { role, name, tokenHash: tokenHash(token) } };
  }

  async function handle(request, response) {
    response.setHeader('Content-Type', 'application/json; charset=utf-8');
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Vary', 'Origin');
    const origin = request.headers.origin;
    try {
      if (origin && !origins.has(origin)) throw new RequestError(403, 'ORIGIN_DENIED', 'This web origin is not allowed.');
      if (origin) response.setHeader('Access-Control-Allow-Origin', origin);
      if (production && !request.socket.encrypted && !(trustProxy && request.headers['x-forwarded-proto'] === 'https')) {
        throw new RequestError(400, 'HTTPS_REQUIRED', 'Use an HTTPS connection.');
      }
      if (request.method === 'OPTIONS') {
        response.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
        response.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
        response.writeHead(204).end();
        return;
      }
      const ip = trustProxy ? String(request.headers['x-forwarded-for'] ?? request.socket.remoteAddress).split(',')[0].trim() : request.socket.remoteAddress;
      limit('all:' + ip, config.requestsPerMinute ?? 120, 60_000);
      if (sweep()) await persist();
      const path = new URL(request.url, 'http://localhost').pathname;
      let payload;
      let status = 200;

      if (request.method === 'GET' && path === '/health') {
        payload = { status: 'ok' };
      } else if (request.method === 'POST' && path === '/v1/rooms') {
        limit('create:' + ip, config.createsPerHour ?? 10, 60 * 60_000);
        const input = await readJSON(request);
        requireConsent(input);
        const role = parseRole(input.role);
        const name = parseName(input.name);
        const settings = parseSettings(input.settings);
        if (!FREE_GAMES.has(input.gameId)) throw new RequestError(403, 'ENTITLEMENT_REQUIRED', 'This server currently supports the included free experiences. Paid rooms require publisher entitlement verification.');
        if (rooms.size >= maxRooms) throw new RequestError(503, 'ROOM_CAPACITY', 'Rooms are busy. Please try again later.');
        const freeContent = library.filter(card => card.premium === false);
        if (input.gameId === 'story') {
          settings.level = 1;
          settings.maxStage = 1;
        }
        settings.players = { husband: role === 'husband' ? name : 'Husband', wife: role === 'wife' ? name : 'Wife' };
        let code;
        do { code = createCode(); } while (rooms.has(code));
        const player = member(role, name);
        const room = {
          code, createdAt: clock(), lastSeenAt: clock(), expiresAt: clock() + lifetime,
          members: { [role]: player.record },
          state: engine.createSession(input.gameId, settings, freeContent, []),
        };
        rooms.set(code, room);
        tokens.set(player.record.tokenHash, { code, role });
        try { await persist(); }
        catch (error) { removeRoom(code); throw error; }
        status = 201;
        payload = { token: player.token, ...snapshot(room, role) };
      } else if (request.method === 'POST' && path === '/v1/rooms/join') {
        limit('join:' + ip, config.joinsPerMinute ?? 6, 60_000);
        const input = await readJSON(request);
        requireConsent(input);
        const role = parseRole(input.role);
        const name = parseName(input.name);
        const code = typeof input.code === 'string' ? input.code.trim().toUpperCase() : '';
        const room = /^[A-Z2-9]{8}$/.test(code) ? rooms.get(code) : null;
        if (!room) throw new RequestError(404, 'ROOM_NOT_FOUND', 'Check the room code or ask for a new room.');
        if (room.members[role]) throw new RequestError(409, 'ROLE_TAKEN', 'This role is already in the room. Choose the other role or reconnect with your token.');
        const player = member(role, name);
        const previous = structuredClone(room);
        room.members[role] = player.record;
        room.lastSeenAt = clock();
        room.state = {
          ...room.state,
          settings: { ...room.state.settings, players: Object.fromEntries(ROLES.map(key => [key, room.members[key]?.name ?? key])) },
        };
        tokens.set(player.record.tokenHash, { code, role });
        try { await persist(); }
        catch (error) {
          rooms.set(code, previous);
          tokens.delete(player.record.tokenHash);
          throw error;
        }
        payload = { token: player.token, ...snapshot(room, role) };
      } else if (request.method === 'GET' && path === '/v1/rooms/state') {
        const { room, role } = authenticate(request);
        const shouldPersist = clock() - room.lastSeenAt >= 60_000;
        room.lastSeenAt = clock();
        if (shouldPersist) await persist();
        payload = snapshot(room, role);
      } else if (request.method === 'POST' && path === '/v1/rooms/events') {
        const { room, role } = authenticate(request);
        const input = await readJSON(request);
        if (!Number.isInteger(input.expectedVersion)) throw new RequestError(400, 'VERSION_REQUIRED', 'Provide the last observed room version.');
        if (input.expectedVersion !== room.state.version) throw new RequestError(409, 'STALE_VERSION', 'The room has changed. Refresh the state before trying again.');
        if (!ROLES.every(key => room.members[key])) throw new RequestError(409, 'WAITING_FOR_PARTNER', 'Wait for your partner to join.');
        if (!input.event || typeof input.event !== 'object' || Array.isArray(input.event) || !ALLOWED_EVENTS.has(input.event.type)) {
          throw new RequestError(400, 'INVALID_EVENT', 'Choose a supported game action.');
        }
        const event = { ...input.event, role, now: clock(), expectedVersion: input.expectedVersion };
        const previous = room.state;
        room.state = engine.transition(room.state, event);
        room.lastSeenAt = clock();
        if (room.state.status === 'ended') {
          removeRoom(room.code);
          try { await persist(); }
          catch (error) {
            room.state = previous;
            rooms.set(room.code, room);
            for (const key of ROLES) tokens.set(room.members[key].tokenHash, { code: room.code, role: key });
            throw error;
          }
          payload = { ended: true };
        } else {
          try { await persist(); }
          catch (error) { room.state = previous; throw error; }
          payload = snapshot(room, role);
        }
      } else if (request.method === 'DELETE' && path === '/v1/rooms') {
        const { room } = authenticate(request);
        removeRoom(room.code);
        try { await persist(); }
        catch (error) {
          rooms.set(room.code, room);
          for (const key of ROLES) if (room.members[key]) tokens.set(room.members[key].tokenHash, { code: room.code, role: key });
          throw error;
        }
        payload = { ended: true };
      } else {
        throw new RequestError(404, 'NOT_FOUND', 'Unknown endpoint.');
      }
      response.writeHead(status).end(JSON.stringify(payload));
    } catch (error) {
      const clientError = error instanceof RequestError || typeof error.code === 'string' && error.name === 'EngineError';
      const status = error instanceof RequestError ? error.status : clientError ? error.code === 'WRONG_ROLE' ? 403 : 400 : 500;
      if (status === 429) response.setHeader('Retry-After', '60');
      response.writeHead(status).end(JSON.stringify({ error: {
        code: clientError ? error.code : 'SERVER_ERROR',
        message: clientError ? error.message : 'The room could not be saved. Please try again.',
      } }));
    }
  }

  const schedule = (request, response) => {
    const task = operations.then(() => handle(request, response));
    operations = task.catch(() => {});
  };
  const server = config.tls ? https.createServer(config.tls, schedule) : http.createServer(schedule);
  server.requestTimeout = 15_000;
  server.headersTimeout = 10_000;
  const sweeper = setInterval(() => {
    const task = operations.then(async () => { if (sweep()) await persist(); });
    operations = task.catch(() => {});
  }, Math.min(idleTime, 60_000));
  sweeper.unref();
  server.on('close', () => clearInterval(sweeper));
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const production = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT ?? 8787);
  const server = await createRoomServer({
    production,
    storagePath: process.env.ROOM_STORAGE_PATH,
    origins: (process.env.ALLOWED_ORIGINS ?? '').split(',').map(value => value.trim()).filter(Boolean),
    trustProxy: process.env.TRUST_PROXY === 'true',
  });
  server.listen(port, process.env.HOST ?? '127.0.0.1', () => {
    process.stdout.write('Between Us room server is listening.\n');
  });
}
