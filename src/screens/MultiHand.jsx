import { useState } from 'react';
import Card from '../components/Card';
import { createShoe, getRunningCount, scoreAnswer } from '../engine';
import LevelComplete from '../components/LevelComplete';
import { calcStars, saveStarRating } from '../utils/levelStars';

const NUM_HANDS = 3;
const SESSION_ROUNDS = 5;

export default function MultiHand({ onBack, levelNum }) {
  const [shoe, setShoe] = useState(() => createShoe(6));
  const [hands, setHands] = useState([]);
  const [dealerUp, setDealerUp] = useState(null);
  const [input, setInput] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [round, setRound] = useState(1);
  const [phase, setPhase] = useState('idle');
  const [startTime, setStartTime] = useState(null);
  const [sessionResult, setSessionResult] = useState(null);
  const [showComplete, setShowComplete] = useState(false);

  function deal() {
    let s = [...shoe];
    if (s.length < 20) s = createShoe(6);
    const newHands = [];
    for (let i = 0; i < NUM_HANDS; i++) {
      newHands.push([s.pop(), s.pop()]);
    }
    const du = s.pop();
    s.pop(); // burn hole card
    setShoe(s);
    setHands(newHands);
    setDealerUp(du);
    setInput(0);
    setFeedback(null);
    setPhase('guess');
    setStartTime(Date.now());
  }

  function submit() {
    const allVisible = [dealerUp, ...hands.flat()];
    const correctCount = getRunningCount(allVisible);
    const elapsed = Date.now() - startTime;
    const res = scoreAnswer(input, correctCount, Infinity);
    const newCorrect = res.result === 'correct' ? correct + 1 : correct;
    const roundsPlayed = round;
    setFeedback({ ...res, correctCount });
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
    deal();
  }

  if (showComplete && sessionResult) {
    return <LevelComplete levelNum={levelNum} stars={sessionResult.stars} accuracy={sessionResult.accuracy} onBack={onBack} />;
  }

  const countColor = input > 0 ? 'text-green-400' : input < 0 ? 'text-red-400' : 'text-white';
  const visibleCount = NUM_HANDS * 2 + 1;

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold">Multi-Hand</h2>
        <div className="text-sm text-gray-500">Round {round}</div>
      </div>
      <p className="text-gray-400 text-sm mb-6">{NUM_HANDS} hands dealt at once — count all {visibleCount} visible cards.</p>

      <div className="grid grid-cols-2 gap-2 mb-6">
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-yellow-400">{score}</div>
          <div className="text-xs text-gray-500 mt-1">Score</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-green-400">{correct}</div>
          <div className="text-xs text-gray-500 mt-1">Correct</div>
        </div>
      </div>

      <div className="bg-green-900 rounded-2xl p-5 mb-4">
        {phase === 'idle' ? (
          <div className="flex items-center justify-center py-10 text-green-300/40 text-sm">Hit "Deal" to start</div>
        ) : (
          <>
            <div className="mb-4">
              <div className="text-xs text-green-300/60 uppercase tracking-wider mb-2">Dealer</div>
              <div className="flex gap-2">
                {dealerUp && <Card card={dealerUp} />}
                <div className="w-16 h-24 bg-blue-800 rounded-lg border border-blue-600 flex items-center justify-center text-blue-400 text-2xl font-bold">?</div>
              </div>
            </div>
            <div className="border-t border-green-700/50 pt-4 space-y-4">
              {hands.map((hand, i) => (
                <div key={i}>
                  <div className="text-xs text-green-300/60 uppercase tracking-wider mb-2">Hand {i + 1}</div>
                  <div className="flex gap-2">
                    {hand.map((c, ci) => <Card key={ci} card={c} />)}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {phase === 'guess' && !feedback && (
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-3">Running count of all {visibleCount} visible cards?</div>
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
        </div>
      )}

      {feedback && (
        <div className={`mb-4 p-4 rounded-xl text-sm font-medium ${feedback.result === 'correct' ? 'bg-green-800/60 text-green-300' : feedback.result === 'close' ? 'bg-yellow-900/60 text-yellow-300' : 'bg-red-900/60 text-red-300'}`}>
          {feedback.result === 'correct' && `Correct! +${feedback.points} points`}
          {feedback.result === 'close' && `Close! Correct was ${feedback.correctCount > 0 ? '+' : ''}${feedback.correctCount}. +${feedback.points} points`}
          {feedback.result === 'wrong' && `Wrong. Correct was ${feedback.correctCount > 0 ? '+' : ''}${feedback.correctCount}.`}
        </div>
      )}

      {(phase === 'idle' || feedback) && (
        <button onClick={phase === 'idle' ? deal : handleNext} className="w-full bg-gray-800 hover:bg-gray-700 font-semibold py-3 rounded-xl transition">
          {phase === 'idle' ? 'Deal →' : sessionResult ? 'See Results →' : 'Next round →'}
        </button>
      )}
    </div>
  );
}
