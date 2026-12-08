import { readFile, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const text = await readFile(new URL('cards.txt', root), 'utf8');
const rounds = [];
for (const line of text.split(/\r?\n/).filter(line => line && !line.startsWith('#'))) {
  const parts = line.replace(/^@/, '').split('|');
  if (line.startsWith('@')) {
    const [phase, kind, ar, en] = parts;
    rounds.push({ phase: +phase, kind, title: { ar, en }, instructions: [], topics: [] });
  } else if (parts.length === 2) {
    const [ar, en] = parts;
    rounds.at(-1).instructions.push({ ar, en });
  } else {
    const [age, ar, en] = parts;
    rounds.at(-1).topics.push({ age: +age, ar, en });
  }
}
assert.equal(rounds.length, 12);
const deck = rounds.map(({ phase, kind, title, topics, instructions }, round) => {
  assert.equal(phase, Math.floor(round / 4) + 1);
  assert.ok(['question', 'action', 'surprise'].includes(kind));
  assert.equal(instructions.length, 3);
  assert.equal(topics.length, 14);
  for (let age = 0; age <= 5; age++) {
    assert.equal(topics.filter(topic => topic.age === age).length, age === 0 ? 4 : 2);
  }
  return {
    phase, kind, title,
    cards: topics.flatMap(({ age, ar, en }, topic) =>
      instructions.map((instruction, variant) => ({
        id: `r${round + 1}-t${topic + 1}-v${variant + 1}`, age,
        topicId: `r${round + 1}-t${topic + 1}`,
        topic: { ar, en },
        instruction: {
          ar: instruction.ar.replaceAll('{topic}', ar),
          en: instruction.en.replaceAll('{topic}', en),
        },
      }))
    ),
  };
});
const cards = deck.flatMap(round => round.cards);
for (const language of ['ar', 'en']) {
  const prompts = cards.map(({ topic, instruction }) => {
    assert.ok(topic[language] && instruction[language]);
    return topic[language] + '\n' + instruction[language];
  });
  assert.equal(new Set(prompts).size, 504);
}
const output = JSON.stringify(deck) + '\n';
const path = new URL('cards.json', root);
if (process.argv.includes('--check')) assert.equal(await readFile(path, 'utf8'), output);
else await writeFile(path, output);
console.log(`${cards.length} bilingual cards · ${deck.length} rounds`);
