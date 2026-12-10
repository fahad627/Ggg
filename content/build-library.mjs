import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { edits } from './v3-edits.mjs';

const root = new URL('../', import.meta.url);
const existing = JSON.parse(await readFile(new URL('cards.json', root), 'utf8'));
const storyStages = [1, 1, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5];
const storyTags = [
  ['preferences'], ['play'], ['memories'], ['preferences'],
  ['appreciation'], ['support'], ['romance'], ['plans', 'romance'],
  ['romance'], ['closeness'], ['expression', 'romance'], ['closeness'],
];
const config = {
  mind: { stage: 2, kind: 'choice', tags: ['preferences'], role: 'either', premium: false },
  sync: { stage: 2, kind: 'choice', tags: ['preferences', 'plans'], role: 'together', premium: true },
  lines: { stage: 3, kind: 'prompt', tags: ['expression'], role: 'either', premium: true },
  moments: { stage: 3, kind: 'memory', tags: ['memories'], role: 'either', premium: true },
  unspoken: { stage: 1, kind: 'action', tags: ['play'], role: 'either', premium: false },
  timed: { stage: 4, kind: 'action', tags: ['play', 'romance'], role: 'either', premium: true },
  curtain: { stage: 2, kind: 'question', tags: ['play', 'plans'], role: 'either', premium: true },
  messages: { stage: 3, kind: 'message', tags: ['expression', 'appreciation'], role: 'either', premium: true },
  afterhours: { stage: 4, kind: 'question', tags: ['romance', 'closeness'], role: 'either', premium: true },
};

// These recurring subtopics are editorial assignments to the authored order.
// They give adaptive choice engines meaningful groups beyond their broad tags.
const choiceSubtopics = {
  mind: [
    'food','leisure','time-together','care','home','food','leisure','home',
    'travel','care','leisure','leisure','food','time-together','care','memories',
    'food','leisure','adventure','care','play','food','time-together','care',
    'leisure','home','time-together','care','conversation','food','travel','play',
    'adventure','care','home','conversation','memories','care','care','leisure',
    'adventure','conversation','food','conversation','travel','adventure','leisure','care',
    'conversation','travel','conversation','food','travel','travel','conversation','conversation',
  ],
  sync: [
    'time-together','care','home','time-together','care','leisure','time-together','adventure',
    'conversation','care','memories','conversation','adventure','time-together','home','leisure',
    'time-together','conversation','conversation','care','travel','time-together','conversation','romance',
    'conversation','dreams','adventure','romance','care','memories','travel','home',
    'conversation','conversation','care','leisure','home','dreams','travel','romance',
    'leisure','leisure','care','home','care','care','appreciation','adventure',
    'appreciation','adventure','time-together','time-together','care','home','care','memories',
  ],
};
for (const subtopics of Object.values(choiceSubtopics)) assert.equal(subtopics.length, 56);

const library = existing.flatMap((round, roundIndex) => {
  const stage = storyStages[roundIndex];
  return round.cards.map(card => ({
    id: 'story-' + card.id,
    game: 'story',
    stage,
    age: card.age,
    kind: round.kind === 'question' ? 'question' : 'action',
    title: card.topic,
    text: card.instruction,
    tags: storyTags[roundIndex],
    role: round.kind === 'question' ? 'either' : 'together',
    premium: stage > 1,
    ...(round.kind === 'action' ? { duration: 30 } : {}),
  }));
});

const legacyEdits = JSON.parse(await readFile(new URL('content/legacy-edits.json', root), 'utf8'));
for (const card of library) {
  if (legacyEdits[card.id]) card.text = legacyEdits[card.id];
}

const source = await readFile(new URL('content/authored.txt', root), 'utf8');
let game;
const counts = {};
for (const [lineIndex, raw] of source.split(/\r?\n/).entries()) {
  if (!raw || raw.startsWith('#')) continue;
  if (raw.startsWith('@')) {
    game = raw.slice(1);
    assert.ok(config[game], 'Unknown game on line ' + (lineIndex + 1));
    assert.ok(counts[game] === undefined, 'Repeated game section ' + game);
    counts[game] = 0;
    continue;
  }
  assert.ok(game, 'Missing game header');
  const parts = raw.split('|');
  assert.ok(parts.length === 4 || parts.length === 5, 'Invalid field count on line ' + (lineIndex + 1));
  assert.ok(parts.every(part => part && part === part.trim()), 'Empty or untrimmed field on line ' + (lineIndex + 1));
  const [arTitle, enTitle, ar, en, extra] = parts;
  const index = counts[game]++;
  const settings = config[game];
  const card = {
    id: game + '-' + String(index + 1).padStart(3, '0'),
    game,
    stage: settings.stage,
    age: 0,
    kind: settings.kind,
    title: { ar: arTitle, en: enTitle },
    text: { ar, en },
    tags: [...settings.tags],
    role: settings.role,
    premium: settings.premium,
  };
  if (game === 'mind' || game === 'sync') {
    card.tags.push(choiceSubtopics[game][index]);
    assert.ok(extra, 'Missing options on line ' + (lineIndex + 1));
    card.options = extra.split(';').map((pair, option) => {
      const labels = pair.split('~');
      assert.equal(labels.length, 2, 'Invalid option on line ' + (lineIndex + 1));
      assert.ok(labels.every(label => label.trim()));
      return { id: String.fromCharCode(97 + option), label: { ar: labels[0], en: labels[1] } };
    });
    assert.equal(card.options.length, 3);
  } else if (game === 'curtain') {
    assert.ok(['question', 'action'].includes(extra));
    card.kind = extra;
    card.role = extra === 'action' ? 'together' : 'either';
    card.stage = Math.min(4, 1 + Math.floor(index / 14));
  } else if (game === 'afterhours' && extra === 'action') {
    card.kind = 'action';
    card.role = 'together';
    card.duration = 30;
  } else {
    assert.equal(extra, undefined, 'Unexpected field on line ' + (lineIndex + 1));
  }
  if (game === 'unspoken') card.duration = 45;
  if (game === 'timed') {
    card.duration = /عشرين/.test(ar) ? 20 : /نصف دقيقة|ثلاثين|ثلاثون/.test(ar) ? 30 : /دقيقة/.test(ar) ? 60 : 30;
    card.stage = index < 16 ? 1 : index < 32 ? 3 : index < 46 ? 4 : 5;
    card.tags = card.stage === 1 ? ['play'] : card.stage === 3 ? ['expression', 'appreciation'] : card.stage === 4 ? ['romance'] : ['closeness'];
  }
  if (game === 'afterhours') card.stage = index < 14 ? 3 : index < 42 ? 4 : 5;
  library.push(card);
}

for (const gameId of Object.keys(config)) assert.equal(counts[gameId], 56, gameId + ' needs 56 authored prompts');
for (const edit of edits) {
  const card = library.find(card => card.id === edit.id);
  assert.ok(card, 'Unknown editorial replacement ' + edit.id);
  Object.assign(card, edit);
}
// Use narrow, explicit topic words so optional filters describe real subject matter.
for (const card of library) {
  const english = card.title.en + ' ' + card.text.en;
  const arabic = card.title.ar + ' ' + card.text.ar;
  if (/\b(travel\w*|trips?|journeys?|flights?|airport|suitcase)\b/i.test(english)
      || /سفر|سفرة|سفرات|رحلة|رحلات/.test(arabic)) card.tags.push('travel');
  if (/\b(dreams?|ambitions?|aspirations?|goals?)\b/i.test(english)
      || /أحلام|أحلم|حلم|طموح|هدف/.test(arabic)) card.tags.push('dreams');
  card.tags = [...new Set(card.tags)];
}
assert.equal(library.length, 1008);
const serialized = JSON.stringify(library) + '\n';
const destination = new URL('content/library.json', root);
if (process.argv.includes('--check')) assert.equal(await readFile(destination, 'utf8'), serialized, 'Rebuild content/library.json');
else await writeFile(destination, serialized);
console.log(JSON.stringify({ total: library.length, byGame: { story: 504, ...counts } }));
