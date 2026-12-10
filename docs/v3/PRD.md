# Product requirements — V3 beta

Audience: Saudi/Gulf married adults who want a short, private shared evening. Primary mode is one phone; rooms remain optional and need a publisher-operated HTTPS service. Arabic uses Saudi phrasing; English is independently phrased for the interaction. No relationship diagnosis, compulsory account, ads or subscription.

## First session

Discover → choose a free experience → optional names and adult consent → reveal only when ready → private second-player handoff → shared result → finish five rounds → answer-free keepsake → optional next experience. Detailed settings remain available but collapsed. The timer is advisory; it does not terminate a conversation. A real-human first meaningful moment within 90 seconds is a beta hypothesis, not an automated-test result.

## Requirements and implementation

| Requirement | Implemented behavior | Acceptance / limits |
|---|---|---|
| Signature story | Five ordered stages, private choices, routes, final path copy and constellation | Five real rounds complete in engine/browser tests; richer directed scene choreography remains an art iteration |
| Shared comfort | Lower partner ceiling; exclusions and age filters survive adaptation | Engine/native regression tests; no automatic escalation above the setting |
| Adaptive selection | Age, history, tags, mood/kind preferences on web; skips and routes alter eligible reserves | Does not inspect answer text; skip learning lasts only within a session |
| Mind | Private choice/guess, alternating role, points/streak and optional sixth round | Bonus never forced; fixed three-option content is not a sophisticated difficulty ladder |
| Sync | Independent answers, reveal and related/different next topic | Explicit non-diagnostic wording; no scientific compatibility score |
| Curtain | Distinct eligible door outcomes, route, rare third-door appearance | Authored interaction selection, not an unlimited narrative tree |
| After Hours | Progressive stages, separate action consent, quiet ending | Only voluntary affection; visual base retained and refined |
| Unspoken / Timed | Concealed prompt, countdown, completion/judgment | Existing mechanics retained; no new games |
| Moments | Two accounts and dates, ordering and comparison | Native stores years; web stores dates; do not describe these as identical precision |
| Lines | Two private completions and an optional listen/plan/act followup | Followup collects no extra private answer |
| Messages | Two private drafts, agreed reveal time, delete | Default disposal; explicit native retention remains local and disclosed |
| Retention | Riyadh Monday preset, earned appearance, least-played eligible suggestion | Native weekly invitation and starlight implemented; web recommendation is richer |
| Privacy | Local encryption, neutral background cover, device lock on native | Physical app-switcher snapshot must be tested on an iPhone |
| Commerce | Two full free games and first story island; StoreKit2 full unlock | Real store price only; proposed SAR 19.99 awaits account configuration |
| Updates | Hashed assets, worker migration, artifact digest verification | Automated installed-worker migration passed; physical Safari remains a launch gate |

The five islands progress from play, discovery, emotional expression and optional affection to a private close. Choosing a route can change an eligible next interaction even when only one round was originally planned for that island. It never bypasses age, role, topic or access filters. A deliberately restrictive filter may leave multiple routes with the same eligible experience; the app must not manufacture an unsafe alternative to force novelty.

## Engineering boundaries

The web engine remains independent of rendering, with distinct game handlers. SwiftUI uses a native state model and SceneKit rather than a web wrapper. Keeping both implementations requires parity tests. Review-only paid access is compile-time marked and is never used for the published production artifact. Production web has no simulated payment success. Two-device room data is server-processed with explicit consent; it is not end-to-end encrypted.

## Success criteria

No open critical playable-path defects; current CI passes; canonical deployed bytes match the tested artifact; device and Sandbox gates pass; 30–50 couples complete a private beta with no coercion and no collection of intimate answers. See ANALYTICS.md for denominators and CLOSED_BETA.md for validation.
