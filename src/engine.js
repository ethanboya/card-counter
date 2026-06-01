// --- Deck & Shoe ---
const SUITS = ['♠', '♣', '♥', '♦'];
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export function createDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({ suit, value });
    }
  }
  return deck;
}

export function shuffle(deck) {
  const d = [...deck];
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}

export function createShoe(numDecks = 6) {
  let shoe = [];
  for (let i = 0; i < numDecks; i++) shoe = shoe.concat(createDeck());
  return shuffle(shoe);
}

// --- Hi-Lo ---
export function hiLo(value) {
  if (['2', '3', '4', '5', '6'].includes(value)) return 1;
  if (['7', '8', '9'].includes(value)) return 0;
  return -1;
}

export function getRunningCount(cards) {
  return cards.reduce((sum, card) => sum + hiLo(card.value), 0);
}

export function getTrueCount(runningCount, decksRemaining) {
  if (decksRemaining <= 0) return runningCount;
  return parseFloat((runningCount / decksRemaining).toFixed(1));
}

// --- Deal ---
export function dealRound(shoe) {
  const remaining = [...shoe];
  const playerCards = [remaining.pop(), remaining.pop()];
  const dealerUp = remaining.pop();
  const dealerHole = remaining.pop();
  return { playerCards, dealerUp, dealerHole, remaining };
}

// --- Scoring ---
export function scoreAnswer(userInput, correctCount, elapsedMs) {
  const diff = Math.abs(userInput - correctCount);
  const timeBonus = Math.max(0, Math.floor((10000 - elapsedMs) / 100));
  if (diff === 0) return { result: 'correct', points: 100 + timeBonus };
  if (diff === 1) return { result: 'close', points: 40 };
  return { result: 'wrong', points: 0 };
}

// --- Bet suggestion ---
export function betSuggestion(trueCount) {
  if (trueCount >= 4) return { label: 'Bet big', color: 'green' };
  if (trueCount >= 2) return { label: 'Raise bet', color: 'yellow' };
  return { label: 'Bet minimum', color: 'gray' };
}
