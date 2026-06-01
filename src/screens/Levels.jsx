import { useState, useEffect } from 'react';
import { loadStars } from '../utils/levelStars';

const LEVELS = [
  { num: 1, title: 'Single Card Drill', desc: "Identify each card's Hi-Lo value instantly", screen: 'drill',     emoji: '⚡' },
  { num: 2, title: 'Burst Mode',        desc: 'Watch 5 cards, then enter the running count', screen: 'burst',     emoji: '🔢' },
  { num: 3, title: 'Full Round',        desc: 'Play a hand of blackjack and track the count', screen: 'round',     emoji: '🃏' },
  { num: 4, title: 'Multi-Hand',        desc: '3 hands at once — count all visible cards', screen: 'multihand', emoji: '🎴' },
  { num: 5, title: 'Speed Mode',        desc: 'Cards flip automatically — keep up or fall behind', screen: 'speed',     emoji: '⏱️' },
  { num: 6, title: 'True Count',        desc: 'Convert running count to true count', screen: 'truecount', emoji: '📊' },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map(i => (
        <svg key={i} className={`w-4 h-4 ${i <= count ? 'text-yellow-400' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Levels({ onBack, onNavigate }) {
  const [stars, setStars] = useState([0, 0, 0, 0, 0, 0]);
  const [devMode, setDevMode] = useState(false);

  useEffect(() => {
    setStars(loadStars());
  }, []);

  function isUnlocked(i) {
    return devMode || i === 0 || stars[i - 1] >= 1;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold">Levels</h2>
        <button
          onClick={() => setDevMode(d => !d)}
          className={`text-xs px-2 py-1 rounded-lg transition ${devMode ? 'bg-orange-700 text-orange-200' : 'bg-gray-800 text-gray-600 hover:text-gray-400'}`}
        >
          {devMode ? 'DEV ON' : 'DEV'}
        </button>
      </div>
      <p className="text-gray-400 text-sm mb-6">Six progressive challenges — each one harder than the last.</p>

      <div className="grid grid-cols-2 gap-3">
        {LEVELS.map((level, i) => {
          const unlocked = isUnlocked(i);
          return (
            <div
              key={level.num}
              className={`bg-gray-900 rounded-2xl p-4 flex flex-col gap-3 transition ${!unlocked ? 'opacity-50' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div className="text-2xl">{unlocked ? level.emoji : '🔒'}</div>
                <Stars count={stars[i]} />
              </div>
              <div>
                <div className="text-xs text-gray-600 mb-0.5">Level {level.num}</div>
                <div className="font-semibold text-sm leading-tight mb-1">{level.title}</div>
                <div className="text-xs text-gray-500 leading-snug">{level.desc}</div>
              </div>
              <button
                onClick={() => unlocked && onNavigate(level.screen, level.num)}
                disabled={!unlocked}
                className="mt-auto w-full bg-green-800 hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-xl transition"
              >
                {unlocked ? 'Play →' : 'Locked'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
