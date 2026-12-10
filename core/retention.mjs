const THEMES = [
  { id: 'laughter', game: 'unspoken', tags: ['play'], title: { ar: 'ليلة الضحك', en: 'A night for laughter' } },
  { id: 'discovery', game: 'mind', tags: ['conversation'], title: { ar: 'تحدّي معرفة الشريك', en: 'How well do you know each other?' } },
  { id: 'memories', game: 'story', tags: ['memories'], title: { ar: 'حكاية من أول وجديد', en: 'A story worth returning to' } },
  { id: 'surprise', game: 'mind', tags: ['adventure'], title: { ar: 'ليلة المفاجآت الصغيرة', en: 'Little surprises tonight' } },
  { id: 'together', game: 'story', tags: ['play'], title: { ar: 'خمس لحظات لنا', en: 'Five moments for us' } },
];
export function weeklyExperience(now = Date.now()) {
  // Riyadh calendar, weeks start Monday. No streaks or penalty for missing a week.
  const week = Math.floor((now + 3 * 3600000 - Date.UTC(1970, 0, 5)) / 604800000);
  return { ...THEMES[((week % THEMES.length) + THEMES.length) % THEMES.length], week };
}
export function unlockedRewards(achievements = []) {
  return { starlight: achievements.includes('different-night'), hiddenPath: achievements.includes('same-wave') };
}
export function recommendGame(summaries = [], accessible = ['story', 'mind', 'unspoken']) {
  const counts = Object.fromEntries(accessible.map(game => [game, 0]));
  for (const item of summaries) if (item.game in counts && item.moments > 0) counts[item.game]++;
  return accessible.toSorted((a, b) => counts[a] - counts[b])[0] ?? 'mind';
}
