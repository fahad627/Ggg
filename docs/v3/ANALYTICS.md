# Privacy-preserving analytics and measurement

Recording defaults off. The on-device queue holds at most 1,000 allowlisted events. Turning recording off erases the queue. Export is deliberate; there is no automatic analytics endpoint, external SDK, marketing identifier or answer analysis. Exported files are outside the app's deletion scope. Web payload fields: name, timestamp, optional game/stage/rounded duration/round count/achievement. Native uses an even smaller typed name/time/game/stage payload. Never add player names, relationship age, room codes, custom text, answers, message text or URLs.

Event vocabulary: app_opened, onboarding_started, onboarding_completed, game_selected, session_started, first_interaction_completed, first_reveal_completed, stage_completed, challenge_completed, card_skipped, session_completed, session_abandoned, session_resumed, achievement_unlocked, paywall_viewed, purchase_started, purchase_completed, purchase_cancelled, purchase_restored. Web purchase events are not manufactured: payment occurs in native StoreKit. First-reveal and completion events are deduplicated in web state. Native implements equivalent phase guards. An abrupt kill cannot reliably emit abandonment or a crash event.

## Metrics — targets, not results

Unit of analysis is a consenting couple, not two people counted separately. In a closed beta, the study coordinator assigns an unrelated participant code and holds consent separately. Participants may share only the minimal event export. No permanent identifier is added to the public app to make the study easier. Local-only production events cannot provide a global unique-couple count without this external, consented study design.

| Metric | Definition / window | Initial target | Minimum interpretation |
|---|---|---:|---|
| North star | Completed sessions per consenting couple per Riyadh calendar week; report median and distribution | Trend upward, no invented numeric baseline | Count session_completed; report missing exports |
| Start first game | Couples with session_started / couples who opened their first beta session | ≥80% | 30–50 couples, intent-to-test denominator |
| Finish first session | Couples completing first started session / couples starting one | ≥70% | Track first session sequence; unfinished/unknown separate |
| First enjoyable moment | Couple self-reported timestamp of first laugh/surprise/meaningful discovery | ≤90 seconds | Observed or voluntary timing; first reveal is only a proxy |
| D7 return | Activated couples with session_started on days 6–8 / activated couples eligible for complete follow-up | ≥25% | Report confidence interval; no early censoring counted as failure |
| D30 return | Same definition, days 28–32 | ≥12% | Full 32-day follow-up required |
| Purchase conversion | Real verified full purchases / eligible free couples exposed during 30 days | ≥5% | Sandbox transactions excluded; measure post-release, beta too small |
| Crash-free sessions | Sessions without crash / observed sessions with diagnostic coverage | ≥99.8% | Dedicated consented crash diagnostics; absent events are not proof |
| Store rating | Store-published mean and number of ratings in named storefront/window | ≥4.6/5 | Not measurable before public release |

A 30–50-couple beta diagnoses usability, not precise commercial conversion. At 50 couples, 5% conversion is only 2–3 purchases and has wide uncertainty. Use Wilson intervals for proportions and state sample/window. About 1,500 independently observed crash-free sessions would be needed even for a rough zero-failure 95% upper bound near 0.2%; device coverage and selection bias still matter. Do not turn non-return into reminders or penalties.
