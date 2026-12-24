import {readFile, writeFile} from 'node:fs/promises';

// Historical decisions remain intact. The premium pass supersedes individual edits,
// while its immutable 547-card archive explains the baseline for every decision.
const root = new URL('../', import.meta.url);
const read = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const review = await read('content/presentation-review.json');
const premium = await read('content/premium-refinement.json');
const edits = await read('content/premium-edits.json');
const finalEdits = await read('content/final-excellence-edits.json');
const launchEdits = await read('content/launch-review-edits.json');
const before = await read('content/archive/wifee-547-before-premium.json');
const byID = new Map(before.map(c => [c.id, c]));
if (premium.decisions.length !== before.length || new Set(premium.decisions.map(d => d.id)).size !== before.length) throw Error('Every baseline card needs exactly one decision');
const retired = new Set(Object.keys(review.retired));
const rewrites = {...review.rewrites};
for (const d of premium.decisions) {
  if (!byID.has(d.id)) throw Error(`Unknown reviewed card ${d.id}`);
  if (d.action === 'retire') retired.add(d.id);
  else if (d.action === 'rewrite') {
    if (!edits[d.id]) throw Error(`Missing bilingual edit ${d.id}`);
    rewrites[d.id] = {...rewrites[d.id], ...edits[d.id], text: edits[d.id].text ?? byID.get(d.id).text};
  } else if (d.action !== 'keep') throw Error(`Unknown decision ${d.action}`);
}
if (Object.keys(edits).some(id => !premium.decisions.some(d => d.id === id && d.action === 'rewrite'))) throw Error('Unreviewed edit');
// The controlled final pass is a separate overlay; historical decisions remain immutable.
const premiumCatalog = before.filter(c => !retired.has(c.id)).map(c => ({...c, ...edits[c.id]}));
const activeByID = new Map(premiumCatalog.map(c => [c.id,c]));
for (const [id, edit] of Object.entries(finalEdits)) {
  const card = activeByID.get(id);
  if (!card || Object.keys(edit).some(k => !['title','text','options'].includes(k))) throw Error(`Invalid final overlay ${id}`);
  if (edit.options && (card.game !== 'mind' || JSON.stringify(edit.options.map(o=>o.id)) !== JSON.stringify(card.options.map(o=>o.id)))) throw Error(`Choice identity changed ${id}`);
  rewrites[id] = {...rewrites[id], ...edit, text: edit.text ?? card.text};
}
const finalCatalog = premiumCatalog.map(c => ({...c, ...finalEdits[c.id]}));
const finalByID = new Map(finalCatalog.map(c => [c.id, c]));
for (const [id, edit] of Object.entries(launchEdits)) {
  const card = finalByID.get(id);
  if (!card || Object.keys(edit).some(k => !['title', 'text', 'options', 'tags'].includes(k))) throw Error(`Invalid launch overlay ${id}`);
  if (edit.options && (card.game !== 'mind' || JSON.stringify(edit.options.map(o => o.id)) !== JSON.stringify(card.options.map(o => o.id)))) throw Error(`Choice identity changed ${id}`);
  rewrites[id] = {...rewrites[id], ...edit, text: edit.text ?? card.text};
}
const quote = JSON.stringify;
const localized = value => `.init(ar: ${quote(value.ar)}, en: ${quote(value.en)})`;
const lines = [
  '    // BEGIN GENERATED PRESENTATION REVIEW',
  '    private static let retiredEditorialIDs: Set<String> = [',
  ...[...retired].sort().map(id => `        ${quote(id)},`),
  '    ]',
  '    private struct PresentationEdit {',
  '        var title: Localized? = nil',
  '        var text: Localized',
  '        var role: String? = nil',
  '        var stage: Int? = nil',
  '        var age: Int? = nil',
  '        var tags: [String]? = nil',
  '        var options: [LibraryOption]? = nil',
  '    }',
  '    private static let presentationEdits: [String: PresentationEdit] = [',
  ...Object.entries(rewrites).sort(([a], [b]) => a.localeCompare(b)).map(([id, edit]) => {
    const args = [];
    if (edit.title) args.push(`title: ${localized(edit.title)}`);
    args.push(`text: ${localized(edit.text)}`);
    if (edit.role) args.push(`role: ${quote(edit.role)}`);
    for (const key of ['stage', 'age']) if (edit[key] !== undefined) args.push(`${key}: ${edit[key]}`);
    if (edit.tags) args.push(`tags: [${edit.tags.map(quote).join(', ')}]`);
    if (edit.options) args.push(`options: [${edit.options.map(o => `.init(id: ${quote(o.id)}, label: ${localized(o.label)})`).join(', ')}]`);
    return `        ${quote(id)}: .init(${args.join(', ')}),`;
  }),
  '    ]',
  '    // END GENERATED PRESENTATION REVIEW',
];
const url = new URL('ios/BetweenUs/Game.swift', root);
const source = await readFile(url, 'utf8');
const marker = /    \/\/ BEGIN GENERATED PRESENTATION REVIEW[\s\S]*?    \/\/ END GENERATED PRESENTATION REVIEW/;
if (!marker.test(source)) throw Error('Missing native editorial generation markers');
const next = source.replace(marker, () => lines.join('\n'));
const catalog = finalCatalog.map(c => ({...c, ...launchEdits[c.id]}));
// These eleven decisions predate the JSON ledger and must also stay retired on web resume.
const legacyRetired = ['story-r1-t1-v1','story-r1-t1-v3','story-r1-t3-v1','story-r1-t4-v2','story-r3-t1-v2','story-r3-t3-v2','story-r1-t3-v3','mind-extra-003','mind-050','timed-041','afterhours-037'];
const files = [
  [url, next],
  [new URL('content/presentation-library.json', root), JSON.stringify(catalog, null, 2) + '\n'],
  [new URL('web/presentation-retired.mjs', root), '// Generated by scripts/build-presentation-review.mjs; includes historical retirements.\nexport const retiredPresentationIDs = new Set(' + JSON.stringify([...new Set([...retired, ...legacyRetired])].sort(), null, 2) + ');\n'],
];
for (const [path, content] of files) {
  if (process.argv.includes('--check')) {
    if (content !== await readFile(path, 'utf8')) throw Error(`Regenerate ${path.pathname}`);
  } else await writeFile(path, content);
}
