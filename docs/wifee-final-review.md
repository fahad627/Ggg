# WIFEE final editorial and integration review

Base: `review/ios-two-experiences` at `b195671a8e51be52138654a5342af7f9f511477d` (PR #8). The existing native two-experience flow and WIFEE changes are preserved.

## Release contract

| Surface | Result |
|---|---|
| Brand | WIFEE / وايفي; natural uses of «بيننا» inside prompts remain |
| Visible games | سوا / Together, آخر السهرة / After Hours |
| Purchase | Existing single non-consumable entitlement; bundle/product IDs unchanged |
| Fixed answers | Guessing rounds only |
| Local data | Existing keys and legacy catalog retained; curated resumes omit retired shipped cards |
| Scope | Editorial, brand and integration fixes; no new product feature |

## Editorial pass

Reviewed the 715-card native presentation exported by the base commit. The review considered actual rendered Arabic, retained English, repeated conversational outcomes, role meaning, explicit instructions and stage placement. The source catalog alone does not represent the native wording because Swift applies several editorial layers.

This pass retires 168 additional cards and rewrites 36 bilingual prompts. The 11 earlier retirements remain in force: 179 retired cards total, 547 presented cards remaining, 131 free. Source/legacy counts remain 1,062 native cards and 1,008 original shared cards for backward compatibility; those are not advertised as the playable inventory.

| Presented experience | Content sources | Cards |
|---|---|---:|
| Together | 379 conversation/story cards, 67 guessing cards, 59 challenges | 505 |
| After Hours | Gradual optional romantic activities | 42 |

The complete decision ledger is `content/presentation-review.json`. Every semantic retirement points to the stronger retained card, except five instruction-only prompts removed as weak play content. Examples:

| Removed | Retained | Reason |
|---|---|---|
| `mind-007` | `mind-003` | Same first action on a day off |
| `story-r4-t3-v3` | `story-r2-t10-v2` | Same childhood place and activity |
| `story-r12-t3-v3` | `story-r10-t14-v3` | Same discovery about the partner tonight |
| `timed-extra-010` | `timed-038` | Same color-based naming game |
| `afterhours-011` | `afterhours-005` | Same appreciation of the partner's laugh |

Rewrites remove lists of suggested answers from open prompts, clarify hand-move rules, correct awkward Arabic pronouns and English wording, align changed titles, and preserve optionality. Required guessing choices remain localized and distinct. Consent controls remain in gameplay rather than repeated as several standalone cards.

These are editorial judgments, not a mathematical proof that no two cards ever share a theme. Sharing a theme is useful for a gradual session; asking for the same answer with different wording is what this pass removes.

## Integration fixes

- The web edition now presents the same two games and uses the same reviewed catalog, including real guessing inside Together rather than independent guessing/challenge menu entries.
- Native CI compiles the exact Swift catalog, compares its final text and free allocation to `content/presentation-library.json`, and rejects drift. It also rejects exact duplicates in either language and non-guessing closed prompts.
- Generated Swift editorial decisions are checked against the JSON ledger.
- Curated native resume removes retired prompts from remaining cards and reserve, clears a replaced current card's secret answers/consents, and retains completed rounds and custom cards.
- Mixed web sessions preserve the interaction type when adapting the next prompt, and allocate available stages without demanding missing stages after filtering.
- App names, install manifests, update pages, purchase copy, social copy and FAQ use WIFEE and the two-game offer. Old storage and StoreKit identifiers stay stable.

## Verification

The Node suite covers both experiences through complete sessions for five relationship lengths, three comfort ceilings, free/paid access, guessing secrecy after restoration, exclusions of retired cards, and retained natural uses of «بيننا». Native tests cover a whole mixed session through serialization, consent and guessing, limits and entitlements, retired-card restoration, and daily/weekly curated entries. Browser tests cover both menus, opening without fixed answers, hidden guessing after reload, updates and privacy.

For final pass/fail results use the GitHub Actions runs attached to the PR head. Physical-device review, Apple account configuration and App Store submission are separate from these automated checks.
