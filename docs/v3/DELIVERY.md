# Commit and deployment record

- Baseline / rollback: `16cdb993740c5f8d4b864610549346585909474d`, branch `rollback/pre-v3-20261209`.
- [V3 implementation](https://github.com/fahad627/Ggg/commit/e774b5643b64fb70ae46bad58a0229f1b969ce63): journeys, adaptive scaffolding, retained mechanics, local analytics, hashed runtime and native setup.
- [Short-route and migration fixes](https://github.com/fahad627/Ggg/commit/93546d8222946350cd640452dd88139028160579): eligible reserves, legacy-worker deadlock regression, privacy disclosure and expanded native tests.
- [Pull request #2](https://github.com/fahad627/Ggg/pull/2): final implementation and evidence commits are listed in the PR.
- [Actions](https://github.com/fahad627/Ggg/actions): authoritative per-commit CI and publication records.
- Canonical beta: https://fahad627.github.io/Ggg/

Publication is only considered verified when `scripts/verify-deployment.mjs` matches the tested production build identity, source commit, root script/style references and SHA-256 of every recorded runtime asset. The pipeline refuses an obsolete main commit and a review build. Final run/build identifiers are appended after actual verification; their absence means publication has not yet been attested in this record.
