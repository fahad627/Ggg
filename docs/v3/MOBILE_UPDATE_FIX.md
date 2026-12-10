# Mobile installed-edition update fix — 10 December 2026

The owner reported that desktop showed the new edition while a phone kept the old one. An independent network/digest check confirmed that the canonical server was publishing build ffdc5afed45e from commit 5733c6c. This proves server publication, not the state of the owner's phone.

Three gaps were identified in the previous implementation:

1. Its inline registration ran only when a document first executed. Returning to an old document from a browser page cache did not check release metadata. WebKit explicitly distinguishes restoration with pageshow/persisted: https://webkit.org/blog/516/webkit-page-cache-ii-the-unload-event/.
2. Worker installation required every audio/font/optional graphic asset to cache successfully. One optional network failure could reject installation and leave the old worker active.
3. The previous migration test manually invoked registration.update(); it did not establish automatic recovery of an already-open old page.

Changes:

- Check the current release on startup, restored pageshow, foreground/focus, reconnection and while a page remains open. A mismatch saves local session state before entering recovery.
- Keep essential shell/CSS/catalog downloads mandatory, with bounded fetch times. Optional assets use bounded best-effort caching; their failure no longer pins an old installation. Failed essential downloads retain the working previous installation.
- Publish a permanent same-origin update.html recovery entry that old V1 asset allowlists did not cache. It verifies the active worker's build through a message channel before returning to the canonical root. It does not erase localStorage, IndexedDB or game sessions and does not use a random query parameter as the fix.
- Add a Check for a game update link in Settings. Cached V2 HTML loading the new compatibility module also enters recovery before starting a mixed document/runtime.
- Include the recovery document in deployed SHA-256 verification and verify the root's embedded build identity.

Regression coverage uses the actual archived V1 worker (baynana-release-22) and actual V2 HTML at the /Ggg/ subpath. It checks recovery without test-side registration.update(), optional-asset failure, required-asset failure retaining the old cache, unrelated-cache preservation, local-save markers, offline start, restored-document release detection and hidden handoff preservation. Lifecycle-event simulation and WebKit CI do not replace physical iPhone Safari or installed-home-screen validation.

A phone already holding an older document cannot receive new JavaScript retroactively. For that existing copy, opening https://fahad627.github.io/Ggg/update.html once in the affected browser provides a recovery entry; subsequent versions use the new lifecycle checks. Safari tabs and installed apps may have distinct storage contexts, so the owner should identify where the old copy appears. No claim is made that the owner's actual device was remotely inspected.

An update received during play is deferred until the player returns to the menu, so it cannot interrupt an unsubmitted private draft. Applying an update also waits for encrypted local state to finish loading before it saves, avoiding an empty startup snapshot overwriting an existing archive. The private-draft regression verifies that the draft stays visible during play and that returning to the menu applies the queued update.
