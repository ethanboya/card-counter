import { useState } from 'react';
import Card from '../components/Card';
import { hiLo, getRunningCount } from '../engine';

const SUITS = ['♠', '♣', '♥', '♦'];
const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

function buildShoe() {
  const s = [];
  for (let d = 0; d < 6; d++)
    for (const suit of SUITS)
      for (const value of VALUES)
        s.push({ suit, value });
  return s.sort(() => Math.random() - 0.5);
}

function handValue(cards) {
  let total = 0, aces = 0;
  for (const c of cards) {
    if (c.value === 'A') { aces++; total += 11; }
    else if (['J', 'Q', 'K', '10'].includes(c.value)) total += 10;
    else total += parseInt(c.value);
  }
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return total;
}

function isBust(cards) { return handValue(cards) > 21; }

function resolveHand(playerCards, dealerCards) {
  const pv = handValue(playerCards);
  const dv = handValue(dealerCards);
  if (isBust(playerCards)) return 'bust';
  if (isBust(dealerCards)) return 'dealer_bust';
  if (pv > dv) return 'win';
  if (pv === dv) return 'push';
  return 'lose';
}

const RESULT_LABEL = {
  bust: '💥 Bust',
  dealer_bust: '🎉 Dealer busts — you win!',
  win: '✅ You win!',
  push: "🤝 Push",
  lose: '❌ Dealer wins',
};

const RESULT_COLOR = {
  bust: 'text-red-400',
  dealer_bust: 'text-green-400',
  win: 'text-green-400',
  push: 'text-yellow-400',
  lose: 'text-red-400',
};

export default function Live({ onBack }) {
  const [shoe, setShoe] = useState(buildShoe);
  const [bankroll, setBankroll] = useState(1000);
  const [bet, setBet] = useState(25);
  const [phase, setPhase] = useState('bet'); // bet | player | split-player | dealer | result
  const [playerHands, setPlayerHands] = useState([[]]); // array of hands for split
  const [activeHand, setActiveHand] = useState(0);
  const [dealerCards, setDealerCards] = useState([]);
  const [results, setResults] = useState([]);
  const [bets, setBets] = useState([]);
  const [seenCards, setSeenCards] = useState([]);
  const [showCount, setShowCount] = useState(false);

  const runningCount = getRunningCount(seenCards);

  function popCard(s) {
    const remaining = [...s];
    const card = remaining.pop();
    return { card, remaining };
  }

  function deal() {
    let s = [...shoe];
    const { card: p1, remaining: s1 } = popCard(s); s = s1;
    const { card: d1, remaining: s2 } = popCard(s); s = s2;
    const { card: p2, remaining: s3 } = popCard(s); s = s3;
    const { card: d2, remaining: s4 } = popCard(s); s = s4;

    setShoe(s);
    setPlayerHands([[p1, p2]]);
    setDealerCards([d1, d2]);
    setActiveHand(0);
    setBets([bet]);
    setResults([]);
    setSeenCards(sc => [...sc, p1, p2, d1]); // dealer hole card hidden until reveal
    setPhase('player');
  }

  function hit() {
    let s = [...shoe];
    const { card, remaining } = popCard(s);
    const hands = playerHands.map((h, i) => i === activeHand ? [...h, card] : h);
    setShoe(remaining);
    setPlayerHands(hands);
    setSeenCards(sc => [...sc, card]);
    if (isBust(hands[activeHand])) {
      advanceHand(hands, remaining);
    }
  }

  function stand() {
    advanceHand(playerHands, shoe);
  }

  function doubleDown() {
    let s = [...shoe];
    const { card, remaining } = popCard(s);
    const hands = playerHands.map((h, i) => i === activeHand ? [...h, card] : h);
    const newBets = bets.map((b, i) => i === activeHand ? b * 2 : b);
    setShoe(remaining);
    setPlayerHands(hands);
    setBets(newBets);
    setSeenCards(sc => [...sc, card]);
    advanceHand(hands, remaining, newBets);
  }

  function split() {
    const hand = playerHands[activeHand];
    if (hand.length !== 2 || hand[0].value !== hand[1].value) return;
    let s = [...shoe];
    const { card: c1, remaining: s1 } = popCard(s); s = s1;
    const { card: c2, remaining: s2 } = popCard(s); s = s2;
    const hand1 = [hand[0], c1];
    const hand2 = [hand[1], c2];
    const newHands = [
      ...playerHands.slice(0, activeHand),
      hand1,
      hand2,
      ...playerHands.slice(activeHand + 1),
    ];
    const newBets = [
      ...bets.slice(0, activeHand),
      bets[activeHand],
      bets[activeHand],
      ...bets.slice(activeHand + 1),
    ];
    setShoe(s);
    setPlayerHands(newHands);
    setBets(newBets);
    setSeenCards(sc => [...sc, c1, c2]);
  }

  function advanceHand(hands, s, newBets) {
    const resolvedBets = newBets || bets;
    const next = activeHand + 1;
    if (next < hands.length) {
      setActiveHand(next);
    } else {
      runDealer(hands, s, resolvedBets);
    }
  }

  function runDealer(hands, s, resolvedBets) {
    let dCards = [...dealerCards];
    let remaining = [...s];
    setSeenCards(sc => [...sc, dealerCards[1]]); // reveal hole card
    while (handValue(dCards) < 17) {
      const { card, remaining: r } = popCard(remaining);
      dCards.push(card);
      remaining = r;
      setSeenCards(sc => [...sc, card]);
    }
    setDealerCards(dCards);
    setShoe(remaining);

    const res = hands.map(h => resolveHand(h, dCards));
    setResults(res);

    let delta = 0;
    res.forEach((r, i) => {
      if (r === 'win' || r === 'dealer_bust') delta += resolvedBets[i];
      else if (r === 'bust' || r === 'lose') delta -= resolvedBets[i];
    });
    setBankroll(b => b + delta);
    setPhase('result');
  }

  function reset() {
    setPhase('bet');
    setPlayerHands([[]]);
    setDealerCards([]);
    setResults([]);
    setActiveHand(0);
  }

  const canSplit = phase === 'player' &&
    playerHands[activeHand]?.length === 2 &&
    playerHands[activeHand][0].value === playerHands[activeHand][1].value &&
    playerHands.length < 4;

  const canDouble = phase === 'player' && playerHands[activeHand]?.length === 2;
  const playerVal = phase !== 'bet' ? handValue(playerHands[activeHand] || []) : 0;
  const dealerVal = dealerCards.length ? handValue(dealerCards) : 0;
  const showDealerHole = phase === 'result';

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="text-gray-500 hover:text-white text-sm">← Back</button>
        <div className="text-lg font-bold text-yellow-400">${bankroll.toLocaleString()}</div>
        <button
          onClick={() => setShowCount(s => !s)}
          className={`text-sm px-3 py-1 rounded-lg border transition ${showCount ? 'border-green-500 text-green-400' : 'border-gray-700 text-gray-500'}`}
        >
          {showCount ? `Count: ${runningCount > 0 ? '+' : ''}${runningCount}` : 'Show count'}
        </button>
      </div>

      {/* Dealer area */}
      <div className="bg-green-900 rounded-2xl p-5 mb-4">
        {phase === 'bet' ? (
          <div className="flex items-center justify-center py-12 text-green-300/40 text-sm">
            Place your bet to deal
          </div>
        ) : (
          <>
            <div className="mb-5">
              <div className="flex justify-between items-center mb-3">
                <div className="text-xs text-green-300/60 uppercase tracking-wider">Dealer</div>
                <div className="text-xs text-green-300/60">
                  {showDealerHole
                    ? `${dealerVal}${dealerVal > 21 ? ' — BUST' : ''}`
                    : `${handValue([dealerCards[0]])} + ?`}
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                {dealerCards.map((c, i) =>
                  i === 1 && !showDealerHole
                    ? <Card key={i} faceDown />
                    : <Card key={i} card={c} />
                )}
              </div>
            </div>

            <div className="border-t border-green-700/50 pt-4 space-y-4">
              {playerHands.map((hand, hi) => {
                const val = handValue(hand);
                const isActive = hi === activeHand && phase === 'player';
                const res = results[hi];
                return (
                  <div key={hi} className={`${isActive ? 'ring-2 ring-green-400 rounded-xl p-2 -mx-2' : ''}`}>
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-xs text-green-300/60 uppercase tracking-wider">
                        {playerHands.length > 1 ? `Hand ${hi + 1}` : 'You'}
                        {isActive && <span className="ml-2 text-green-400">▶</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        {res && <span className={`text-xs font-semibold ${RESULT_COLOR[res]}`}>{RESULT_LABEL[res]}</span>}
                        <div className={`text-xs font-semibold ${val > 21 ? 'text-red-400' : val === 21 ? 'text-yellow-400' : 'text-green-300/60'}`}>
                          {val}{val > 21 ? ' BUST' : val === 21 ? ' ★' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 flex-wrap">
                      {hand.map((c, ci) => <Card key={ci} card={c} />)}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Bet: ${bets[hi] || bet}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Bet controls */}
      {phase === 'bet' && (
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-3">Set your bet</div>
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => setBet(b => Math.max(25, b - 25))}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition"
            >−</button>
            <div className="text-3xl font-bold text-yellow-400 min-w-20 text-center">${bet}</div>
            <button
              onClick={() => setBet(b => Math.min(bankroll, b + 25))}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition"
            >+</button>
            <button
              onClick={deal}
              disabled={bet > bankroll}
              className="flex-1 bg-green-800 hover:bg-green-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition"
            >
              Deal →
            </button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      {phase === 'player' && (
        <div className="flex gap-2 mb-4">
          <button
            onClick={hit}
            disabled={playerVal >= 21}
            className="flex-1 bg-green-800 hover:bg-green-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition"
          >
            Hit
          </button>
          <button
            onClick={stand}
            className="flex-1 bg-gray-700 hover:bg-gray-600 font-semibold py-3 rounded-xl transition"
          >
            Stand
          </button>
          {canDouble && (
            <button
              onClick={doubleDown}
              disabled={playerVal >= 21 || bets[activeHand] * 2 > bankroll}
              className="flex-1 bg-yellow-700 hover:bg-yellow-600 disabled:opacity-40 font-semibold py-3 rounded-xl transition text-sm"
            >
              Double
            </button>
          )}
          {canSplit && (
            <button
              onClick={split}
              disabled={playerVal >= 21 || bets[activeHand] * 2 > bankroll}
              className="flex-1 bg-blue-800 hover:bg-blue-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition text-sm"
            >
              Split
            </button>
          )}
        </div>
      )}

      {/* Result summary */}
      {phase === 'result' && results.length > 0 && (
        <div className="mb-4 space-y-2">
          {results.map((r, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl text-sm font-semibold ${
                r === 'win' || r === 'dealer_bust' ? 'bg-green-800/60 text-green-300' :
                r === 'push' ? 'bg-yellow-900/60 text-yellow-300' :
                'bg-red-900/60 text-red-300'
              }`}
            >
              {playerHands.length > 1 ? `Hand ${i + 1}: ` : ''}{RESULT_LABEL[r]}
              {r === 'win' || r === 'dealer_bust' ? ` +$${bets[i]}` : r === 'bust' || r === 'lose' ? ` −$${bets[i]}` : ''}
            </div>
          ))}
        </div>
      )}

      {/* Next hand */}
      {phase === 'result' && (
        <button
          onClick={reset}
          className="w-full bg-gray-800 hover:bg-gray-700 font-semibold py-3 rounded-xl transition"
        >
          Next hand →
        </button>
      )}
    </div>
  );
}
