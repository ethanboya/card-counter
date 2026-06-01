import { useState } from 'react';
import Card from '../components/Card';
import { hiLo, createShoe } from '../engine';

const HILO_GROUPS = [
  { label: '+1', cards: ['2','3','4','5','6'], color: 'text-green-400', bg: 'bg-green-900/30 border-green-700' },
  { label: '0',  cards: ['7','8','9'],         color: 'text-gray-400',  bg: 'bg-gray-800/30 border-gray-600' },
  { label: '−1', cards: ['10','J','Q','K','A'],color: 'text-red-400',   bg: 'bg-red-900/30 border-red-700' },
];

export default function Learn({ onBack }) {
  const [shoe] = useState(() => createShoe(1));
  const [index, setIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [count, setCount] = useState(0);

  const currentCard = shoe[index];
  const value = currentCard ? hiLo(currentCard.value) : null;

  function dealCard() {
    if (index >= shoe.length) return;
    const card = shoe[index];
    const v = hiLo(card.value);
    setHistory(h => [...h.slice(-6), { card, v }]);
    setCount(c => c + v);
    setIndex(i => i + 1);
  }

  function reset() {
    setIndex(0);
    setHistory([]);
    setCount(0);
  }

  const countColor = count > 0 ? 'text-green-400' : count < 0 ? 'text-red-400' : 'text-white';

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-6">← Back</button>
      <h2 className="text-2xl font-bold mb-2">Learn Hi-Lo</h2>
      <p className="text-gray-400 text-sm mb-6">Deal cards one at a time and watch the count update.</p>

      {/* Reference */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {HILO_GROUPS.map(g => (
          <div key={g.label} className={`border rounded-xl p-3 ${g.bg}`}>
            <div className={`text-xl font-bold mb-1 ${g.color}`}>{g.label}</div>
            <div className="text-xs text-gray-400">{g.cards.join(' ')}</div>
          </div>
        ))}
      </div>

      {/* Felt */}
      <div className="bg-green-900 rounded-2xl p-5 mb-4">
        <div className="text-xs text-green-300/60 mb-3 uppercase tracking-wider">Card dealt</div>
        <div className="flex gap-4 min-h-24 items-center mb-4">
          {history.length > 0 ? (
            <>
              <Card card={history[history.length - 1].card} />
              <div className={`text-4xl font-bold ${history[history.length-1].v > 0 ? 'text-green-400' : history[history.length-1].v < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                {history[history.length-1].v > 0 ? '+1' : history[history.length-1].v === 0 ? '0' : '−1'}
              </div>
            </>
          ) : (
            <div className="text-green-300/40 text-sm">Hit "Deal card" to start</div>
          )}
        </div>
        <div className="border-t border-green-700/50 pt-4">
          <div className="text-xs text-green-300/60 uppercase tracking-wider mb-1">Running count</div>
          <div className={`text-4xl font-bold ${countColor}`}>{count > 0 ? '+' : ''}{count}</div>
          <div className="text-xs text-green-300/50 mt-1">{history.length} card{history.length !== 1 ? 's' : ''} seen</div>
        </div>
      </div>

      {/* History */}
      <div className="text-xs text-gray-500 mb-4 min-h-4 flex flex-wrap gap-1">
        {history.map((h, i) => (
          <span key={i} className={h.v > 0 ? 'text-green-500' : h.v < 0 ? 'text-red-500' : 'text-gray-500'}>
            {h.card.value}{h.card.suit}({h.v > 0 ? '+1' : h.v === 0 ? '0' : '−1'})
          </span>
        ))}
      </div>

      <div className="flex gap-3">
        <button onClick={dealCard} disabled={index >= shoe.length}
          className="flex-1 bg-green-800 hover:bg-green-700 disabled:opacity-40 font-semibold py-3 rounded-xl transition">
          Deal card
        </button>
        <button onClick={reset}
          className="px-5 bg-gray-800 hover:bg-gray-700 font-semibold py-3 rounded-xl transition">
          Reset
        </button>
      </div>
    </div>
  );
}
