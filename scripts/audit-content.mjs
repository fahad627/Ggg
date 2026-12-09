import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const GAME_IDS = ['story', 'mind', 'lines', 'moments', 'unspoken', 'sync', 'timed', 'curtain', 'messages', 'afterhours'];
const KINDS = ['question', 'action', 'choice', 'prompt', 'memory', 'message'];
const ROLES = ['either', 'husband', 'wife', 'together'];
const TAGS = ['preferences', 'play', 'memories', 'appreciation', 'support', 'romance', 'closeness', 'plans', 'expression', 'leisure', 'food', 'home', 'care', 'adventure', 'conversation', 'time-together', 'travel', 'dreams'];
const STOP_WORDS = new Set(('وش شي اذا إذا في من على عن فيه فيها لي لك لنا هو هي أو او ما كل واحد بعض الثاني هذا هذي the a an to of in on for with you your me my us our we and or is are it each other partner would what how which when if that this something one').split(/\s+/));

export function normalizeText(text) {
  return String(text).normalize('NFKC').toLowerCase()
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ').trim();
}

function informativeTokens(text) {
  return new Set(normalizeText(text).split(' ').filter(token => token.length > 1 && !STOP_WORDS.has(token)));
}

function jaccard(left, right) {
  let common = 0;
  for (const token of left) if (right.has(token)) common++;
  const union = left.size + right.size - common;
  return union ? common / union : 0;
}

export function auditLibrary(library) {
  const errors = [];
  const similarityCandidates = [];
  const counts = Object.fromEntries(GAME_IDS.map(game => [game, 0]));
  const ids = new Set();
  const texts = { ar: new Map(), en: new Map() };
  const prepared = [];

  if (!Array.isArray(library)) return { errors: ['Library must be an array'], similarityCandidates, counts, total: 0 };
  for (const card of library) {
    const id = card?.id ?? '(missing ID)';
    const fail = message => errors.push(id + ': ' + message);
    if (!card || typeof card !== 'object') { fail('Invalid entry'); continue; }
    if (typeof card.id !== 'string' || !/^[a-z][a-z0-9-]+$/.test(card.id)) fail('Invalid ID');
    if (ids.has(card.id)) fail('Duplicate ID');
    ids.add(card.id);
    if (!GAME_IDS.includes(card.game)) fail('Unknown game');
    else counts[card.game]++;
    if (!Number.isInteger(card.stage) || card.stage < 1 || card.stage > 5) fail('Invalid stage');
    if (!Number.isInteger(card.age) || card.age < 0 || card.age > 5) fail('Invalid relationship age');
    if (!KINDS.includes(card.kind)) fail('Unknown kind');
    if (!ROLES.includes(card.role)) fail('Invalid role');
    if (typeof card.premium !== 'boolean') fail('Missing access policy');
    if (!Array.isArray(card.tags) || !card.tags.length || card.tags.some(tag => !TAGS.includes(tag))) fail('Invalid tags');
    if (card.duration !== undefined && (!Number.isInteger(card.duration) || card.duration < 10 || card.duration > 300)) fail('Invalid duration');

    for (const lang of ['ar', 'en']) {
      for (const field of ['title', 'text']) {
        const value = card[field]?.[lang];
        if (typeof value !== 'string' || value.trim() !== value || value.length < 2) fail('Missing or malformed ' + field + '.' + lang);
        else {
          if (/[{}|]/.test(value)) fail('Unresolved template in ' + field + '.' + lang);
          if (lang === 'ar' && !/\p{Script=Arabic}/u.test(value)) fail('Arabic script missing from ' + field);
          if (lang === 'en' && (!/[A-Za-z]/.test(value) || /\p{Script=Arabic}/u.test(value))) fail('English text invalid in ' + field);
        }
      }
      if (typeof card.text?.[lang] === 'string') {
        const normalized = normalizeText(card.text[lang]);
        const duplicate = texts[lang].get(normalized);
        if (duplicate) fail('Normalized duplicate ' + lang + ' of ' + duplicate);
        else texts[lang].set(normalized, card.id);
      }
    }
    if (card.game === 'mind' || card.game === 'sync' || card.kind === 'choice') {
      if (card.kind !== 'choice') fail('Choice game needs choice kind');
      if (!Array.isArray(card.options) || card.options.length < 3 || card.options.length > 5) fail('Choice game needs 3–5 options');
      else {
        if (new Set(card.options.map(option => option?.id)).size !== card.options.length) fail('Duplicate option ID');
        for (const option of card.options) for (const lang of ['ar', 'en']) {
          if (typeof option?.label?.[lang] !== 'string' || !option.label[lang].trim()) fail('Missing option translation');
        }
        for (const lang of ['ar', 'en']) {
          if (new Set(card.options.map(option => normalizeText(option?.label?.[lang]))).size !== card.options.length) fail('Duplicate option label');
        }
      }
    } else if (card.options !== undefined) fail('Unexpected choice options');
    if (card.game === 'lines' && card.kind !== 'prompt') fail('Lines needs prompt kind');
    if (card.game === 'messages' && card.kind !== 'message') fail('Messages needs message kind');
    if (card.game === 'moments' && card.kind !== 'memory') fail('Moments needs memory kind');
    if (['timed', 'unspoken'].includes(card.game) && (card.kind !== 'action' || !card.duration)) fail('Timed action needs duration');
    if (card.game === 'afterhours' && card.stage < 3) fail('Romantic finale placed before emotional stages');
    if (card.game === 'unspoken' && card.stage !== 1) fail('Mime game must remain a light stage');
    const shouldBeFree = card.game === 'mind' || card.game === 'unspoken' || (card.game === 'story' && card.stage === 1);
    if (card.premium === shouldBeFree) fail('Incorrect access policy');
    prepared.push({ id: card.id, game: card.game, ar: informativeTokens(card.text?.ar), en: informativeTokens(card.text?.en) });
  }

  for (const game of GAME_IDS) if (!counts[game]) errors.push('Missing game ' + game);
  const stages = new Set(library.filter(card => card?.game === 'story').map(card => card.stage));
  for (let stage = 1; stage <= 5; stage++) if (!stages.has(stage)) errors.push('Missing story stage ' + stage);
  for (const game of GAME_IDS) for (let age = 1; age <= 5; age++) {
    if (!library.some(card => card?.game === game && (card.age === 0 || card.age === age))) errors.push('No playable ' + game + ' content for relationship age ' + age);
  }

  for (let left = 0; left < prepared.length; left++) {
    for (let right = left + 1; right < prepared.length; right++) {
      const a = prepared[left], b = prepared[right];
      const ar = Math.min(a.ar.size, b.ar.size) >= 5 ? jaccard(a.ar, b.ar) : 0;
      const en = Math.min(a.en.size, b.en.size) >= 5 ? jaccard(a.en, b.en) : 0;
      const similarity = Math.max(ar, en);
      if (similarity >= 0.65) similarityCandidates.push({ ids: [a.id, b.id], score: Number(similarity.toFixed(3)), language: ar >= en ? 'ar' : 'en' });
    }
  }

  return {
    total: library.length,
    counts,
    errors,
    similarityCandidates,
    similarityMethod: 'Informative-token Jaccard >=0.65 in either language, minimum five informative tokens. Candidates require editorial review. This heuristic cannot establish semantic uniqueness.',
  };
}

const invokedDirectly = process.argv[1] && fileURLToPath(import.meta.url) === fileURLToPath(new URL('file://' + process.argv[1]));
if (invokedDirectly) {
  const library = JSON.parse(await readFile(new URL('../content/library.json', import.meta.url), 'utf8'));
  const result = auditLibrary(library);
  await writeFile(new URL('../content/audit-report.json', import.meta.url), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify({ total: result.total, byGame: result.counts, errors: result.errors, candidates: result.similarityCandidates.length }));
  if (result.errors.length) process.exitCode = 1;
}
