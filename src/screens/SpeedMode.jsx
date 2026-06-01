import { useState, useEffect, useRef } from 'react';
import Card from '../components/Card';
import { createShoe, hiLo, getRunningCount, scoreAnswer } from '../engine';
import LevelComplete from '../components/LevelComplete';
import { calcStars, saveStarRating } from '../utils/levelStars';

const BURST_SIZE = 10;
const BASE_MS = 1500;
const SESSION_ROUNDS = 5;

export default function SpeedMode({ onBack, levelNum }) {
  const [shoe, setShoe] = useState(() => createShoe(2));
  const [burst, setBurst] = useState([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [input, setInput] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [round, setRound] = useState(1);
  const [sessionResult, setSessionResult] = useState(null);
  const [showComplete, setShowComplete] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const timerRef = useRef(null);

  const intervalMs = Math.max(400, Math.round(BASE_MS / speed));

  function startRound() {
    let s = [...shoe];
    if (s.length < BURST_SIZE + 10) s = createShoe(2);
    const cards = [];
    for (let i = 0; i < BURST_SIZE; i++) cards.push(s.pop());
    setShoe(s);
    setBurst(cards);
    setIndex(0);
    setPhase('running');
    setInput(0);
    setFeedback(null);
  }

  useEffect(() => {
    if (phase !== 'running') {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setIndex(prev => {
        if (prev >= BURST_SIZE - 1) {
          clearInterval(timerRef.current);
          setPhase('guess');
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);
    return () => clearInterval(timerRef.current);
  }, [phase, intervalMs]);

  function submit() {
    const correctCount = getRunningCount(burst);
    const res = scoreAnswer(input, correctCount, 5000);
    const newCorrect = res.result === 'correct' ? correct + 1 : correct;
    const roundsPlayed = round;
    setFeedback({ ...res, correctCount });
    if (res.result === 'correct') {
      setCorrect(newCorrect);
      setSpeed(s => parseFloat(Math.min(4, s + 0.25).toFixed(2)));
    }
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
        <h2 className="text-2xl font-bold">Speed Mode</h2>
        <div className="text-sm text-gray-500">⚡ {speed.toFixed(1)}×</div>
      </div>
      <p className="text-gray-400 text-sm mb-6">Cards flip automatically. Keep the count in your head.</p>

      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-yellow-400">{score}</div>
          <div className="text-xs text-gray-500 mt-1">Score</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold text-green-400">{correct}</div>
          <div className="text-xs text-gray-500 mt-1">Correct</div>
        </div>
        <div className="bg-gray-900 rounded-xl p-3">
          <div className="text-xl font-bold">{(intervalMs / 1000).toFixed(1)}s</div>
          <div className="text-xs text-gray-500 mt-1">Per card</div>
        </div>
      </div>

      <div className="bg-green-900 rounded-2xl p-5 mb-4 min-h-48">
        {phase === 'idle' && (
          <div className="flex items-center justify-center h-36 text-green-300/40 text-sm">Hit "Start" to begin</div>
        )}
        {phase === 'running' && currentCard && (
          <>
            <div className="flex justify-between items-center mb-4">
              <div className="text-xs text-green-300/60 uppercase tracking-wider">Card {index + 1} of {BURST_SIZE}</div>
              <div className="flex gap-1">
                {Array.from({ length: BURST_SIZE }).map((_, i) => (
                  <div key={i} className={`w-2 h-2 rounded-full transition-all ${i < index ? 'bg-green-700' : i === index ? 'bg-green-400' : 'bg-green-900 border border-green-700'}`} />
                ))}
              </div>
            </div>
            <div className="flex gap-5 items-center">
              <Card card={currentCard} />
              <div className={`text-6xl font-bold ${hiLo(currentCard.value) > 0 ? 'text-green-400' : hiLo(currentCard.value) < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                {hiLo(currentCard.value) > 0 ? '+1' : hiLo(currentCard.value) === 0 ? '0' : '−1'}
              </div>
            </div>
          </>
        )}
        {phase === 'guess' && (
          <div className="flex flex-col items-center justify-center h-36 gap-2">
            <div className="text-green-300/60 text-sm">All {BURST_SIZE} cards shown</div>
            <div className="text-green-300 font-semibold text-lg">What's the running count?</div>
          </div>
        )}
      </div>

      {phase === 'guess' && !feedback && (
        <div className="mb-4">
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
          {feedback.result === 'correct' && `Correct! Speed up to ${speed.toFixed(1)}×. +${feedback.points} pts`}
          {feedback.result === 'close' && `Close! Correct was ${feedback.correctCount > 0 ? '+' : ''}${feedback.correctCount}. +${feedback.points} pts`}
          {feedback.result === 'wrong' && `Wrong. Correct was ${feedback.correctCount > 0 ? '+' : ''}${feedback.correctCount}.`}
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
