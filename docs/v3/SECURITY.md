# Privacy and security review

Scope: static code review plus engine/storage/room/browser tests. This is not an independent penetration test or regulatory certification.

| Boundary | Implemented control | Residual risk / evidence |
|---|---|---|
| Shared phone handoff | Hidden phase contains no public prompt or partner answer; explicit tap reveal | Engine public-view and browser handoff tests |
| Background/history/resume | Neutral web cover; native paused cover; explicit continuation | Browser synthetic history and saved-draft tests; actual iPhone switcher still pending |
| Native local file | AES-GCM, device Keychain key, file protection, backup exclusion | SecureStore and native tests; a compromised/unlocked OS remains outside guarantee |
| Browser save | Encrypted IndexedDB and local browser key; fallback behavior disclosed | Same-origin injected code or a compromised browser can access keys; not equivalent to Secure Enclave |
| Analytics | Off by default, typed/allowlisted projection, bounded queue, explicit export/delete | Export creates a user-controlled copy; no automatic remote collection |
| Two-device rooms | Random credentials, per-role authorization, TLS requirement, encrypted server persistence and expiry | Server processes answers. **Not end-to-end encryption**. Host logs/backups require deployment policy |
| Commerce | Verified StoreKit entitlement, restore and revocation handling | Sandbox, actual product setup and account signing remain external gates |
| Erasure | Clear session/private messages/all local data; authorized room deletion | External exports and host backups cannot be silently erased by the app |
| Release supply chain | Production-only artifact, head/commit check, runtime hashes and deployed digest verification | Account compromise or malicious dependencies still need operational controls |

Room expiry: at most two hours total or 30 minutes idle, enforced by cleanup/request handling. Production room hosting was not deployed in this task. The public static website offers local games; a user-provided room server is an explicit optional setup. No private session contents were sent to a third-party analytics service.

Do not claim physical-device biometric, notification or app-switcher privacy verification from a desktop browser test. Before release: device-lock challenge/failure/cancel paths, screen recording/accessibility privacy, lost-key recovery messaging, offline erase, Safari private mode/storage eviction, room-host backup deletion, dependency review and App Store data declarations.
