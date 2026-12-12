# Between Us iOS — product and evidence review (2026-12-12)

Scope: four exposed native games, not web or six dormant mechanics. Baseline source f895b2d29b3e4837c644776b655a643506a5102f; GitHub Actions run 48901810475, native-content-report artifact 16584451849. Swift-generated active catalog: 726 cards, 1,062 total, 158 preview, 0 structural errors, 0 exact normalized prompt duplicates, 54 lexical candidate comparisons (not 54 proven duplicates). Story 504, Mind 74, Your Moment 74, After Hours 74. Roles: either 325, together 389, husband 6, wife 6. 92 choice cards have three distinct labels in both languages in the baseline. No evidence that all cards are individually editorially approved.

## Editorial decisions
Review all 54 lexical comparisons in the baseline, retaining purposeful contrasts (e.g. past love message versus new love message, support versus understanding, gratitude versus compliments). Eleven story IDs revised in this follow-up: story-r10-t1-v1, story-r8-t2-v3, story-r9-t6-v2, story-r6-t9-v2, story-r3-t7-v2, story-r12-t5-v2, story-r7-t13-v3, story-r4-t14-v1, story-r4-t11-v2, story-r9-t5-v2, story-r11-t11-v1. Preserve stage, role, kind, age and access. Keep consent and skipping. The earlier seven card revisions and rotation/transition improvements remain. Re-run native audit before accepting the new candidate count. No card deletions. Lexical overlap does not establish meaning or original provenance.

## Reference crosswalk (conceptual alignment, not clinical validation)
| Experience | Concepts | Actual examples in baseline/new edits |
|---|---|---|
| Our Story | Gottman love maps, admiration, turning toward, shared meaning; Johnson responsiveness; Eight Dates play and intimacy | story-r6-t2-v1 (being oneself); story-r6-t2-v2 (feeling heard); story-r12-t11-v3 (title for tonight) |
| On Your Mind | Gottman love maps; learning preferences, checking assumptions | mind-001, mind-002. Score is game performance only, not relationship quality. |
| Your Moment | Eight Dates fun/adventure; Aron et al. shared novelty | timed-009 (no yes/no); timed-025 (weather report); actual shared playful activity not just reading |
| After Hours | Johnson safe connection, Gottman fondness; Eight Dates intimacy; gratitude research | afterhours-012 (choice of affection, including talking), afterhours-004 (specific appreciation), afterhours-044 (playful flirting) |

Stage 1 light shared play; 2 learning and memories; 3 understanding and support; 4 affectionate connection; 5 shared meaning and voluntary closing. Current coverage is stronger for connection/novelty than for conflict repair, money or parenting. That is acceptable for a leisure product; do not convert it into therapy or imply all Eight Dates topics are implemented.

Sources:
- Gottman Institute, [Seven Principles and relationship therapy](https://www.gottman.com/blog/an-introduction-to-the-gottman-method-of-relationship-therapy/), [Love Maps](https://www.gottman.com/blog/the-sound-relationship-house-build-love-maps/), [Eight Dates topics](https://www.gottman.com/blog/the-eight-conversations-that-matter-most-in-relationships/).
- Sue Johnson (2008), [Hold Me Tight](https://www.hachettebookgroup.com/titles/sue-johnson/hold-me-tight/9780316113007/), [ICEEFT](https://iceeft.com/eft-books/). Inspiration only; no EFT program or therapeutic outcome claim.
- Aron et al. (2000), [shared novel activities](https://pubmed.ncbi.nlm.nih.gov/10707334/). Supports concept of shared novelty; not evidence this app works.
- Algoe et al. (2010), [everyday gratitude](https://doi.org/10.1111/j.1475-6811.2010.01273.x).
- Impett et al. (2024), [critical review of love languages](https://doi.org/10.1177/09637214231217663); Flicker & Sancier-Barbosa (2025), [test of primary-love-language matching](https://pubmed.ncbi.nlm.nih.gov/39420529/). Do not assign fixed types or imply matching predicts relationship quality. Use varied voluntary expressions instead.

The native CSV now proposes topic-to-reference themes from tags, explicitly marked suggested_not_verified. These are triage labels, not direct quotations, source attribution, or proof of editorial approval. Suggested marketing (AR): ألعاب زوجية مستوحاة من كتب وأبحاث العلاقات.
Suggested marketing (EN): Couples games inspired by relationship books and research.
Internal evidence boundary: No endorsement, diagnosis, treatment, guaranteed outcomes or clinical validation.

## Product scorecard (proposed weights, not measured outcomes)
Content and language 25%; game dynamics 20%; pacing 15%; replay 15%; commercial clarity 10%; technical stability/accessibility/privacy 15%. Review code and generated catalog; do not award 9.5 based on commits. Human review all cards in both languages; confirm candidate edits, partner role language, optionality, cultural fit; real-device tests including Arabic/English, Dynamic Type/VoiceOver, background, resume and StoreKit. Test with 10–15 consenting adult couples as a formative pilot, no collection of private answers. Proposed pilot targets (not benchmarks): at least 80% finish their chosen first session, at least 80% rate fun positively, fewer than 10% of cards skipped specifically for unclear instructions, at least 60% choose to play again within seven days. Ask why people skip or decline purchase; report counts and uncertainty. These targets are internal hypotheses, not results or sufficient clinical evidence. Review feedback and repeat testing before commercial release.

## Release status
Draft PR 5. Previous revision catalog audit succeeded; latest revision needs CI. A simulator build is not a physical-device test. No full human review or couple trial performed here. No merging or publishing as part of this follow-up. 
