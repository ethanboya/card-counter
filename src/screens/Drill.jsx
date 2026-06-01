import { useState, useEffect } from 'react';
import Card from '../components/Card';
import { hiLo, createShoe } from '../engine';
import LevelComplete from '../components/LevelComplete';
import { calcStars, saveStarRating } from '../utils/levelStars';

const SESSION_CARDS = 20;

export default function Drill({ onBack, levelNum }) {
  const [shoe, setShoe] = useState(() => createShoe(1));
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [sessionResult, setSessionResult] = useState(null);
  const [showComplete, setShowComplete] = useState(false);

  useEffect(() => {
    setCurrent(shoe[0]);
  }, []);

  function answer(v) {
    if (waiting || !current || showComplete) return;
    const correctVal = hiLo(current.value);
    const isCorrect = v === correctVal;
    const newTotal = total + 1;
    const newCorrect = isCorrect ? correct + 1 : correct;
    setTotal(newTotal);
    if (isCorrect) setCorrect(newCorrect);
    setFeedback({ isCorrect, correctVal });
    setWaiting(true);

    if (levelNum && newTotal >= SESSION_CARDS && !sessionResult) {
      const accuracy = newCorrect / newTotal;
      const stars = calcStars(accuracy);
      saveStarRating(levelNum, stars);
      setSessionResult({ stars, accuracy });
    }
  }

  function handleNext() {
    if (sessionResult) {
      setShowComplete(true);
      return;
    }
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setCurrent(shoe[nextIndex] || null);
    setFeedback(null);
    setWaiting(false);
  }

  const pct = total > 0 ? Math.round((correct / total) * 100) : null;
  const isSessionDone = sessionResult !== null;

  if (showComplete && sessionResult) {
    return <LevelComplete levelNum={levelNum} stars={sessionResult.stars} accuracy={sessionResult.accuracy} onBack={onBack} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold">Card Drill</h2>
        {levelNum && <div className="text-xs text-gray-600">{Math.min(total, SESSION_CARDS)} / {SESSION_CARDS}</div>}
      </div>
      <p className="text-gray-400 text-sm mb-6">What's the Hi-Lo value of each card?</p>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-green-400">{correct}</div>
          <div className="text-xs text-gray-500 mt-1">Correct</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold">{total}</div>
          <div className="text-xs text-gray-500 mt-1">Total</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-yellow-400">{pct !== null ? pct + '%' : '—'}</div>
          <div className="text-xs text-gray-500 mt-1">Accuracy</div>
        </div>
      </div>

      <div className="bg-green-900 rounded-2xl p-6 mb-4">
        <div className="text-xs text-green-300/60 mb-4 uppercase tracking-wider">What's the Hi-Lo value?</div>
        <div className="flex items-center gap-5 mb-6">
          {current && <Card card={current} />}
        </div>
        <div className="flex gap-3">
          {[{ label: '+1', val: 1, color: 'border-green-500 text-green-400 hover:bg-green-900' },
            { label: '0',  val: 0, color: 'border-gray-500 text-gray-300 hover:bg-gray-800' },
            { label: '−1', val: -1, color: 'border-red-500 text-red-400 hover:bg-red-900' }
          ].map(opt => (
            <button
              key={opt.val}
              onClick={() => answer(opt.val)}
              disabled={waiting}
              className={`flex-1 border rounded-xl py-3 text-lg font-bold transition disabled:opacity-40 ${opt.color}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {feedback && (
          <div className={`mt-4 p-3 rounded-xl text-sm font-medium ${feedback.isCorrect ? 'bg-green-800/60 text-green-300' : 'bg-red-900/60 text-red-300'}`}>
            {feedback.isCorrect
              ? `Correct! ${current?.value} is ${feedback.correctVal === 1 ? 'a low card (+1)' : feedback.correctVal === 0 ? 'neutral (0)' : 'a high card (−1)'}.`
              : `Not quite — ${current?.value} is ${feedback.correctVal === 1 ? 'a low card (+1)' : feedback.correctVal === 0 ? 'neutral (0)' : 'a high card (−1)'}.`
            }
          </div>
        )}
      </div>

      <button
        onClick={handleNext}
        disabled={!waiting}
        className="w-full bg-gray-800 hover:bg-gray-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition"
      >
        {isSessionDone ? 'See Results →' : 'Next card →'}
      </button>
    </div>
  );
}
