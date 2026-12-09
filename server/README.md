# Optional two-phone rooms

The local app works offline. This Node 24 service enables explicit, account-free two-phone sessions after a publisher provisions a reachable HTTPS host. The repository includes no live room-server URL and creates no paid account.

## Run locally

From the repository root, run `node server/rooms.mjs`. The default address is `http://127.0.0.1:8787`. Only the same machine can connect to that address. Use a TLS development proxy with an explicit allowed web origin to test two physical phones.

The service uses only Node built-ins. Its library is `content/library.json`, and its rules come from `core/game-engine.mjs`. Server-side rules govern turns, hidden answers, timing, and state versions.

## API

All requests containing a body use `application/json`. Tokens belong in the `Authorization: Bearer …` header. Names are at most 40 characters, request bodies at most 16 KB, and a room has one husband and one wife.

| Operation | Request | Response |
|---|---|---|
| `POST /v1/rooms` | `{gameId, role, name, settings, privateAnswersConsent: true}` | `{token, room, state}` |
| `POST /v1/rooms/join` | `{code, role, name, privateAnswersConsent: true}` | `{token, room, state}` |
| `GET /v1/rooms/state` | Bearer token | `{room, state}` |
| `POST /v1/rooms/events` | Bearer token and `{expectedVersion, event}` | `{room, state}` or `{ended: true}` |
| `DELETE /v1/rooms` | Bearer token | `{ended: true}` |
| `GET /health` | None | `{status: "ok"}` |

`room` contains `code`, `role`, `players`, `joined`, `version`, `expiresAt`, and `idleExpiresAt`. `state` is the actor-specific projection produced by `publicView`. An unguessable 256-bit token authorizes each device. The randomly generated eight-character code is used only to join an available role. Keep tokens private. Reconnecting reuses the device token, not the room code.

A `409 STALE_VERSION` response requires a fresh state request. The UI can then offer the action again. It must avoid automatically resubmitting an answer, as a prior request may already have succeeded. A `401 INVALID_TOKEN` means the room ended, expired, or the credentials are invalid. Events cannot start until both players join. The server supplies the authenticated role and clock, ignoring a client's attempted replacements.

Poll state at two-second intervals. Pause polling when the app is not active and reconnect on returning. Rooms expire after two hours regardless of activity, or thirty minutes without an authenticated request. Ending a room removes its current persisted state and invalidates both tokens. The app must ask before transmitting written answers because the server processes them to synchronize play.

## Production configuration

Set these environment variables in the hosting provider’s secret/configuration interface.

| Variable | Purpose |
|---|---|
| `NODE_ENV=production` | Enforces encrypted persistence, explicit origins, and HTTPS. |
| `ROOM_STORAGE_KEY` | A base64-encoded, cryptographically random 32-byte key. Store it as a secret, keep a recovery copy outside the repository, and never log it. |
| `ROOM_STORAGE_PATH` | A file inside a dedicated persistent data directory, for example `/var/lib/between-us/rooms.enc`. |
| `ALLOWED_ORIGINS` | Comma-separated exact browser origins, for example the deployed web app origin. |
| `TRUST_PROXY=true` | Enable only behind a trusted TLS proxy, with the Node listener unreachable from the public internet. The proxy must overwrite forwarding headers. |
| `HOST` | Defaults to `127.0.0.1`. Bind privately behind the proxy. |
| `PORT` | Defaults to `8787`. |

A container definition is included at `server/Dockerfile`. Build from the repository root with `docker build -f server/Dockerfile -t between-us-rooms .`, mount a persistent volume at `/var/lib/between-us`, and inject the key and allowed origins as runtime secrets/configuration. The container listens internally on port 8787 as a non-root user. Put it on a private network behind the TLS proxy. The Docker image has not been built in this execution environment.

Alternatively, pass TLS certificate options to `createRoomServer({tls, …})` for direct HTTPS. Keys and certificates remain outside this repository. Use a single server process with its persistent volume. The service serializes updates and atomically replaces an AES-256-GCM encrypted file. File and directory permissions are set to 0600 and 0700 respectively. It refuses to start with an invalid storage key or unrecognized storage format.

The server can read in-flight answers to apply game rules. This is transport encryption and authenticated encryption of its room-state file. End-to-end encryption is not implemented. TLS must be configured and tested on the real host. Hosting-provider logs and backups need their own retention policy. Deleting a room rewrites the current file but cannot erase previous copies retained by an external backup service. Configure such backups and access controls deliberately before launch.

## Paid rooms and launch limits

This server accepts free `mind` and `unspoken` games and the free first stage of `story`. It filters content to entries whose `premium` field is false. It never trusts a client-side purchase Boolean. Paid remote experiences require a publisher-controlled Apple transaction verification service and entitlement policy before they can be enabled. Local iOS purchases are handled by StoreKit 2 elsewhere in the app.

No live infrastructure or Apple-server verification credentials have been provisioned. These are external launch requirements. A small single-process deployment needs a persistent volume and HTTPS; evaluate actual host pricing and region support before choosing a plan. Free plans with sleeping services, ephemeral disks, or no persistent volume do not meet this service’s durability contract. No money is spent by running the repository locally.

Rate limits default to 120 requests per minute per IP, six join attempts per minute, ten room creations per hour, and 1,000 live rooms per process. These conservative limits may need tuning for shared networks after a real load test. They do not constitute a claim of tested production capacity.

## Tests

Run `node --test tests/rooms-v2.test.mjs`. The suite starts loopback servers and covers joining, roles, secret projections, concurrent versions, reconnecting, expiry, deletion, encrypted persistence, and malformed or abusive requests. The suite also verifies a local HTTPS connection against its test certificate and rejects plain HTTP in production mode. That test uses OpenSSL to create an ephemeral certificate outside the repository. The actual deployed TLS endpoint, physical-device network behavior, external backups, and Apple Sandbox still require their real environments.
