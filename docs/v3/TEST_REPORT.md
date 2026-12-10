# Test report

## Recorded local evidence

| Suite | Result | Coverage |
|---|---|---|
| Baseline Node | 60 passed | Existing mechanics, room/storage/security behavior |
| V3 Node | 80 passed, 0 failures | Ten complete real-library sessions; secret story choices, dual comfort ceilings, path reserves, bonus, followups, events, weekly logic plus baseline |
| Content structure/duplicates | 1,008 records, 0 errors | Both languages and game schemas; semantic limitations documented separately |
| Chromium review | 34 passed, 2 production-only cases skipped | All ten complete five-round UI sessions, handoff, save/reload, room reconnection, audio, locales/viewports, offline and legacy-worker migration |
| Chromium production | 10 passed, 26 review/paid-only cases skipped | Actual free boundaries, three playable free experiences, privacy/events/build identity and migration |
| Throttled performance | 3 runs; 0 page errors | Cold start and 20 navigation actions; see PERFORMANCE.md |

Browser results are per named build execution; the final hosted CI run is authoritative for the final committed tree. Review-only tests are deliberately skipped in the production build so paid games are not secretly unlocked. Offline/service-worker automation uses Chromium; WebKit runs gameplay and responsive flows. Screenshots are generated from real UI, not promotional renders.

## Test → identify → fix → retest

- Story's new private choices invalidated an old test that expected Mind's score label. The test now asserts the actual shared choice result. The affected and complete Chromium suites passed.
- A one-card-per-island deck prevented route choice from replacing that island's interaction. Eligible reserve selection and a regression test now cover short journeys.
- Legacy worker migration initially stalled because activation awaited navigation whose fetch waited for activation. Navigation is no longer awaited inside activation. The installed V2 migration test now passes without clearing local storage, and offline play survives.
- Native compilation found a changed StoreKit test error signature: networkError requires URLError. The test was corrected, not skipped.
- Stronger content similarity analysis found paraphrases missed by exact/lexical scanning; confirmed duplicates were rewritten and scans rerun.

## Hosted CI and release evidence

PR: https://github.com/fahad627/Ggg/pull/2. Workflows: Verify World for Two; Verify native iPhone edition; Publish verified web edition. Final run IDs and deployment SHA are recorded in DELIVERY.md. At each release, require a production artifact with matching commit, reviewBuild=false, all hashed asset digests and the canonical root references.

Native baseline: two StoreKit failures on iOS 26.5, unrelated to the 12 passing native logic tests and one UI test. V3 pins Xcode/iOS 26.2 and adds a separate StoreKit scheme, failure/cancellation tests and native privacy/event/comfort checks. Actual final success or unresolved runtime failures must be read from the linked CI evidence; compiling the simulator is not equivalent to passing purchases.

## External tests not performed

Physical iPhone Safari/PWA/native, actual App Store Sandbox with configured account, signed TestFlight install, real-couple usability study, independent security audit and sustained device battery/thermal tests. No claim of a 9.5 quality score or commercial readiness follows from automation.

## Hosted verification completed — 10 December 2026

Validated application head: `e3a5ec5feb021dde22a3a0571bcfd5425fca133e`, merged by PR #2 at `0a678d0e0c41758826e7ebcb57603479f4eda93d`.

| Hosted suite | Actual result | Evidence |
|---|---|---|
| Engines/content/rooms | 80 tests passed; content/build checks passed | [Web run 48486315263](https://github.com/fahad627/Ggg/actions/runs/48486315263) |
| Review Chromium + WebKit | 66 passed, 6 intentional skips, no failures | Same run; review-browser-evidence artifact |
| Production Chromium + WebKit | 19 passed, 53 review/paid-only skips, no failures | Same run; browser-evidence artifact |
| Native logic / StoreKit | 18 passed, no failures | [Native run 48486315186](https://github.com/fahad627/Ggg/actions/runs/48486315186) |
| Native Arabic hidden/reveal UI | 1 passed, no failures | Same native run; screenshots and xcresult artifact |
| Unsigned iPhone release archive | Succeeded; no test StoreKit configuration in release app | Same native run; unsigned-ios-release artifact |

The real StoreKitTest scenarios for successful purchase, cancellation, failure, pending approval, restore, persistence and refund/revocation passed on the pinned simulator. This does not close the separate signed Apple Sandbox or physical-device gates. A separate local smoke also started a private choice game with both WebGL and IndexedDB disabled.

The publication workflow repeats verification on main, then verifies the live root and asset digests. Its final result is linked from PR #2 and GitHub Actions; successful PR tests alone do not establish that the site has been published.
