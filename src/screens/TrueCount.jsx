import { useState } from 'react';
import Card from '../components/Card';
import { createShoe, hiLo, getRunningCount, getTrueCount } from '../engine';
import LevelComplete from '../components/LevelComplete';
import { calcStars, saveStarRating } from '../utils/levelStars';

const BURST_SIZE = 10;
const SESSION_ROUNDS = 5;

function scoreTrueCount(userInput, correct, elapsed) {
  const diff = Math.abs(userInput - correct);
  const timeBonus = Math.max(0, Math.floor((15000 - elapsed) / 100));
  if (diff === 0) return { result: 'correct', points: 100 + timeBonus };
  if (diff <= 1) return { result: 'close', points: 40 };
  return { result: 'wrong', points: 0 };
}

export default function TrueCount({ onBack, levelNum }) {
  const [shoe, setShoe] = useState(() => createShoe(6));
  const [burst, setBurst] = useState([]);
  const [decksRemaining, setDecksRemaining] = useState(6);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [input, setInput] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [round, setRound] = useState(1);
  const [sessionResult, setSessionResult] = useState(null);
  const [showComplete, setShowComplete] = useState(false);
  const [startTime, setStartTime] = useState(null);

  function startRound() {
    let s = [...shoe];
    if (s.length < BURST_SIZE + 10) s = createShoe(6);
    const cards = [];
    for (let i = 0; i < BURST_SIZE; i++) cards.push(s.pop());
    const dr = Math.max(1, Math.round(s.length / 52));
    setShoe(s);
    setBurst(cards);
    setDecksRemaining(dr);
    setIndex(0);
    setPhase('dealing');
    setInput(0);
    setFeedback(null);
    setStartTime(null);
  }

  function next() {
    if (!startTime) setStartTime(Date.now());
    if (index < BURST_SIZE - 1) {
      setIndex(i => i + 1);
    } else {
      setPhase('guess');
      setStartTime(Date.now());
    }
  }

  function submit() {
    const rc = getRunningCount(burst);
    const tc = Math.round(getTrueCount(rc, decksRemaining));
    const elapsed = Date.now() - (startTime || Date.now());
    const res = scoreTrueCount(input, tc, Infinity);
    const newCorrect = res.result === 'correct' ? correct + 1 : correct;
    const roundsPlayed = round;
    setFeedback({ ...res, trueCount: tc, runningCount: rc });
    if (res.result === 'correct') setCorrect(newCorrect);
    setScore(s => s + res.points);
    setRound(r => r + 1);

    if (levelNum && roundsPlayed >= SESSION_ROUNDS && !sessionResult) {
      const accuracy = newCorrect / roundsPlayed;
      const stars = calcStars(accuracy);
      saveStarRating(levelNum, stars);
      setSessionResult({ stars, accuracy });
    }
  }

  function handleNext() {
    if (sessionResult) { setShowComplete(true); return; }
    startRound();
  }

  if (showComplete && sessionResult) {
    return <LevelComplete levelNum={levelNum} stars={sessionResult.stars} accuracy={sessionResult.accuracy} onBack={onBack} />;
  }

  const currentCard = burst[index];
  const countColor = input > 0 ? 'text-green-400' : input < 0 ? 'text-red-400' : 'text-white';

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold">True Count</h2>
        <div className="text-sm text-gray-500">Round {round}</div>
      </div>
      <p className="text-gray-400 text-sm mb-6">Count the cards, then convert to true count (running ÷ decks left).</p>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-yellow-400">{score}</div>
          <div className="text-xs text-gray-500 mt-1">Score</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-green-400">{correct}</div>
          <div className="text-xs text-gray-500 mt-1">Correct</div>
        </div>
      </div>

      {phase !== 'idle' && (
        <div className="bg-gray-900 rounded-xl p-3 mb-4 flex items-center justify-between">
          <span className="text-gray-400 text-sm">Decks remaining in shoe</span>
          <span className="text-white font-bold text-xl">{decksRemaining}</span>
        </div>
      )}

      {phase === 'idle' && (
        <div className="bg-green-900 rounded-2xl p-10 mb-4 flex items-center justify-center text-green-300/40">
          Hit "Start" to deal
        </div>
      )}

      {phase === 'dealing' && currentCard && (
        <div className="bg-green-900 rounded-2xl p-5 mb-4">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xs text-green-300/60 uppercase tracking-wider">Card {index + 1} of {BURST_SIZE}</div>
            <div className="flex gap-1">
              {Array.from({ length: BURST_SIZE }).map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full ${i <= index ? 'bg-green-400' : 'bg-green-900 border border-green-700'}`} />
              ))}
            </div>
          </div>
          <div className="flex gap-4 items-center mb-5">
            <Card card={currentCard} />
            <div className={`text-5xl font-bold ${hiLo(currentCard.value) > 0 ? 'text-green-400' : hiLo(currentCard.value) < 0 ? 'text-red-400' : 'text-gray-400'}`}>
              {hiLo(currentCard.value) > 0 ? '+1' : hiLo(currentCard.value) === 0 ? '0' : '−1'}
            </div>
          </div>
          <button onClick={next} className="w-full bg-green-800 hover:bg-green-700 font-semibold py-3 rounded-xl transition">
            {index < BURST_SIZE - 1 ? 'Next card →' : 'Enter true count →'}
          </button>
        </div>
      )}

      {phase === 'guess' && (
        <div className="mb-4">
          <div className="bg-green-900 rounded-2xl p-4 mb-4">
            <div className="text-xs text-green-300/60 uppercase tracking-wider mb-3">All {BURST_SIZE} cards</div>
            <div className="flex gap-2 flex-wrap">
              {burst.map((c, i) => <Card key={i} card={c} />)}
            </div>
          </div>
          {!feedback ? (
            <>
              <div className="text-sm text-gray-400 mb-1">What's the true count?</div>
              <div className="text-xs text-gray-600 mb-4">Running count ÷ {decksRemaining} decks. Round to nearest whole number.</div>
              <div className="flex items-center gap-3">
                <button onClick={() => setInput(i => i - 1)}
                  className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition">−</button>
                <div className={`text-4xl font-bold min-w-16 text-center ${countColor}`}>
                  {input > 0 ? '+' : ''}{input}
                </div>
                <button onClick={() => setInput(i => i + 1)}
                  className="w-12 h-12 bg-gray-800 hover:bg-gray-700 rounded-xl text-2xl font-bold transition">+</button>
                <button onClick={submit}
                  className="flex-1 bg-green-800 hover:bg-green-700 font-semibold py-3 rounded-xl transition">Submit</button>
              </div>
            </>
          ) : (
            <>
              <div className={`p-4 rounded-xl text-sm font-medium mb-3 ${feedback.result === 'correct' ? 'bg-green-800/60 text-green-300' : feedback.result === 'close' ? 'bg-yellow-900/60 text-yellow-300' : 'bg-red-900/60 text-red-300'}`}>
                {feedback.result === 'correct' && `Correct! +${feedback.points} points`}
                {feedback.result === 'close' && `Close! True count was ${feedback.trueCount > 0 ? '+' : ''}${feedback.trueCount}. +${feedback.points} pts`}
                {feedback.result === 'wrong' && `Wrong. True count was ${feedback.trueCount > 0 ? '+' : ''}${feedback.trueCount}.`}
              </div>
              <div className="bg-gray-900 rounded-xl p-3 text-xs text-gray-500 space-y-1">
                <div>Running count: <span className="text-white font-semibold">{feedback.runningCount > 0 ? '+' : ''}{feedback.runningCount}</span></div>
                <div>Decks remaining: <span className="text-white font-semibold">{decksRemaining}</span></div>
                <div>True count: <span className="text-green-400 font-semibold">{feedback.trueCount > 0 ? '+' : ''}{feedback.trueCount}</span></div>
              </div>
            </>
          )}
        </div>
      )}

      {(phase === 'idle' || feedback) && (
        <button onClick={phase === 'idle' ? startRound : handleNext} className="w-full bg-gray-800 hover:bg-gray-700 font-semibold py-3 rounded-xl transition">
          {phase === 'idle' ? 'Start →' : sessionResult ? 'See Results →' : 'Next round →'}
        </button>
      )}
    </div>
  );
}
