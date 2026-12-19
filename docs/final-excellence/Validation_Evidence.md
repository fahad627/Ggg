# Validation evidence — 15 December 2026

## Reference and recoverability

- Baseline full SHA: `1d1c354024696e2e2de7112d2b7514cf7408772b`; tree `64c58702a9edee31781f5f9c0f86d666fb9fdf27`.
- Branch: `review/wifee-final-excellence` created at that SHA. Main, historical `premium-refinement` artifacts and retired content retained, no force operations.
- Final commit and final workflow URLs are recorded in the single PR metadata/checks. This avoids an evidence commit invalidating the SHA that CI tested. At report creation final CI is PENDING; the exact head and status must be verified there.
- A rollback before merge is simply not merging the PR. After an authorized merge, use a normal `git revert -m 1 <merge-commit>` (for a merge commit; revert the squash commit without `-m` if squashed) on a separate branch with review and CI. Do not reset/force main. No revert performed.

## Baseline verified from original logs on main (not prior PR prose)

| Test | Evidence | Result |
|---|---|---|
| Node / content / engines / rooms | [main run 49008329552](https://github.com/fahad627/Ggg/actions/runs/49008329552), job 150741135864 | 143 pass, 0 fail, 0 skip; source checks and build success |
| Chromium + WebKit review | same run, job 150741136303 | 31 pass, 3 skip |
| Chromium + WebKit production | same run, job 150741136303 | 29 pass, 5 skip |
| Native exact catalog, simulator, bundled privacy | [main run 49008329177](https://github.com/fahad627/Ggg/actions/runs/49008329177), job 150741134861 | all steps success |
| Native XCTest including StoreKit | same run | 61 pass, 0 fail |
| Native UI | same run | 2 pass, 0 fail |
| Release archive | same run | unsigned ARCHIVE SUCCEEDED |
| Totals | logs read via authenticated connector | 266 successes, 8 intentional skips, 0 reported failures |

Baseline local `npm test` additionally passed 143/143. Baseline source generation, original catalog audit and prior historical report consistency passed. Screenshots of both languages were exported by baseline native workflow; not independently visually inspected on a physical device. Main's visible architecture, game presentation and dark UI inspected from source; no screen files modified. Native session resume re-evaluates card contents, refreshes current card state when text/options changed, preserves completed prefix; web analogous refresh resets private state on changed. These existing mechanisms are used, not redesigned.

## Candidate verification

| Command / coverage | Status | Evidence |
|---|---|---|
| `npm ci --ignore-scripts --no-audit --no-fund` | VERIFIED | 7 packages; default offline attempt lacked cache, online with proxy CA worked |
| `node content/build-library.mjs --check`; `node scripts/audit-content.mjs` | VERIFIED | historical 1008 records, zero errors |
| `node scripts/build-presentation-review.mjs --check` | VERIFIED | generated Swift and web catalog exact to sources (native runtime CI separate) |
| `node scripts/report-premium-content.mjs --check` | VERIFIED | previous report regenerates from immutable 198-card baseline, unchanged; historical tests now compare historical decisions to that baseline, separate final tests assert actual overlay |
| `node scripts/final-excellence-card-audit.mjs --check` | VERIFIED | CSV regenerates exactly; XLSX reopened and all 198 × 46 fields matched CSV/JSON, table autoFilter B5:AU203, freeze D6 |
| `npm test` | VERIFIED | 146 pass, 0 fail, 0 skip (previous 143 unchanged + 3 new verification tests) |
| `npm run build`; `npm run build:review` | VERIFIED | both builds 198 active interactions; local source commit in build metadata is pre-commit baseline, not claimed final CI proof |
| `node scripts/final-excellence-matrix.mjs <catalog> <output>` | VERIFIED | baseline/corrected candidate each 300/300 scenarios, 600 completed sessions, see matrix below |
| Chromium and WebKit | BLOCKED locally; PENDING CI | Playwright download blocked (HTTP 400/site unavailable). Installed system chromium launcher references missing binary. Not represented as pass. |
| macOS iOS runtime exact catalog, unit/UI, StoreKit, simulator, Release archive | BLOCKED locally; PENDING CI | Linux has no Xcode. Native test adds seeded actual planner 300 cases x two allocations, current-guess migration check; no claim before CI. |
| Physical iPhone, signed distribution, physical Apple Sandbox, couples | NOT TESTED | outside engineering host / field scope. |

The eight historical skips were six service-worker lifecycle tests (3 Chromium-only test cases excluded in WebKit in each of review/production) and two private-writing flow cases (1 per engine excluded by production build entitlement). Not successes. No new skips or weakened tests. The existing explicit skips remain, and final CI output must be inspected. Offline, encrypted persistence, reset and privacy are covered by 146 Node tests and CI browser/native paths; on-device offline/StoreKit still not tested.

## Matrix & critical correction

Actual web engine `createSession`, `transition`, `publicView`, `serializeSession` and `restoreSession`; 2 experiences × 5 relationship age bands × 5 comfort ceilings × 2 purchase settings × 3 deterministic seeds (11, 29, 73) = 300 scenarios each version. App launch filters used: free Together stage 1, otherwise level ceiling, untimed rounds 60. Per scenario first complete game then replay with history (seed + 1), skip every seventh round. Assert legal stage, role, age, paid/free, unique ID, completion, hidden content and secret guess, consent via state machine. Resume before/after guess and during game. The Node suite additionally covers changing filters/preferences, reduced availability, session restart/transition, and both experiences, but no physical UI claim. Native test injection defaults to the original `shuffled()`, changing no production ordering; deterministic XCTest is unexecuted locally.

| Evidence | Baseline | Corrected candidate |
|---|---:|---:|
| Scenarios passed | 300 | 300 |
| Session runs | 600 | 600 |
| Planned rounds, first | 12,585 | 12,585 |
| Planned rounds, replay | 13,437 | 13,437 |
| Skips, replay | 1,814 | 1,814 |
| Restore exercises incl. guesses | 9,078 | 9,078 |
| Scenario metrics and ordered card IDs | Same | Same |

Before and after outputs were compared in full (all 300 records, exact ordered card IDs in each first and replay session). The compact files were byte-identical; one evidence file avoids duplication: [session-matrix.json](session-matrix.json), SHA-256 `063d41f723ad27befb9447dec066beb7d240cff654ec4a1b603fc313f38434d5`. It retains per-scenario metrics and SHA-256 fingerprints of the ordered IDs. Source program can reproduce each output. Trial stage redistribution technically passed all 300 scenarios but caused loss in planned card counts at paid comfort levels. [rejected-stage-trial.json](rejected-stage-trial.json) documents the actual loss and best alternatives; seven shifts rolled back before final tests. No metadata shift retained. Other pre-existing content limits noted in Executive Review remain.

## Diff protection

Only content overlay/generated sources, tests/test-only ordering hook, historical report input pinning, and documented evidence. No edits to view layouts, navigation, CSS, purchase configuration, pricing, entitlement IDs, privacy, dark mode, storage schemes, workflow, or releases. Baseline/current card IDs and all metadata (including stage, roles, tags, age, premium) exactly equal. Options IDs stable; edited current question/choice clears stale answer/consent via existing refresh (tested on every edited native-equivalent web guess and spoken card); completed prefix retained; no substantive replacement or history-ID reuse. Native fixture must pass actual CI. `git diff --check` passed; PR diff is the integration record.

## Merge hold

The tracked `pages.yml` listens for successful main-push verification and publishes externally. No deployment workflow modified or invoked by this branch operation. Do not merge without satisfying all mandatory candidate CI checks and resolving whether automatic web publication is permissible. No branch protection bypass, external release, or App Store submission authorized. Final candidate CI status and head are listed in PR checks; no local claim of final platform certification.
