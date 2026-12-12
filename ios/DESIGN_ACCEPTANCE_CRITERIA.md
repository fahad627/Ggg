# Between Us — iOS design acceptance criteria

Baseline: main, 7297842d8b07f4a2939e698a8f8d7f9238625fa5. Scope: four active native experiences, Discover, saved experiences, settings, About, purchase and session states. Review of SwiftUI/SceneKit source and solid-color contrast calculations; no screenshot/real-device visual sign-off. Preserve the existing identity, four games, card counts, game mechanics, and privacy.

## Weighted scorecard (proposed internal rubric)
| Dimension | Weight | Current source-review assessment /10 | Evidence / acceptance criteria |
|---|---:|---:|---|
| Visual identity and art direction | 15% | 8.5 | Existing navy, sky, coral, cream and mint; each game has recognizable original scene. Verify rendered art, no stock-like generic look or visual clutter. |
| Hierarchy and clarity | 15% | 8.0 | One dominant action per state, game name/goal evident immediately, prompt visually dominant. No duplicate stage explanations; visible path to play/skip. |
| Layout and typography | 15% | 8.0 | Arabic and English natural line breaks, scalable type, comfortable margins (16–24 pt target), no truncation or horizontal clipping; long names/prompts; small and large screens. |
| Color contrast and accessibility | 15% | 6.5 | WCAG-inspired 4.5:1 ordinary text, 3:1 large text and meaningful nontext indicators; target 44×44 pt controls per Apple HIG; VoiceOver order, Dynamic Type and no color-only cues. Verify actual composited backgrounds. |
| Gameplay visual ergonomics | 15% | 8.0 | Shared-phone prompt readable, essential actions easy to reach, roles explicit, hidden choices private, no compulsory extra interaction; content before decoration. |
| Distinctiveness of four games | 10% | 8.0 | Story = islands; Mind = hidden choice/reveal; Your Moment = gift; After Hours = calm intimate scene. Distinction beyond title/icon; consistent shared controls. |
| Motion, rendering and performance | 10% | 7.5 | Reduce Motion disables nonessential movement; no visual hitch when advancing; profile actual device memory/frame pacing, test background/resume. Target responsive 30 fps for 3D scenes on supported devices, not yet measured. |
| Purchase and trust design | 5% | 8.5 | Actual StoreKit price, one-time payment, clear free/full value, restore, easy dismissal; public message short: ألعاب زوجية مستوحاة من كتب وأبحاث العلاقات. |

Provisional weighted score: 7.825/10 (round to 7.8); visual polish and actual usability are unverified. Score is an editorial assessment, not a user-testing measurement. No claim of 9.5 until screenshot review and device testing pass.

## Confirmed contrast findings (solid sRGB, not sampled rendered pixels)
| Foreground / background | Ratio | Assessment |
|---|---:|---|
| #FF9270 / #F8F4EA | 1.99:1 | fails ordinary and large text |
| #91C9E8 / #F8F4EA | 1.63:1 | fails ordinary and large text |
| #A8D5BA / #F8F4EA | 1.48:1 | fails ordinary and large text |
| #101C35 / #FF9270 | 7.74:1 | passes ordinary text |
| #101C35 / #F8F4EA | 15.42:1 | passes ordinary text |
| #91C9E8 / #101C35 | 9.46:1 | passes ordinary text |

Affected source: ExperienceViews.swift uses coral for role labels and stage title; SupportingViews.swift uses mint for purchase success; About and decorative icon accents use coral/sky. Actual materials and scene overlays require screenshot verification. Keep brand palette for backgrounds and art, use semantic foreground tokens in light mode (candidate coral ink #9B3D24 on cream 6.19:1, green ink #245C44 7.11:1, blue ink #285575 7.22:1). Existing dark-on-coral primary CTA is already good.

## Prioritized design backlog
P0: fix meaningful low-contrast labels/icons in light mode, audit active states, preserve dark palette. Ensure purchase price/success and role indicators are readable.
P0: test Arabic RTL, English LTR, largest Dynamic Type, VoiceOver, touch target spacing and private choice backgrounding.
P1: Discover has fixed minimum 180 pt art plus carousel and bottom actions; test compact heights and large text, offer scroll or adaptive layout if clipped. Make four-game navigation discoverable without relying on page dots alone.
P1: Story duplicates progress via island capsules, round counter, progress bar and potentially two stage transition messages. Reduce duplicate explanation; keep meaningful stage and round information.
P1: gift buttons are three side-by-side with large fixed icon size; test long labels and accessibility sizes, stack/adapt if needed.
P1: define a consistent visual focal point in every state (prompt, secret choice, guess, reveal, gift selection, consent, ending), not identical cards for all games.
P2: profile SceneKit rebuilds, transitions, static fallback/Reduce Motion; verify visual quality and battery on device.
P2: verify purchase counts and one-time price on StoreKit sandbox; shorten public About copy, retain details in internal documentation.

## Verification matrix
For each of four games: Discover, start, first visible interaction, key unique mechanic, skip, consent where applicable, pause/resume, completion and replay. Also settings and purchase. Capture dark-only × AR/EN on small and standard/large iPhone simulator, test largest accessibility text and VoiceOver on representative device. Inspect layout and contrast visually, not just source. Test first-session navigation with consenting couples; proposed internal target: first card reached within 30 seconds without coaching. No private answers collected. Record screenshot, device, build SHA, result and defect severity for every failed criterion. No commercial release with open P0 defects.

References: [Apple HIG Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Apple HIG Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). WCAG contrast is used as a measurable internal benchmark, not a claim of native app conformance.

The owner subsequently selected a permanent night appearance. The following implementation supersedes the light-mode backlog; the original score and contrast findings remain the historical baseline. No merge without separate owner approval.


## Dark-only implementation (owner direction)
- Force dark appearance at the application window and generated Info.plist. Remove appearance picker and ignore legacy system/light preferences without touching saved games or other settings.
- Preserve original night scene art and palette. Use opaque #1B2B47 panels and secondary buttons, a navy badge behind scene labels, and stronger secondary-button outlines.
- Keep the story island indicator and round count; omit the duplicate linear progress bar only in Story. Stack gift/door choices at accessibility Dynamic Type sizes.
- Solid sRGB contrast on #1B2B47: cream #F8F4EA 12.89:1, coral #FF9270 6.47:1, sky #91C9E8 7.90:1, mint #A8D5BA 8.69:1. On #101C35, ratios are 15.42, 7.74, 9.46 and 10.40 respectively. These are computed token ratios, not rendered-screen measurements.
- Regression UI test launches with legacy light preference, checks that the appearance picker is absent, and attaches Discover and Settings screenshots for visual inspection. This test alone does not prove the rendered color scheme.
- Remaining: inspect simulator/device screenshots (including system light setting), validate compact Discover layout, VoiceOver, Dynamic Type, actual scene contrast and rendering performance. Build/test and commercial design score are unverified until evidence is available.
