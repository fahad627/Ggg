// This catalog is checked against the exact rendered Swift catalog by native CI.
// Legacy engine identities remain on cards only as mechanics inside Together.
export function localLibrary(cards) {
  return cards.map(original => {
    const {duration, ...card} = original;
    if (card.game === 'mind') return {...card, game:'story', tags:[...card.tags, 'guessing']};
    if (card.game === 'timed') return {...card, game:'story', tags:[...card.tags, 'playful-challenge']};
    return card;
  });
}
