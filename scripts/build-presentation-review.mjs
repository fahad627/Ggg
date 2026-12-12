import {readFile, writeFile} from 'node:fs/promises';

// Editorial decisions live in JSON so reviewers can compare Arabic and English.
// Keep the native projection generated; the native audit verifies the rendered catalog.
const root = new URL('../', import.meta.url);
const review = JSON.parse(await readFile(new URL('content/presentation-review.json', root), 'utf8'));
const quote = JSON.stringify;
const localized = value => `.init(ar: ${quote(value.ar)}, en: ${quote(value.en)})`;
const lines = [
  '    // BEGIN GENERATED PRESENTATION REVIEW',
  '    private static let retiredEditorialIDs: Set<String> = [',
  ...Object.keys(review.retired).sort().map(id => `        ${quote(id)},`),
  '    ]',
  '    private static let presentationEdits: [String: (title: Localized?, text: Localized, role: String?)] = [',
  ...Object.entries(review.rewrites).sort(([a], [b]) => a.localeCompare(b)).map(([id, edit]) =>
    `        ${quote(id)}: (${edit.title ? localized(edit.title) : 'nil'}, ${localized(edit.text)}, ${edit.role ? quote(edit.role) : 'nil'}),`),
  '    ]',
  '    // END GENERATED PRESENTATION REVIEW',
];
const url = new URL('ios/BetweenUs/Game.swift', root);
const source = await readFile(url, 'utf8');
const marker = /    \/\/ BEGIN GENERATED PRESENTATION REVIEW[\s\S]*?    \/\/ END GENERATED PRESENTATION REVIEW/;
if (!marker.test(source)) throw Error('Missing native editorial generation markers');
const next = source.replace(marker, () => lines.join('\n'));
if (process.argv.includes('--check')) {
  if (next !== source) throw Error('Run node scripts/build-presentation-review.mjs');
} else await writeFile(url, next);
