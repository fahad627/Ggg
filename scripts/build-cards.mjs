import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const source = await readFile(new URL('cards.txt', root), 'utf8');
const rounds = [];

for (const [index, line] of source.split(/\r?\n/).entries()) {
  if (!line || line.startsWith('#')) continue;
  const parts = line.split('|');
  const location = `cards.txt line ${index + 1}`;
  assert.ok(parts.every(part => part && part === part.trim()), `Empty or untrimmed field at ${location}`);

  if (line.startsWith('@')) {
    assert.equal(parts.length, 4, `Invalid round at ${location}`);
    const [phase, kind, ar, en] = parts;
    rounds.push({ phase: Number(phase.slice(1)), kind, title: { ar, en }, topics: [] });
    continue;
  }

  assert.ok(rounds.length, `Card before first round at ${location}`);
  assert.equal(parts.length, 9, `Expected an age, two titles and three bilingual prompts at ${location}`);
  const [age, ar, en, ar1, en1, ar2, en2, ar3, en3] = parts;
  assert.match(age, /^[0-5]$/, `Invalid relationship age at ${location}`);
  rounds.at(-1).topics.push({
    age: Number(age),
    title: { ar, en },
    prompts: [{ ar: ar1, en: en1 }, { ar: ar2, en: en2 }, { ar: ar3, en: en3 }],
  });
}

assert.equal(rounds.length, 12);
const deck = rounds.map(({ phase, kind, title, topics }, round) => {
  assert.equal(phase, Math.floor(round / 4) + 1);
  assert.ok(['question', 'action', 'surprise'].includes(kind));
  assert.equal(topics.length, 14, `Round ${round + 1} needs fourteen topics`);
  for (let age = 0; age <= 5; age++) {
    assert.equal(topics.filter(topic => topic.age === age).length, age === 0 ? 4 : 2);
  }
  return {
    phase, kind, title,
    cards: topics.flatMap(({ age, title: topic, prompts }, topicIndex) =>
      prompts.map((instruction, variant) => ({
        id: `r${round + 1}-t${topicIndex + 1}-v${variant + 1}`,
        age,
        topicId: `r${round + 1}-t${topicIndex + 1}`,
        topic,
        instruction,
      }))
    ),
  };
});

const cards = deck.flatMap(round => round.cards);
assert.equal(cards.length, 504);
for (const language of ['ar', 'en']) {
  const prompts = cards.map(card => card.instruction[language]);
  assert.equal(new Set(prompts).size, 504, `Repeated ${language} prompt`);
  assert.ok(prompts.every(prompt => !/[{}|]/.test(prompt)), `Unresolved ${language} template`);
}
const output = JSON.stringify(deck) + '\n';
const destination = new URL('cards.json', root);
if (process.argv.includes('--check')) assert.equal(await readFile(destination, 'utf8'), output);
else await writeFile(destination, output);
console.log(`${cards.length} independently authored bilingual cards · ${deck.length} rounds`);
