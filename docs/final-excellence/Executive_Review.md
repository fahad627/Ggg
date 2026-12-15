# WIFEE – وايفي | Executive Review

**15 December 2026 | controlled content refinement**

**Decision: HOLD merge.** The candidate makes limited bilingual editorial improvements without altering the entitlement, IDs or progression. Historical engineering evidence is verified; final macOS/Playwright checks are required on this exact candidate. Existing pacing limitations and the publication workflow require explicit attention before integration. This is an engineering proposal, not commercial release approval.

## 1. Baseline and accounting

Main was independently resolved from Git as `1d1c354024696e2e2de7112d2b7514cf7408772b` (PR #9 merge). Fresh read/write credentials from the GitHub connector confirmed pull, push and admin permissions; the named branch did not exist and was created from this SHA. No open PR was found in the inspected list. Baseline source snapshot is [baseline-catalog.json](baseline-catalog.json); the original commit, historical catalogs, editorial ledgers and previous reports remain intact. Baseline SHA-256: `c67bd1084085a850bfc463176a3c57bd76efd045640b1cd9a75ff7843272d965`.

| Metric | Baseline | Final |
|---|---:|---:|
| Active cards | 198 | 198 |
| سوا | 180 | 180 |
| آخر السهرة | 18 | 18 |
| Free | 70 | 70 |
| Paid | 128 | 128 |
| IDs changed/removed/new | 0 | 0 |
| KEEP | — | 138 |
| REFINE | — | 60 |
| REPLACE | — | 0 |

| Mechanics | KEEP | REFINE | Total | Free / Paid |
|---|---:|---:|---:|---:|
| Story | 81 | 37 | 118 | 34 / 84 |
| Guessing | 37 | 7 | 44 | 21 / 23 |
| Challenge | 7 | 11 | 18 | 7 / 11 |
| After Hours | 13 | 5 | 18 | 8 / 10 |

`presentation-library.json` is the live web catalog; native's generated `PresentationEdit` is evaluated by CI and checked against it. Direct display uses localized title, text and options. Retained historical snapshot, source catalogs, dark mode, brand, StoreKit IDs, purchase model, privacy, layout, game engine, roles and all card metadata remain unchanged. No new feature or publication.

## 2. Editorial assessment

Four internal editorial review passes covered all 198 cards; the primary agent performed a separate critical check of proposed modifications, candidate matches and pacing evidence. This is **separate internal review, not external or human editorial sign-off**. Every reason, original/final title, prompt and option, nine criterion ratings, weighted result, purchase and decision is in [Full_Card_Audit.xlsx](Full_Card_Audit.xlsx) and [Full_Card_Audit.csv](Full_Card_Audit.csv), generated from the individual [decision ledger](card-decisions.json). Scores are subjective (0–10, same weights for each side); the cast of reviewers was calibrated by the requested rubric, not by client outcomes. No target score used as a merge gate. Average **8.396 → 8.538** (+0.142). The old 9.63 was a different self-rating using shared profiles, so the scores are not comparable to that historical claim. A rating cannot hide a gate defect.

Examples of specific improvements:

- `mind-026`: changed category to everyday household tasks instead of a mismatched category; IDs a/b/c kept. `mind-054`: distinguish priorities of speed, scenery, traffic avoidance; `mind-055`: ask what comes first rather than expecting mutually exclusive evening actions.
- `story-r1-t4-v1`: nonverbal expression is now clearly a gesture/look rather than a contradictory instruction to speak without words.
- `story-r8-t8-v1`: both languages now request the same optional indoor picnic, not an ambiguous “session place.”
- `timed-045`: clarify who mimes the gift and who reacts; `timed-006` and `timed-043`: gentle imitation/straight face distinguished from improvised punchline.
- `afterhours-009` and `afterhours-extra-001`: distinguish a familiar pet name delivered in a loved tone from an optional newly invented nickname.
- `story-r5-t8-v3`: focus on appealing idea even if never tried; near overlap with contagious enthusiasm remains a monitoring item. No materially new interaction was substituted under an old ID.

The critical correction rejected changes that were less conversational, too elaborate, or conflicted with protected flagship cards. A proposed seven-card stage redistribution was **actually tested**, then removed: all sessions technically completed, but paid full-comfort rounds averaged 120.27→109.33 and minimum loss was substantial in some scenarios. A 128-subset first-session search found the only allocation with zero loss was no shift. Final 300 seeded scenarios and their repeated sessions exactly match baseline allocation/results. This safeguards existing comfort eligibility and replay; it does not fix the stage concentration. See [rejected-stage-trial.json](rejected-stage-trial.json) and [Validation Evidence](Validation_Evidence.md).

## 3. Previous audit flags

| Observation | Result | Evidence / decision |
|---|---|---|
| afterhours-009 / afterhours-extra-001 | Partially Confirmed | Existing versus newly invented nickname; wording now distinguishes both. |
| story-r3-t2-v3 / story-r3-t9-v1 | Partially Confirmed | Outing detail versus whole outing to relive; title refined. |
| story-r3-t2-v1 / story-r3-t4-v3 | Partially Confirmed | Care versus gesture more valuable than a gift; first is expressly reciprocal. |
| story-r5-t4-v2 / story-r5-t8-v3 | Confirmed | Similar excitement; narrowed second to appeal of an untried idea. Remaining near overlap documented. |
| story-r11-t11-v1 / story-r11-t14-v2 | Partially Confirmed | Must-have detail versus unshared date idea; improved distinction. |
| story-r12-t1-v3 / story-r12-t11-v3 | Partially Confirmed | Favorite moment vs partner's phrase; distinct closing prompts. |
| timed-006 / timed-043 | Partially Confirmed | Imitation versus punchline; clarified roles and mechanics. |
| story-r2-t10-v2 / story-r2-t3-v2 | Partially Confirmed | Childhood place vs childhood holiday activity; tightened. |
| mind-026 | Confirmed | Clarified category without option-ID changes. |
| mind-054 | Partially Confirmed | Multiple route candidates may fit; priority emphasized. |
| mind-055 | Confirmed | Can do all three; ask first. |
| story-r7-t10-v2 | Confirmed | Awkward Arabic repaired. |
| story-r1-t4-v1 | Confirmed | Verbal/nonverbal contradiction clarified. |
| story-r3-t5-v2 | Confirmed | Gendered awkward construction replaced with simpler Saudi text. |
| story-r8-t8-v1 | Confirmed | Picnic in both languages, explicit optionality. |
| timed-045 | Confirmed | Gift/receiver in mime clarified. |
| story-r8-t10-v2 stage | Confirmed | Light restaurant memory in stage 4. Trial shift rejected due worse selection; retain for stability. |
| Gender role balance | Partially Confirmed | 4 wife-specific vs 1 husband-specific; 104 either + 89 together. Roles in modified prompts clarified, no forced equalization. |
| Guessing concentrated opening | Confirmed | 44/44 stage 1. Trial moved paid reflective cards to later stages but reduced eligible paid level 1 sessions and other allocations. Reverted. |
| After Hours free/paid placement | Confirmed | Free stages 1/2/3/4/5 = 2/0/5/1/0; paid = 0/2/0/4/4. Level 1 and free level 2 only two prompts; not changed. |
| Excessive reliance on recall | Partially Confirmed | 23 tagged memories, 20 of them story; simple text marker counted 20 prompts (non-exhaustive). Review many first-time/retrospective groups; not proof of excessive reliance across all sessions. |
| Replay limitation | Confirmed | At low comfort free After Hours contains just two eligible cards; subsequent sessions necessarily repeat. No filler or rights change. |

**Totals: 12 confirmed, 10 partially confirmed, 0 rejected.** Confirmed observations include issues now mitigated and unresolved structural limits, not a claimed count of bugs fixed. [Semantic Review](Semantic_Review.md) records machine candidate retrieval and editorial classifications for the examined pairs; no claim of manually checking all pairs.

## 4. Commercial assessment (expected, not measured)

- Free first Together session: 62 free Together cards exist (34 dialogue + 21 guesses + 7 challenges). Actual rates depend on age/eligibility. Strong range for a trial, but guessing concentrated in opening; staged full product is not shown by all free sessions.
- Paid: 118 additional Together + 10 additional After Hours prompts. Purchase covers both experiences once; no entitlement or pricing change. Value is variety at greater comfort/depth, not a claim of conversion or income.
- After Hours has five stages, an independent affectionate premise, optional activities, 18 cards, and no competition; its constrained stock causes repeat exposure particularly at low comfort. No transfer from Together because safety and paid/free rights must be demonstrated, not assumed. More cards or a redesigned pacing algorithm is a separate future scope, not work performed here.
- 198 titles/prompts are individually reviewed, but no couples have rated enjoyment, replay value or willingness to purchase. 9.5/10 is aspiration only. A field trial with 10–15 couples would be exploratory, not statistical proof.

## 5. Release decision

**Engineering:** local content/unit/build and deterministic web-engine evidence verified. Final platform-required CI must finish on the exact candidate. No merge with mandatory tests unexecuted or unresolved material issues. The baseline release workflow automatically publishes a web edition after successful main push; merging could publish externally, so keep this candidate out of main without a resolved publication constraint. Do not change deployment configuration outside scope.

**Field:** NOT TESTED on physical iPhone, physical Safari, distribution-signed build or Apple sandbox/device purchase. **Commercial:** PENDING owner approval and real couples testing. No App Store/TestFlight deployment.
