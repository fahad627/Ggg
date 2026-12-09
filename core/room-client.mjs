export class RoomError extends Error {
  constructor(code, message, status = 0) {
    super(message);
    this.name = 'RoomError';
    this.code = code;
    this.status = status;
  }
}

/** HTTP polling client. The caller owns any explicit, secure credential persistence. */
export class RoomClient {
  #token = null;
  #timer = null;
  #generation = 0;

  constructor(endpoint, { fetchImpl = (...args) => globalThis.fetch(...args) } = {}) {
    if (!endpoint) throw new RoomError('ENDPOINT_REQUIRED', 'Add the publisher’s HTTPS room-server address in settings to play on two phones.');
    let parsed;
    try { parsed = new URL(endpoint); }
    catch { throw new RoomError('INVALID_ENDPOINT', 'Enter a valid HTTPS room-server address.'); }
    const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(parsed.hostname);
    if (parsed.username || parsed.password || parsed.search || parsed.hash || parsed.pathname !== '/' ||
        parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && loopback)) {
      throw new RoomError('INVALID_ENDPOINT', 'Use an HTTPS server origin. Plain HTTP is supported only on this device for development.');
    }
    this.endpoint = parsed.origin;
    this.fetchImpl = fetchImpl;
    this.version = null;
    this.snapshot = null;
  }

  async #request(method, path, body, authenticated = false) {
    if (authenticated && !this.#token) throw new RoomError('NOT_CONNECTED', 'Create, join, or reconnect to a room first.');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12_000);
    try {
      const response = await this.fetchImpl(this.endpoint + path, {
        method,
        headers: {
          ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(authenticated ? { Authorization: 'Bearer ' + this.#token } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        cache: 'no-store',
        credentials: 'omit',
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok) throw new RoomError(data.error?.code ?? 'REQUEST_FAILED', data.error?.message ?? 'The room request failed.', response.status);
      if (data.room && data.state) {
        this.version = data.room.version;
        this.snapshot = { room: data.room, state: data.state };
      }
      return data;
    } catch (error) {
      if (error instanceof RoomError) throw error;
      throw new RoomError('CONNECTION_LOST', 'Could not reach the room server. Check your connection, then reconnect.');
    } finally {
      clearTimeout(timeout);
    }
  }

  async create({ gameId, role, name, settings, privateAnswersConsent = false }) {
    this.stopPolling();
    const data = await this.#request('POST', '/v1/rooms', { gameId, role, name, settings, privateAnswersConsent });
    this.#token = data.token;
    return data;
  }

  async join({ code, role, name, privateAnswersConsent = false }) {
    this.stopPolling();
    const data = await this.#request('POST', '/v1/rooms/join', { code, role, name, privateAnswersConsent });
    this.#token = data.token;
    return data;
  }

  async reconnect(token) {
    if (typeof token !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(token)) throw new RoomError('INVALID_TOKEN', 'Use the room token saved on this device.');
    this.stopPolling();
    this.#token = token;
    return this.getState();
  }

  getState() {
    return this.#request('GET', '/v1/rooms/state', undefined, true);
  }

  async send(event, expectedVersion = this.version) {
    const result = await this.#request('POST', '/v1/rooms/events', { event, expectedVersion }, true);
    if (result.ended) this.disconnect();
    return result;
  }

  async end() {
    const result = await this.#request('DELETE', '/v1/rooms', undefined, true);
    this.disconnect();
    return result;
  }

  startPolling({ onState, onError, intervalMs = 2000 }) {
    this.stopPolling();
    const generation = this.#generation;
    const poll = async () => {
      try {
        const state = await this.getState();
        if (generation === this.#generation) onState?.(state);
      } catch (error) {
        if (generation === this.#generation) onError?.(error);
        if (error.status === 401 || error.status === 404) {
          this.stopPolling();
          return;
        }
      }
      if (generation === this.#generation) this.#timer = setTimeout(poll, Math.max(1000, intervalMs));
    };
    void poll();
  }

  stopPolling() {
    this.#generation += 1;
    clearTimeout(this.#timer);
    this.#timer = null;
  }

  disconnect() {
    this.stopPolling();
    this.#token = null;
    this.version = null;
    this.snapshot = null;
  }
}
