# Commit and deployment record

- Baseline / rollback: `16cdb993740c5f8d4b864610549346585909474d`, branch `rollback/pre-v3-20261209`.
- [V3 implementation](https://github.com/fahad627/Ggg/commit/e774b5643b64fb70ae46bad58a0229f1b969ce63): journeys, adaptive scaffolding, retained mechanics, local analytics, hashed runtime and native setup.
- [Short-route and migration fixes](https://github.com/fahad627/Ggg/commit/93546d8222946350cd640452dd88139028160579): eligible reserves, legacy-worker deadlock regression, privacy disclosure and expanded native tests.
- [Pull request #2](https://github.com/fahad627/Ggg/pull/2): final implementation and evidence commits are listed in the PR.
- [Actions](https://github.com/fahad627/Ggg/actions): authoritative per-commit CI and publication records.
- Canonical beta: https://fahad627.github.io/Ggg/

Publication is only considered verified when `scripts/verify-deployment.mjs` matches the tested production build identity, source commit, root script/style references and SHA-256 of every recorded runtime asset. The pipeline refuses an obsolete main commit and a review build. Final run/build identifiers are appended after actual verification; their absence means publication has not yet been attested in this record.

## Verified application and merge

- [Semantic/content and native refinements](https://github.com/fahad627/Ggg/commit/2741a7edc7e68783e4ab1dc3211fef9b33edf5f9).
- [Final overlap and accessibility fix](https://github.com/fahad627/Ggg/commit/e3a5ec5feb021dde22a3a0571bcfd5425fca133e).
- [V3 merge](https://github.com/fahad627/Ggg/commit/0a678d0e0c41758826e7ebcb57603479f4eda93d), PR #2, 10 December 2026.
- [Web verification passed](https://github.com/fahad627/Ggg/actions/runs/48486315263): 80 Node tests, 66 review browser cases, 19 production browser cases.
- [Native verification passed](https://github.com/fahad627/Ggg/actions/runs/48486315186): 18 tests + 1 UI test, unsigned release archive.
- Expected runtime identity: version `3.0.0-beta.1`, build `ffdc5afed45e`, script `world-3OQPG7A6.mjs`, content `library-18e5661f16a1.json`.

The source commit in live build-info.json must match the final verified main commit, including any evidence-only follow-up. The runtime identity above stays unchanged when only these reports change. Use the final publication run and PR #2 delivery record for the observed live verification; this paragraph states expected identity, not a fabricated publication result.
