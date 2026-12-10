# Launch readiness

**Classification: development beta. Commercial launch is blocked.** A functioning website is not a signed iPhone release, and passing unit tests do not establish enjoyment or conversion.

| Gate | Status / required evidence |
|---|---|
| All ten mechanics playable | Engine/full-round browser tests pass in review build; production free boundaries retained |
| No core web P0/P1 | Tested flows repaired; final hosted CI must be green before publishing |
| Correct published release | Require build ID, commit and complete runtime digest match; record in DELIVERY.md |
| Native build/tests | PASSED on application head e3a5ec5: 18 native tests + 1 UI test, StoreKit scenarios and unsigned release archive; see TEST_REPORT.md |
| Physical iPhone | OPEN: Safari normal/installed old edition, switcher privacy, keyboard, safe areas, offline, save/resume |
| Store purchase and restore | OPEN: configured Apple product, signed app, Sandbox success/cancel/pending/failure/restore/refund and relaunch |
| Content bilingual | Structure complete; 90 individually revised; specialist semantic/cultural review remains OPEN |
| Privacy | Local/room controls tested; publisher must finalize support contact, hosting logs/backups and App Privacy declarations |
| Visual acceptance | Original world and actual small-screen screenshots reviewed technically; owner/art review and physical-device readability remain OPEN |
| Store requirements | OPEN: signing/account, entitlements, screenshots from actual build, age rating, metadata, product setup and publisher declarations |
| Beta evidence | OPEN: 30–50 couples, 32-day follow-up, no fabricated outcomes |
| Paid external action | None performed; no App Store submission or purchase initiated |

A static production beta may be published after its web CI passes while the native commercial gates remain explicitly closed. Do not change this status solely because a simulator build is green.
