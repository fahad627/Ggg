# Product audit — Between Us V3

Baseline: `16cdb993740c5f8d4b864610549346585909474d`, 9 December 2026. `main` includes `develop/world-for-two`; there are no unmerged development commits. Rollback: `rollback/pre-v3-20261209`. An earlier local checkout has uncommitted changes and was preserved; V3 uses an isolated worktree.

The supplied 6.8/10 is an owner's initial estimate, not a measured baseline. The target 9.5/10 is not a result.

| ID | Priority | Finding / cause | Acceptance evidence required |
|---|---|---|---|
| A01 | P0 | Native purchase tests fail with StoreKit configuration Code 3 on iOS 26.5 simulator; product lookup returns nil. | Real StoreKitTest purchase/pending/restore/revocation tests pass; retain failures if runtime still blocks them. Apple Sandbox remains a separate gate. |
| A02 | P1 | Published JS, CSS and content have fixed URLs. An old worker can combine cached assets with a newer document. V2 workaround URL does not prove root migration. | Hashed runtime assets, fresh navigation, deterministic build identity; old-worker migration and offline tests; deployed bytes match tested artifact. |
| A03 | P1 | Story ignores `level` when filtering; only `maxStage` limits it. | Minimum of both partners' ceilings enforced in engine, UI and native; exclusion rules never relaxed by adaptation. |
| A04 | P1 | Web background/reload can return directly to an open result. | Neutral privacy cover on background, browser history and session resume; explicit continue; pending handoff stays hidden. Physical iOS snapshot behavior still needs device testing. |
| A05 | P1 | First setup exposes relationship length, rounds, duration and comfort simultaneously. Defaults request 10 rounds. | Short default session, optional names, collapsed customization, visible optional consent; automated first reveal under 60 seconds (not human conversion data). |
| A06 | P1 | Story has one question/action mechanism, no choice-driven ending; finale is a generic counter. | Secret choice rounds, stage paths affecting selection, deterministic private-safe keepsake, distinct close. |
| A07 | P1 | Curtain doors select three neighboring cards; native can show identical outcomes near the end. | Distinct selectable eligible cards, named routes with downstream effect, no repeat and no escalation beyond comfort. |
| A08 | P1 | Existing browser tests complete only the first round, then skip the rest. | Complete actual mechanics through a full session for every game; five-island progression and resume. |
| A09 | P2 | Adaptation covers history and Sync tags only. Skips do not change future selection. | Bounded topic avoidance, kind/mood preference, role/age/access constraints preserved. No answer analysis. |
| A10 | P2 | Achievements are badges without unlocks; no weekly activity/recommendation. | Earned visual customization and optional route; weekly preset changes deterministically; all remain inside free/paid entitlement. |
| A11 | P2 | No usage events or documented denominators. | Opt-in, local-only allowlisted events, export/delete, no names/answers/custom text; metric and beta plans. |
| A12 | P2 | 1,008 bilingual entries pass structure/duplicate scan, but count/token similarity cannot certify entertainment or semantic originality. Food and daily-choice openings overused. | Editorial replacements, per-card review inventory, narrower category counts, documented semantic limits and human review gate. |
| A13 | P2 | Full library and Three.js are loaded before interaction. Graphics redraw on many UI updates. | Lazy graphics, small startup payload, render only when needed/reduced motion, measured build budget. |
| A14 | P0 external | No verified Apple account/signing/product setup, real iPhone or couples beta evidence. | Signed device build, Sandbox purchases, physical iPhone Safari/PWA tests, paired closed beta before commercial readiness. |

Baseline verification: 60/60 Node tests passed locally. GitHub web verification `48281414011` and Pages publication `48282947805` passed. Native run `48281414071`: 12/14 unit tests and 1/1 UI test passed; two StoreKit tests failed. Root HTML was fetched and still references fixed `world.mjs`/`world.css` assets. No claim of physical iPhone verification.

Final status and evidence are maintained in `docs/v3/TEST_REPORT.md`, `docs/v3/LAUNCH_READINESS.md` and `docs/v3/SCORECARD.md`.
