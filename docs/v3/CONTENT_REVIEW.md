# Content review

All 1,008 records were scanned for schema, required bilingual text, valid stage/age/role, choice options, exact repetition and lexical similarity. `evidence/content-inventory.csv` provides one row per record. This is complete inventory coverage, not a claim that a human editor has certified every sentence.

90 entries were individually authored/reworked in `content/v3-edits.mjs`: playful private openings, second-island branching choices, twelve role-addressed prompts, and replacements for repeated experiences across games. IDs remain stable so existing no-repeat history remains valid. There are still 504 Story entries and 56 for each of the other nine games. Roles: 360 together, 636 flexible, 6 husband and 6 wife. Choice, guessing, mutual writing and shared-action modes are represented by mechanic metadata rather than fabricated additional role labels.

## Review method and evidence

The original audit reported zero lexical candidates, which did not establish semantic originality. A second pass using English TF-IDF stemmed-word cosine ≥0.55 found obvious cross-game paraphrases, such as asking about a new interest versus completing a sentence about that interest. The before/after candidate reports are retained. Those confirmed overlaps were rewritten into different interactions rather than merely changing wording.

Remaining lexical candidates involve different goals (for example receiving good news versus celebrating it, learning preference versus learning topic, affection style versus a changing life dream). These should remain in the beta editorial queue; a low score cannot rule out conceptual duplication. The script is a discovery tool, not an embedding-based semantic oracle or a cultural reviewer.

| Dimension | Verification performed | Limit |
|---|---|---|
| Clarity / feasibility | Bounded text; revised prompts give an actionable next step | Read-aloud review needed for every unrevised entry |
| Originality | Exact scan, lexical scan, all-pairs TF-IDF candidate review, authored replacements | No exhaustive semantic uniqueness guarantee |
| Fun | Playful openings and non-food guessing prompts | Only couples can validate whether these are fun |
| Stage / age | Valid metadata; engine filtering and progression tests | Numeric correctness alone does not establish perfect pacing |
| Culture / dialect | Saudi phrasing in revised entries, voluntary actions, no stereotyped role assumptions | Gulf bilingual specialist review is still required |
| Role | Explicit valid metadata and six entries addressed to each spouse | Role-specific content is a small share by design |
| Translation | Complete AR/EN and independently written new English | Unrevised catalog needs bilingual editorial sign-off |
| Interaction | Choices, movement-free improvisation, memory, private writing, optional affection | Actual comfort depends on both players |

## Category balance

Automatic primary-category proxy: discovery 127 (12.6%), emotional 276 (27.4%), play 170 (16.9%), interaction 100 (9.9%), romance 335 (33.2%). The classification uses broad legacy tags and assigns only one category per item. It is not a reliable measure of actual emotional effect; a playful action can also be romantic. The proposed 25/20/20/20/15 mix is **not achieved or certified**. Next editorial pass should retag by actual interaction intent, reduce romance dominance and test laughter/discovery frequency in complete sessions rather than inflating counts.

## Reproduction

`node content/build-library.mjs --check`

`npm run audit:content`

`node scripts/review-content.mjs`

References in `content/EDITORIAL.md` inform broad communication concepts. New material is original; competitor prompts are not used as templates. A specialist should complete the remaining judgment-based fields in the inventory before commercial release.

The final 14-candidate inspection confirmed one further duplicate: choosing comfortable closeness in `story-r10-t12-v1` versus `afterhours-038`. The latter now offers an imaginary-star action; 90 records have been revised in total. Remaining comparisons are retained with their actual prompts in the JSON. They differ in task: announcing versus celebrating news; changed ambitions versus changed affection; a comfortable setting versus expressing care; general ideas versus a future date; requesting affection versus acknowledging it; tomorrow’s anticipation versus practical help. These judgments remain open to specialist challenge and beta feedback rather than being treated as a universal originality certificate.
