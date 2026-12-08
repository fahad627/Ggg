import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { readHistory, remember, selectSession } from '../game.mjs';

const deck = JSON.parse(await readFile(new URL('../cards.json', import.meta.url)));
const cards = deck.flatMap(round => round.cards);
const select = (age, history = []) => selectSession(deck, age, history, () => 0);

test('504 original card pairs have stable IDs and 12 escalating rounds', () => {
  assert.equal(cards.length, 504);
  assert.equal(new Set(cards.map(card => card.id)).size, 504);
  assert.deepEqual(deck.map(round => round.phase), [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3]);
  assert.equal(deck.filter(round => round.kind === 'surprise').length, 3);
  for (const lang of ['ar', 'en']) {
    const pairs = cards.map(card => card.topic[lang] + '\n' + card.instruction[lang]);
    assert.equal(new Set(pairs).size, 504);
    assert.ok(cards.every(card => card.topic[lang] && card.instruction[lang]));
    assert.equal(new Set(cards.map(card => card.instruction[lang])).size, 504);
    assert.ok(cards.every(card => !/[{}|]/.test(card.instruction[lang])));
    assert.ok(cards.every(card => !card.instruction[lang].includes('{topic}')));
    const script = lang === 'ar' ? /\p{Script=Arabic}/u : /\p{Script=Latin}/u;
    assert.ok(pairs.every(value => script.test(value)));
  }
});

for (const age of [1, 2, 3, 4, 5]) {
  test(`duration ${age} prefers tailored cards and rotates through 18 nonrepeating sessions`, () => {
    let seen = [];
    for (let session = 0; session < 18; session++) {
      const rounds = select(age, seen);
      assert.equal(rounds.length, 12);
      for (const { card } of rounds) {
        assert.ok(!seen.includes(card.id), card.id);
        assert.ok(card.age === 0 || card.age === age);
        if (session < 6) assert.equal(card.age, age);
        seen = remember(seen, card);
      }
    }
    const fallback = select(age, seen);
    assert.equal(fallback.length, 12);
    fallback.forEach(({ card }, round) => assert.equal(card.id, seen[round]));
  });
}

test('a fresh topic comes before a recently displayed variant', () => {
  const first = select(1);
  const second = select(1, first.map(({ card }) => card.id));
  assert.ok(second.every(({ card }, index) => card.topicId !== first[index].card.topicId));
});

test('storage errors and malformed history degrade to an empty history', () => {
  for (const value of [null, '{}', '"bad"', '[' ]) {
    assert.deepEqual(readHistory({ getItem: () => value }), []);
  }
  const blocked = { getItem() { throw new Error('blocked'); } };
  assert.deepEqual(readHistory(blocked), []);
  assert.deepEqual(readHistory({ getItem: () => '["valid",4]' }), ['valid']);
  assert.throws(() => select(0), /Invalid relationship length/);
});

test('remembering an existing card moves it to the end without growing history', () => {
  const original = cards.map(card => card.id);
  const updated = remember(original, cards[0]);
  assert.equal(updated.length, 504);
  assert.equal(updated.at(-1), original[0]);
  assert.equal(new Set(updated).size, 504);
});

test('all service worker assets exist and remain inside the web app', async () => {
  const worker = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const paths = [...worker.matchAll(/'\.\/([^']+)'/g)].map(match => match[1]);
  assert.ok(paths.includes('cards.json'));
  assert.ok(paths.includes('privacy.html'));
  for (const path of paths) assert.ok((await readFile(new URL('../' + path, import.meta.url))).length);
});
