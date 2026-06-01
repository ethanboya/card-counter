import { useState } from 'react';
import Card from '../components/Card';
import { createShoe, hiLo, getRunningCount, scoreAnswer } from '../engine';
import LevelComplete from '../components/LevelComplete';
import { calcStars, saveStarRating } from '../utils/levelStars';

const SESSION_ROUNDS = 5;

function dealCard(shoe) {
  const remaining = [...shoe];
  const card = remaining.pop();
  return { card, remaining };
}

function handValue(cards) {
  let total = 0;
  let aces = 0;
  for (const c of cards) {
    if (c.value === 'A') { aces++; total += 11; }
    else if (['J','Q','K','10'].includes(c.value)) total += 10;
    else total += parseInt(c.value);
  }
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return total;
}

function isBust(cards) { return handValue(cards) > 21; }
function isBlackjack(cards) { return cards.length === 2 && handValue(cards) === 21; }

export default function Round({ onBack, levelNum }) {
  const [shoe, setShoe] = useState(() => {
    const s = [];
    const SUITS = ['♠','♣','♥','♦'];
    const VALUES = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
    for (let d = 0; d < 6; d++)
      for (const suit of SUITS)
        for (const value of VALUES)
          s.push({ suit, value });
    return s.sort(() => Math.random() - 0.5);
  });

  const [phase, setPhase] = useState('idle'); // idle | player | dealer | result
  const [playerCards, setPlayerCards] = useState([]);
  const [dealerCards, setDealerCards] = useState([]);
  const [currentShoe, setCurrentShoe] = useState(null);
  const [countInput, setCountInput] = useState(0);
  const [countSubmitted, setCountSubmitted] = useState(false);
  const [countFeedback, setCountFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [roundNum, setRoundNum] = useState(1);
  const [startTime, setStartTime] = useState(null);
  const [result, setResult] = useState(null);
  const [sessionResult, setSessionResult] = useState(null);
  const [showComplete, setShowComplete] = useState(false);

  function newRound() {
    let s = [...shoe];
    const d1 = s.pop(), p1 = s.pop(), d2 = s.pop(), p2 = s.pop();
    setDealerCards([d1, d2]);
    setPlayerCards([p1, p2]);
    setCurrentShoe(s);
    setShoe(s);
    setPhase('player');
    setCountInput(0);
    setCountSubmitted(false);
    setCountFeedback(null);
    setResult(null);
    setStartTime(Date.now());
  }

  function hit() {
    if (phase !== 'player') return;
    let s = [...currentShoe];
    const card = s.pop();
    const newPlayer = [...playerCards, card];
    setPlayerCards(newPlayer);
    setCurrentShoe(s);
    setShoe(s);
    if (isBust(newPlayer)) {
      setResult('bust');
      setPhase('result');
    }
  }

  function stand() {
    if (phase !== 'player') return;
    setPhase('dealer');
    revealDealer([...dealerCards], [...currentShoe]);
  }

  function revealDealer(dCards, s) {
    let current = [...dCards];
    let shoe = [...s];
    while (handValue(current) < 17) {
      current.push(shoe.pop());
    }
    setDealerCards(current);
    setCurrentShoe(shoe);
    setShoe(shoe);
    const pv = handValue(playerCards);
    const dv = handValue(current);
    let r;
    if (isBust(current)) r = 'dealer_bust';
    else if (pv > dv) r = 'win';
    else if (pv === dv) r = 'push';
    else r = 'lose';
    setResult(r);
    setPhase('result');
  }

  function submitCount() {
    if (countSubmitted) return;
    const allVisibleCards = [...dealerCards, ...playerCards];
    const correctCount = getRunningCount(allVisibleCards);
    const elapsed = Date.now() - startTime;
    const res = scoreAnswer(countInput, correctCount, Infinity);
    const newCorrect = res.result === 'correct' ? correct + 1 : correct;
    const roundsPlayed = roundNum;
    setCountSubmitted(true);
    setCountFeedback({ ...res, correctCount });
    if (res.result === 'correct') setCorrect(newCorrect);
    setScore(s => s + res.points);
    setRoundNum(r => r + 1);

    if (levelNum && roundsPlayed >= SESSION_ROUNDS && !sessionResult) {
      const accuracy = newCorrect / roundsPlayed;
      const stars = calcStars(accuracy);
      saveStarRating(levelNum, stars);
      setSessionResult({ stars, accuracy });
    }
  }

  function handleNext() {
    if (sessionResult) { setShowComplete(true); return; }
    newRound();
  }

  if (showComplete && sessionResult) {
    return <LevelComplete levelNum={levelNum} stars={sessionResult.stars} accuracy={sessionResult.accuracy} onBack={onBack} />;
  }

  const playerVal = handValue(playerCards);
  const dealerVal = handValue(dealerCards);
  const showDealerHole = phase === 'result';

  const resultText = {
    bust: '💥 Bust — you went over 21',
    dealer_bust: '🎉 Dealer busts — you win!',
    win: '✅ You win!',
    push: '🤝 Push — it\'s a tie',
    lose: '❌ Dealer wins',
  };

  const resultColor = {
    bust: 'bg-red-900/60 text-red-300',
    dealer_bust: 'bg-green-800/60 text-green-300',
    win: 'bg-green-800/60 text-green-300',
    push: 'bg-yellow-900/60 text-yellow-300',
    lose: 'bg-red-900/60 text-red-300',
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <h2 className="text-2xl font-bold mb-2">Play a Round</h2>
      <p className="text-gray-400 text-sm mb-6">Play blackjack and count the visible cards as you go.</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-yellow-400">{score}</div>
          <div className="text-xs text-gray-500 mt-1">Score</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-green-400">{correct}</div>
          <div className="text-xs text-gray-500 mt-1">Correct counts</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold">{roundNum}</div>
          <div className="text-xs text-gray-500 mt-1">Round</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-green-900 rounded-2xl p-5 mb-4">
        {phase === 'idle' ? (
          <div className="flex items-center justify-center py-10 text-green-300/40">
            Hit "Deal" to start
          </div>
        ) : (
          <>
            {/* Dealer */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-3">
                <div className="text-xs text-green-300/60 uppercase tracking-wider">Dealer</div>
                <div className="text-xs text-green-300/60">
                  {showDealerHole ? `${dealerVal}${dealerVal > 21 ? ' — BUST' : ''}` : `${handValue([dealerCards[0]])} + ?`}
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                {dealerCards.map((c, i) =>
                  i === 1 && !showDealerHole
                    ? <Card key={i} faceDown={true} />
                    : <Card key={i} card={c} />
                )}
              </div>
            </div>

            <div className="border-t border-green-700/50 pt-4">
              {/* Player */}
              <div className="flex justify-between items-center mb-3">
                <div className="text-xs text-green-300/60 uppercase tracking-wider">You</div>
                <div className={`text-xs font-semibold ${playerVal > 21 ? 'text-red-400' : playerVal === 21 ? 'text-yellow-400' : 'text-green-300/60'}`}>
                  {playerVal}{playerVal > 21 ? ' — BUST' : playerVal === 21 ? ' — Blackjack!' : ''}
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                {playerCards.map((c, i) => <Card key={i} card={c} />)}
              </div>
            </div>

            {/* Hole card reveal — hide count until after submission in level mode */}
            {showDealerHole && (!levelNum || countSubmitted) && (
              <div className="mt-4 bg-black/20 rounded-xl p-3 text-sm text-green-300/70">
                Hole card: {dealerCards[1].value}{dealerCards[1].suit} ({hiLo(dealerCards[1].value) > 0 ? '+1' : hiLo(dealerCards[1].value) === 0 ? '0' : '−1'}) → full count: <span className="text-white font-bold">{(() => { const fc = getRunningCount([...dealerCards, ...playerCards]); return (fc > 0 ? '+' : '') + fc; })()}</span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Game result */}
      {result && (
        <div className={`mb-4 p-4 rounded-xl font-semibold ${resultColor[result]}`}>
          {resultText[result]}
        </div>
      )}

      {/* Hit / Stand buttons */}
      {phase === 'player' && (
        <div className="flex gap-3 mb-4">
          <button onClick={hit} disabled={playerVal === 21}
            className="flex-1 bg-green-800 hover:bg-green-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition">
            Hit
          </button>
          <button onClick={stand}
            className="flex-1 bg-gray-700 hover:bg-gray-600 font-semibold py-3 rounded-xl transition">
            Stand
          </button>
        </div>
      )}

      {/* Count input — shown after standing or busting */}
      {phase === 'result' && !countSubmitted && (
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-3">
            What's the running count of all cards now that the hole card is revealed?
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setCountInput(i => i - 1)}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition">−</button>
            <div className={`text-4xl font-bold min-w-16 text-center ${countInput > 0 ? 'text-green-400' : countInput < 0 ? 'text-red-400' : 'text-white'}`}>
              {countInput > 0 ? '+' : ''}{countInput}
            </div>
            <button onClick={() => setCountInput(i => i + 1)}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition">+</button>
            <button onClick={submitCount}
              className="flex-1 bg-green-800 hover:bg-green-700 font-semibold py-3 rounded-xl transition">
              Submit
            </button>
          </div>
        </div>
      )}

      {/* Count feedback */}
      {countFeedback && (
        <div className={`mb-4 p-4 rounded-xl text-sm font-medium ${countFeedback.result === 'correct' ? 'bg-green-800/60 text-green-300' : countFeedback.result === 'close' ? 'bg-yellow-900/60 text-yellow-300' : 'bg-red-900/60 text-red-300'}`}>
          {countFeedback.result === 'correct' && `Correct count! +${countFeedback.points} points`}
          {countFeedback.result === 'close' && `Close! Correct was ${countFeedback.correctCount > 0 ? '+' : ''}${countFeedback.correctCount}. +${countFeedback.points} points`}
          {countFeedback.result === 'wrong' && `Wrong. Correct was ${countFeedback.correctCount > 0 ? '+' : ''}${countFeedback.correctCount}.`}
        </div>
      )}

      {/* Deal / Next */}
      {(phase === 'idle' || (phase === 'result' && countSubmitted)) && (
        <button onClick={phase === 'idle' ? newRound : handleNext}
          className="w-full bg-gray-800 hover:bg-gray-700 font-semibold py-3 rounded-xl transition">
          {phase === 'idle' ? 'Deal →' : sessionResult ? 'See Results →' : 'Next round →'}
        </button>
      )}
    </div>
  );
}
