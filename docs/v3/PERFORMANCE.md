# Performance report

Reproducible evidence: `evidence/performance.json`; command `node scripts/measure-web.mjs` after a production build. Local Chromium 158 software rendering, 390×844, reduced motion, 4× CPU slowdown, 150 ms network latency, 200,000 bytes/s download and three cold browser contexts. The local static server does not apply production compression. These measurements do not represent physical iPhone Safari.

| Measurement | Observed |
|---|---:|
| Ready start control, three cold runs | 4,322 / 4,309 / 4,317 ms |
| Median ready control | 4,317 ms |
| Main JS raw / gzip | 115,450 / 33,684 bytes |
| Deferred 3D chunk raw / gzip | 539,765 / 139,897 bytes |
| Content raw / gzip | 421,714 / 84,732 bytes |
| CSS raw / gzip | 25,784 / 6,667 bytes |
| Initial JS heap via CDP | 2.72–2.73 MB |
| Heap after 20 settings/discover navigations | 3.73–3.76 MB |
| Uncaught errors in measured runs | 0 |

Graphics now load after the first functional render. Unchanged reduced-motion/progress values no longer force reconstruction. Reduced motion and a lightweight graphics fallback remain available. Three.js is still downloaded after startup, and the full bilingual catalog remains an initial dependency; no claim of true on-demand content chunks is made.

Initial budgets: entry JS gzip ≤50 KiB, catalog gzip ≤110 KiB, CSS gzip ≤10 KiB, three throttled cold loads ≤5 seconds each, no uncaught errors in the measured path. These sampled checks passed. Memory grows during navigation and the sample is too short to determine whether it stabilizes or leaks. `performance.memory` was deliberately replaced with CDP measurements because rounded 10 MB buckets hid useful data.

Required device work: 30/60-minute sessions, iPhone SE-sized Safari and a recent Dynamic Island model, sustained GPU/thermal behavior, battery drain with audio/3D on versus reduced motion, keyboard/safe-area interaction, background/foreground cycles and weak-network reconnection. WebKit CI is a compatibility check, not a substitute for these measurements. No battery, FPS, long-session memory or older-device score is claimed.
