export const HISTORY_KEY = 'baynana.history.v2';
const HISTORY_LIMIT = 504;

export function readHistory(storage) {
  try {
    const data = JSON.parse(storage.getItem(HISTORY_KEY));
    return Array.isArray(data) ? data.filter(value => typeof value === 'string').slice(-HISTORY_LIMIT) : [];
  } catch {
    return [];
  }
}

export function remember(history, card) {
  return [...history.filter(id => id !== card.id), card.id].slice(-HISTORY_LIMIT);
}

export function selectSession(deck, age, history, random = Math.random) {
  if (!Number.isInteger(age) || age < 1 || age > 5) throw new Error('Invalid relationship length');
  const ordering = new Map(history.map((id, index) => [id, index]));
  return deck.map(round => {
    const eligible = round.cards.filter(card => card.age === 0 || card.age === age);
    const fresh = eligible.filter(card => !ordering.has(card.id));
    const preferred = fresh.filter(card => card.age === age);
    const options = preferred.length ? preferred : fresh;
    if (!options.length) {
      const leastRecent = eligible.reduce((oldest, candidate) =>
        ordering.get(candidate.id) < ordering.get(oldest.id) ? candidate : oldest
      );
      return { ...round, card: leastRecent };
    }
    const topics = new Map();
    for (const card of eligible) {
      const lastSeen = ordering.get(card.id) ?? -1;
      topics.set(card.topicId, Math.max(lastSeen, topics.get(card.topicId) ?? -1));
    }
    const oldest = Math.min(...options.map(card => topics.get(card.topicId)));
    const varied = options.filter(card => topics.get(card.topicId) === oldest);
    return { ...round, card: varied[Math.floor(random() * varied.length)] };
  });
}
