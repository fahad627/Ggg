import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { auditLibrary, normalizeText } from '../scripts/audit-content.mjs';

const library = JSON.parse(await readFile(new URL('../content/library.json', import.meta.url), 'utf8'));
const gameIds = ['story', 'mind', 'lines', 'moments', 'unspoken', 'sync', 'timed', 'curtain', 'messages', 'afterhours'];

test('the commercial library contains 1008 individually authored bilingual interactions across ten engines', () => {
  assert.equal(library.length, 1008);
  assert.equal(new Set(library.map(card => card.id)).size, 1008);
  for (const game of gameIds) {
    assert.equal(library.filter(card => card.game === game).length, game === 'story' ? 504 : 56);
  }
  for (const language of ['ar', 'en']) {
    assert.equal(new Set(library.map(card => normalizeText(card.text[language]))).size, 1008);
  }
});

test('schema, language, access, roles and stage audit passes with no high lexical-similarity candidates', () => {
  const report = auditLibrary(library);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.similarityCandidates, []);
  assert.match(report.similarityMethod, /cannot establish semantic uniqueness/);
});

test('five story stages have content for every supported relationship length', () => {
  for (let stage = 1; stage <= 5; stage++) {
    for (let age = 1; age <= 5; age++) {
      assert.ok(library.some(card => card.game === 'story' && card.stage === stage && (card.age === 0 || card.age === age)));
    }
  }
  assert.ok(library.filter(card => card.game === 'afterhours').every(card => card.stage >= 3));
});

test('the two free engines and first story island work without premium content', () => {
  const free = library.filter(card => !card.premium);
  assert.ok(free.some(card => card.game === 'story' && card.stage === 1));
  assert.equal(free.filter(card => card.game === 'mind').length, 56);
  assert.equal(free.filter(card => card.game === 'unspoken').length, 56);
  assert.ok(free.every(card => ['mind', 'unspoken'].includes(card.game) || (card.game === 'story' && card.stage === 1)));
});

test('secret-choice engines have fully localized distinct options and timed engines have real durations', () => {
  for (const card of library) {
    if (['mind', 'sync'].includes(card.game)) {
      assert.equal(card.kind, 'choice');
      assert.equal(card.options.length, 3);
      assert.equal(new Set(card.options.map(option => option.id)).size, 3);
      for (const language of ['ar', 'en']) {
        assert.equal(new Set(card.options.map(option => option.label[language])).size, 3);
      }
    }
    if (['timed', 'unspoken'].includes(card.game)) assert.ok(card.duration >= 20 && card.duration <= 60);
  }
});

test('normalization catches punctuation, case and Arabic vowel-mark duplicate variants', () => {
  assert.equal(normalizeText('أهْلًا، يا صديقي!'), normalizeText('اهلا يا صديقي'));
  assert.equal(normalizeText('A LOVELY Evening!'), normalizeText('a lovely evening'));
  const changed = structuredClone(library);
  changed[1].text.ar = changed[0].text.ar + '!';
  changed[1].text.en = changed[0].text.en.toUpperCase();
  const report = auditLibrary(changed);
  assert.ok(report.errors.some(error => /Normalized duplicate ar/.test(error)));
  assert.ok(report.errors.some(error => /Normalized duplicate en/.test(error)));
});

test('audit rejects malformed roles, missing English, invalid choices and wrong stage/access metadata', () => {
  const changed = structuredClone(library);
  changed[0].role = 'stranger';
  changed[0].text.en = '';
  changed[0].premium = true;
  const choice = changed.find(card => card.game === 'mind');
  choice.options[1].id = choice.options[0].id;
  choice.options[2].label.en = '';
  changed.find(card => card.game === 'afterhours').stage = 1;
  const report = auditLibrary(changed);
  for (const problem of ['Invalid role', 'text.en', 'access policy', 'Duplicate option ID', 'Missing option translation', 'before emotional stages']) {
    assert.ok(report.errors.some(error => error.includes(problem)), problem);
  }
});

test('similarity audit flags close wording for editorial review without declaring a semantic match', () => {
  const changed = structuredClone(library);
  changed[0].text.en = 'Describe the peaceful garden evening that made our celebration feel wonderful.';
  changed[1].text.en = 'Describe the peaceful garden evening that made our celebration feel unforgettable.';
  const report = auditLibrary(changed);
  assert.ok(report.similarityCandidates.some(pair => pair.ids.includes(changed[0].id) && pair.ids.includes(changed[1].id)));
});

test('invalid catalog containers and entries produce diagnostics', () => {
  assert.ok(auditLibrary(null).errors.length);
  const changed = structuredClone(library);
  changed[0] = null;
  assert.ok(auditLibrary(changed).errors.some(error => /Invalid entry/.test(error)));
});

test('choice modes expose recurring informative subtopics for adaptation and optional topic filters', () => {
  for (const game of ['mind', 'sync']) {
    const cards = library.filter(card => card.game === game);
    const groups = new Map();
    for (const card of cards) {
      const informative = card.tags.filter(tag => !['preferences', 'plans'].includes(tag));
      assert.ok(informative.length, card.id);
      for (const tag of informative) groups.set(tag, (groups.get(tag) ?? 0) + 1);
    }
    assert.ok(groups.size >= 6);
    assert.ok([...groups.values()].filter(count => count >= 2).length >= 6);
  }
  for (const tag of ['travel', 'dreams']) {
    assert.ok(library.filter(card => card.tags.includes(tag)).length >= 2);
  }
});

test('the romantic finale includes genuine optional activities alongside questions', () => {
  const cards = library.filter(card => card.game === 'afterhours');
  assert.equal(cards.filter(card => card.kind === 'action').length, 12);
  assert.equal(cards.filter(card => card.kind === 'question').length, 44);
  assert.ok(cards.filter(card => card.kind === 'action').every(card => card.role === 'together' && card.duration === 30));
});
