# Semantic review | 15 December 2026

## Method and limits

All 198 live prompts, titles, roles and options were assigned individual concept groups and reviewed in four separate internal editorial batches. The primary agent critically reviewed proposed edits and the candidate union; no external Saudi reviewer or couples participated. The 178 group labels in the ledger are fine-grained editorial labels, not measured semantic embeddings. The reproducible lexical retrieval (`node scripts/final-excellence-semantic.mjs [catalog-path]`) computes both Arabic and English token cosine for **19,503 unique pairs** per edition, returning scores ≥0.48 or identical editorial group. The baseline returned 42 pairs and the final version 40 (45 unique in their union). The eight supplied suspect pairs were also examined regardless of score. This is not a claim of manual inspection of all 19,503 pairs or proof of no further overlap.

Each pair in the union is reviewed below: shared theme means a different likely answer or activity; partial overlap means potential repetition, not grounds alone for changing IDs. Compare the actual prompts in the CSV. Cross-experience distinctions explicitly considered.

| Pair | Final editorial finding |
|---|---|
| story-r5-t7-v3 / timed-021 | Partial: both guess a loved thing; verbal clues versus mimicking partner's excitement. Preserve separate difficulty/activity; monitor. |
| story-r1-t5-v3 / story-r6-t14-v3 | Partial: deferred topic versus undisclosed self-discovery; may coincide but latter specifically reveals unknown information. |
| story-r1-t2-v1 / story-r1-t4-v1 | Shared silent mechanic: signal to leave vs gesture/look of enjoyment. Different response; clarified second. |
| story-r2-t4-v1 / story-r3-t9-v2 | Shared memory context: spontaneous outing/home moment vs food/drink sensory cue. |
| mind-049 / story-r3-t2-v1 | Shared appreciation: hidden gratitude preference vs direct description of feeling cared for. |
| story-r1-t8-v3 / story-r2-t7-v2 | Shared place: sense of joint home vs personal place of calm. |
| story-r2-t5-v2 / story-r4-t7-v2 | Shared beginnings: first call detail vs first meal event, different memories. |
| afterhours-010 / story-r2-t1-v1 | Independent: current absence and longing vs first impression. |
| story-r1-t11-v1 / story-r3-t2-v3 | Partial: quick restorative outing vs retrospective detail of a short outing. |
| story-r2-t1-v1 / story-r4-t7-v2 | Shared beginnings, first personal impression vs first shared meal. |
| story-r2-t3-v2 / story-r2-t6-v2 | Shared childhood: holiday activity vs nostalgic food. |
| mind-006 / mind-016 | Shared humor; guessing what anecdote to retell vs which photograph to select. |
| story-r10-t14-v3 / story-r6-t1-v1 | Independent: fresh discovery of partner from session vs husband self-discovery lately. |
| story-r2-t8-v1 / timed-048 | Partial: mime partner's restaurant order vs verbally describe cooking method; both food guess, distinct clue/question. |
| story-r2-t12-v1 / story-r2-t6-v2 | Shared childhood sensory cue: sound vs taste/food. |
| story-r2-t1-v1 / story-r2-t5-v2 | Shared beginning, person-specific feature vs phone call. |
| story-r1-t13-v3 / story-r2-t5-v3 | Shared humor: habitual funny gesture vs a historical incident. |
| story-r2-t1-v1 / story-r2-t13-v3 | Shared beginnings, first impression vs curiosity resolved over time. |
| story-r12-t1-v3 / story-r12-t11-v3 | Partial: closing favorite moment vs partner's specific words. Clarified choose different moments if possible. |
| story-r10-t14-v3 / story-r12-t11-v3 | Shared closing: learning something new vs meaningful quote. |
| story-r10-t14-v3 / story-r12-t1-v3 | Shared closing: discovery vs enjoyment. |
| story-r2-t13-v3 / story-r2-t5-v2 | Shared beginnings: curiosity resolved vs details of call. |
| story-r2-t14-v2 / story-r3-t13-v3 | Shared photographs: existing image's unseen detail vs absent photograph of an occasion. |
| story-r5-t4-v2 / story-r5-t8-v3 | Strong baseline overlap: contagious enthusiasm vs exciting idea. Refined second around appeal of an idea even if never tried. Partial overlap can remain; no semantic replacement under same ID. |
| afterhours-009 / afterhours-extra-001 | Partial: existing beloved nickname/tone vs optional invention and reaction to a new nickname. Clarified. |
| story-r1-t11-v1 / story-r1-t13-v1 | Shared outings: restorative short outing vs unexplored destination. |
| story-r1-t11-v1 / story-r1-t7-v2 | Shared outings, restorative vs fallback destination. |
| story-r1-t11-v1 / story-r2-t4-v1 | Shared outing, general preferred reset vs specific spontaneous memory. |
| story-r1-t11-v2 / story-r1-t12-v3 | Partial: favorite time/day vs detail of ritual to preserve. |
| story-r1-t11-v2 / story-r3-t14-v1 | Shared routines: preferred time vs habit surviving life changes. |
| story-r1-t12-v3 / story-r3-t14-v1 | Partial: desired ritual detail vs actual long-lasting habit. |
| story-r1-t13-v1 / story-r1-t7-v2 | Independent: novel destination vs usual destination. |
| story-r1-t13-v1 / story-r2-t4-v1 | Independent: unvisited place vs past spontaneous event. |
| story-r1-t13-v2 / story-r1-t7-v1 | Shared food: current ideal order vs acquired taste. |
| story-r1-t13-v3 / story-r2-t13-v2 | Shared private humor: recurring gesture vs origin of inside word; different modality. |
| story-r1-t7-v2 / story-r2-t4-v1 | Shared outing: recurring destination vs spontaneous story. |
| story-r11-t11-v1 / story-r11-t14-v2 | Partial: must-have detail in planned date vs novel idea. Clarified title and constraint. |
| story-r11-t5-v1 / story-r12-t13-v1 | Shared bond: lasting relationship quality vs personal reason for choosing partner today. |
| story-r11-t9-v1 / story-r12-t13-v3 | Shared gestures: revive an affectionate habit vs optional handholding with first-time memory. |
| story-r2-t13-v2 / story-r2-t5-v3 | Shared personal humor: inside-word origins vs remembered funny incident. |
| story-r3-t6-v1 / story-r9-t5-v2 | Partial: authentic self vs comfort with silence. Clarified latter; no new duplicate. |
| story-r2-t10-v2 / story-r2-t3-v2 | Partial: childhood place and activity vs childhood holiday activity. Clarified distinction. |
| afterhours-005 / timed-021 | Independent: appreciation of partner's laugh vs playful imitation and guess. |
| story-r1-t14-v1 / story-r6-t14-v3 | Partial: pre-meeting activity vs something not yet known about partner. |
| story-r2-t3-v2 / story-r4-t4-v3 | Shared childhood: play on holidays vs evolving sense of humor. |
| story-r3-t2-v3 / story-r3-t9-v1 | Supplied extra pair, partial: one memorable detail vs entire outing to relive. |
| story-r3-t2-v1 / story-r3-t4-v3 | Supplied extra pair, partial: care in recurring behavior vs value of a gesture above gifts. |
| timed-006 / timed-043 | Supplied extra pair, partial: gentle impression with straight-face challenge vs invent punchline. |

No pair is marked resolved solely on lexical distance; several remain near-overlaps to monitor. A fully new concept may be stronger than further wording edits, but content-changing replacements are deferred rather than reusing a historical card identity without a verified migration plan. No card removed.
