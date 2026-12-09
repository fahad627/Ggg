# Between Us game engines

The browser and room service import `core/game-engine.mjs`. Ten separate modules in `core/games/` implement their rules. All transitions return new serializable state. The caller owns persistence, encryption, network authorization and purchase entitlements.

```js
import {
  createSession, transition, publicView, serializeSession, restoreSession,
} from './core/game-engine.mjs';

const session = createSession('story', {
  players: { husband: 'Fahad', wife: 'Sara' },
  relationshipAge: 2,
  rounds: 10,
  durationMinutes: 15,
  level: 5,
  maxStage: 5,
  excludedTags: [],
  preferredTags: [],
  sound: false,
  haptics: true,
}, library, seenCardIds);

const next = transition(session, {
  type: 'reveal',
  role: 'husband',
  expectedVersion: session.version,
});
const screen = publicView(next, 'husband');
const saved = serializeSession(next);
const resumed = restoreSession(saved);
```

## Content and settings

The content library is an array of `{id, game, stage, age, kind, title:{ar,en}, text:{ar,en}, options?, duration?, tags, role, premium}`. Options are `{id,label:{ar,en}}`. Supported `kind` values are `question`, `action`, `choice`, `prompt`, `memory`, and `message`. Supported content roles are `either`, `husband`, `wife`, and `together`.

`relationshipAge` is 1–5. Cards with age 0 are available to all age groups. `rounds` is 1–60, `durationMinutes` is 0, 5, 15, 30 or 60, `level` and `maxStage` are 1–5. Zero minutes means open duration. The duration is an advisory session deadline. Activity timers have enforced deadlines.

The caller must pass content permitted by the actual purchase entitlement. A client-set `premium` field or `maxStage` value is a presentation choice. The engine does not authorize App Store purchases. Set `maxStage:1` and pass the free library for the free story preview. Full story sessions include all stages up to `maxStage`; short requested sessions are raised to one round per included stage. After Hours uses stages 3–5 up to the allowed level. If filters leave insufficient cards for all required stages, the engine rejects the session with `NO_CONTENT`.

History is an array of previously displayed IDs, ordered oldest to newest. Selection favors unseen cards, then the oldest seen cards, with relationship-specific and preferred topics used as tie-breakers. Displayed cards enter history on explicit reveal. Skipping a closed card leaves it unseen. Every session has distinct displayed IDs. In Sync may move a later card with a shared subtopic into the next round after matching choices, or explore a different subtopic after different choices. Broad classification tags are excluded from this adaptation.

## Player handoff and private state

`role` is the round opener. `activeRole` is the player expected to act now. They differ during guesses and second answers. Both values use `husband` or `wife` and never depend on translated names.

Every card starts hidden. After the first private answer, the engine switches `activeRole` and returns to `phase:'hidden'` with a `handoffPhase`. The new player must press their reveal control before proceeding. This reveal restores the pending phase and records no duplicate history entry.

Use `publicView(state, authenticatedRole)` for remote responses. It removes the deck, future prompts, hidden current prompt and the other person’s private answer until the comparison/reveal result. A person who has not opened the card receives `current:null`. Mime clues stay hidden from the guesser even when the performer is acting. During memory ordering, `memories` contains both labels, with dates withheld until the order is submitted.

For one shared phone, render `publicView(state, state.activeRole)` and clear input fields on handoff. Do not retain an earlier projection in the DOM after a state change. The plaintext full state contains drafts until a round completes. Protect any persisted full state with the platform storage layer. Private answers are cleared on skip, next round, completion or end. The message game also offers `delete-messages` to erase current messages immediately and start a closed card again.

## Events

Every event accepts `role`, `expectedVersion` and `now`. Omit `role` only for trusted local callers. The room server supplies the authenticated role and server time. A mismatching version throws `STALE_EVENT` without modifying the source state. Unknown actors, wrong turns, invalid values and out-of-phase actions are rejected.

| Event | Fields | Availability |
| --- | --- | --- |
| `reveal` | None | Hidden phase, active player |
| `answer` | `value` | Answer phases, active player |
| `guess` | `value` | Mind guess or running mime timer, guessing player |
| `order` | `value:['husband','wife']` or reverse | Memory ordering, round opener |
| `start-timer` | `now` | Timer ready, round opener |
| `timer-expired` | `now` | Running timer after deadline |
| `judge` | `success:boolean` | Mime running/expired timer, performer |
| `consent` | None | Optional After Hours action, current player |
| `choose-door` | `door:'dawn'|'tide'|'sky'` | Door scene, round opener |
| `set-reveal-time` | `revealAt` timestamp, `now` | Message waiting phase, either player |
| `reveal-messages` | `now` | Both agreed and reveal time reached |
| `done` / `next` | None | Completed interaction, round opener |
| `skip` | None | Any active phase, either player |
| `delete-messages` | None | Active message session, either player |
| `end` | None | Any active phase, either player |

Choice answers are option ID strings. Text answers are trimmed nonempty strings of at most 2,000 characters. Mime guesses are at most 240 characters. Memory answers are `{label, date}` with label at most 240 characters and a real ISO date in `YYYY-MM-DD` format.

A new message reveal proposal must be within the next 24 hours. The other person can accept the same proposal after its instant has passed, up to 24 hours later. They must both choose the same instant before either can reveal the messages. Editing a proposal invalidates an earlier mismatching agreement.

## Games and phases

| Game | Interaction |
| --- | --- |
| `story` | Five ordered islands. Reveal, discuss or voluntarily start an action timer, then complete or skip. Each stage unlocks as the journey reaches it. |
| `mind` | Owner opens and privately chooses. Partner opens after handoff and guesses. Both answers appear at result and a match earns a shared point. |
| `lines` | Each opens and writes a sentence completion privately. Both texts are revealed together after the second submission. |
| `moments` | Each contributes a real memory with its date. Opener sorts the two memory labels chronologically, then the dates are revealed. |
| `unspoken` | Performer opens a private clue and starts a timer. Partner guesses without seeing the clue. Performer confirms success with `judge`. |
| `sync` | Each independently chooses after their own reveal. Matching choices yield a shared point and influence the next topic. |
| `timed` | Open a hidden challenge, voluntarily start the timer, then confirm after expiry or skip at any point. |
| `curtain` | Choose a door to reveal its question or activity. The selected path affects the stage of later door choices. Unopened door text is withheld. |
| `messages` | Each privately writes a letter, both agree on when to open it, then both messages reveal together. Messages are deleted when moving on or ending. |
| `afterhours` | Emotional questions progress through stages 3–5. Optional affectionate activities require agreement from each player with a hidden handoff. |

`availableActions` in the projection describes action names available to that viewer. `current` is either null or the localized content item. Other projection fields are `schemaVersion`, `id`, `gameId`, `settings`, `status`, `phase`, `handoffPhase`, `role`, `activeRole`, `roundIndex`, `rounds`, `stage`, `stageProgress`, `revealed`, `answers`, `answered`, `memories`, `result`, `score`, `timer`, `consents`, `revealAt`, `revealProposals`, `doors`, `route`, `history`, `achievements`, `outcomes`, `startedAt`, `sessionDeadline`, and `version`.

`status` is `active`, `complete` or `ended`. Interactive phases are `hidden`, `answer`, `guess`, `second-answer`, `ordering`, `consent`, `timer-ready`, `timer-running`, `timer-done`, `result`, `doors` and `reveal-wait`. A timer is `{startedAt,deadline,seconds}`. Scores are `{matches,attempts,completed}`. Results may contain `match`, `correct`, `success`, `guess`, `order`, or revealed `answers`, depending on the game.

Matching scores describe only the choices made during that game. They are not a psychological measure of the couple. Skipping deducts no points. Shared achievements are `first-story`, `same-wave`, `different-night`, `ten-moments`, `discover-us` and `new-story`.

## Verification

Run `node --test tests/engines-v2.test.mjs`. The suite covers complete flows for all ten games, role-gated reveal, private answers, mime secrecy, chronological ordering, timer expiry/restoration, consensual message reveal, branching routes, five-stage progression, free stage limits, adaptive topics, history, immutable errors, stale events and draft deletion.
