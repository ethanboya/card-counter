import { useState } from 'react';

function MiniCard({ value, suit }) {
  const red = suit === '♥' || suit === '♦';
  return (
    <div className={`w-11 h-16 bg-white rounded-lg border border-gray-200 flex flex-col items-center justify-center shadow-sm font-bold flex-shrink-0 ${red ? 'text-red-500' : 'text-gray-900'}`}>
      <div className="text-xs leading-none">{value}</div>
      <div className="text-base leading-none mt-0.5">{suit}</div>
    </div>
  );
}

const SLIDES = [
  {
    title: 'Welcome to Card Counter',
    visual: () => (
      <div className="text-center py-6">
        <div className="text-8xl mb-4">🃏</div>
        <div className="text-gray-400 text-sm">A training app for the Hi-Lo card counting system</div>
      </div>
    ),
    body: "Card counting is a legal, skill-based technique used by professional players to gain an edge at blackjack. This tutorial walks you through everything from scratch.",
  },
  {
    title: 'Blackjack: The Goal',
    visual: () => (
      <div className="bg-green-900 rounded-2xl p-5">
        <div className="text-center mb-4">
          <div className="text-5xl mb-2">🎯</div>
          <div className="text-green-300 font-semibold">Beat the dealer — don't bust</div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="bg-green-800/50 rounded-xl p-3 text-green-300">Get closer to 21 than the dealer</div>
          <div className="bg-red-900/50 rounded-xl p-3 text-red-300">Go over 21 = bust = instant loss</div>
          <div className="bg-gray-800/50 rounded-xl p-3 text-gray-300">Dealer always goes last — that's their edge</div>
        </div>
      </div>
    ),
    body: "You're not competing against other players at the table, only the dealer. Each player's hand is independent.",
  },
  {
    title: 'Card Values in Blackjack',
    visual: () => (
      <div className="space-y-2">
        <div className="bg-gray-800 rounded-xl p-3 flex items-center gap-3">
          <div className="flex gap-1">
            <MiniCard value="2" suit="♠" />
            <MiniCard value="5" suit="♥" />
            <MiniCard value="8" suit="♣" />
            <MiniCard value="9" suit="♦" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">2 through 9</div>
            <div className="text-gray-400 text-xs">Worth their face value</div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-3 flex items-center gap-3">
          <div className="flex gap-1">
            <MiniCard value="10" suit="♠" />
            <MiniCard value="J" suit="♣" />
            <MiniCard value="Q" suit="♥" />
            <MiniCard value="K" suit="♦" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">10, J, Q, K</div>
            <div className="text-gray-400 text-xs">All worth exactly 10</div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-3 flex items-center gap-3">
          <div className="flex gap-1">
            <MiniCard value="A" suit="♥" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Ace</div>
            <div className="text-gray-400 text-xs">Worth 11, drops to 1 if you'd bust</div>
          </div>
        </div>
      </div>
    ),
    body: '',
  },
  {
    title: 'A Typical Hand',
    visual: () => (
      <div className="bg-green-900 rounded-2xl p-4 space-y-4">
        <div>
          <div className="text-xs text-green-300/60 uppercase tracking-wider mb-2">Dealer</div>
          <div className="flex gap-2 items-center">
            <MiniCard value="K" suit="♠" />
            <div className="w-11 h-16 bg-blue-800 rounded-lg border border-blue-600 flex items-center justify-center text-blue-400 text-xl font-bold">?</div>
            <div className="text-green-300/70 text-sm ml-2">One card face up,<br/>one face down</div>
          </div>
        </div>
        <div className="border-t border-green-700/50 pt-3">
          <div className="text-xs text-green-300/60 uppercase tracking-wider mb-2">You</div>
          <div className="flex gap-2 items-center">
            <MiniCard value="7" suit="♥" />
            <MiniCard value="9" suit="♣" />
            <div className="text-green-300 font-bold ml-2 text-lg">= 16</div>
          </div>
          <div className="text-green-300/70 text-sm mt-2">Hit (take a card) or Stand (keep your total)?</div>
        </div>
      </div>
    ),
    body: "You see one dealer card. The hidden card (hole card) is revealed after you finish your hand. Then the dealer plays by fixed rules.",
  },
  {
    title: 'Dealer Rules',
    visual: () => (
      <div className="space-y-2">
        <div className="bg-gray-800 rounded-xl p-4 text-sm">
          <div className="text-white font-semibold mb-3">Dealer always follows these rules:</div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-900/60 rounded-lg flex items-center justify-center text-red-400 font-bold text-xs flex-shrink-0">HIT</div>
              <span className="text-gray-300">Dealer must hit on 16 or below</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-900/60 rounded-lg flex items-center justify-center text-green-400 font-bold text-xs flex-shrink-0">STD</div>
              <span className="text-gray-300">Dealer must stand on 17 or above</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-900/60 rounded-lg flex items-center justify-center text-yellow-400 font-bold text-xs flex-shrink-0">BJ</div>
              <span className="text-gray-300">Blackjack (21 on first 2 cards) pays 3:2</span>
            </div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-xl p-3 text-xs text-gray-500 text-center">
          No judgment, no strategy — the dealer is a robot
        </div>
      </div>
    ),
    body: "Because the dealer has no choices, card counting can predict when the deck favors you or the dealer.",
  },
  {
    title: 'The House Edge',
    visual: () => (
      <div className="text-center space-y-4 py-2">
        <div className="text-6xl">🏦</div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="bg-red-900/40 border border-red-800 rounded-xl p-3">
            <div className="text-red-300 font-bold text-lg">0.5%</div>
            <div className="text-red-300/70 text-xs">Casino edge with<br/>perfect play</div>
          </div>
          <div className="bg-green-900/40 border border-green-800 rounded-xl p-3">
            <div className="text-green-300 font-bold text-lg">+1–2%</div>
            <div className="text-green-300/70 text-xs">Player edge with<br/>card counting</div>
          </div>
        </div>
        <div className="text-gray-400 text-sm">Counting flips a small losing edge into a winning one</div>
      </div>
    ),
    body: "The casino's edge comes from one rule: if both you and the dealer bust, the dealer wins. Counting doesn't eliminate this — it tells you when to bet big and when to sit tight.",
  },
  {
    title: 'What Card Counting Is',
    visual: () => (
      <div className="space-y-2">
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-white font-semibold mb-3 text-sm">You're tracking one simple thing:</div>
          <div className="text-center py-3">
            <div className="text-green-400 font-bold text-lg">Are there more high cards or low cards left?</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="bg-green-900/40 border border-green-700 rounded-xl p-3">
            <div className="text-green-400 font-semibold mb-1">More 10s & Aces</div>
            <div className="text-green-300/70 text-xs">More blackjacks<br/>Dealer busts more<br/>→ Bet big</div>
          </div>
          <div className="bg-red-900/40 border border-red-700 rounded-xl p-3">
            <div className="text-red-400 font-semibold mb-1">More 2s–6s</div>
            <div className="text-red-300/70 text-xs">Dealer hits safely<br/>You bust on doubles<br/>→ Bet minimum</div>
          </div>
        </div>
      </div>
    ),
    body: "You're not memorizing every card — just maintaining a running number that tells you the shoe's composition.",
  },
  {
    title: 'The Hi-Lo System',
    visual: () => (
      <div className="space-y-2">
        <div className="bg-green-900/40 border border-green-700 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-green-400 font-bold text-xl">+1</div>
            <div className="text-green-300/60 text-xs">Low cards — count up</div>
          </div>
          <div className="flex gap-1">
            <MiniCard value="2" suit="♣" />
            <MiniCard value="3" suit="♥" />
            <MiniCard value="4" suit="♠" />
            <MiniCard value="5" suit="♦" />
            <MiniCard value="6" suit="♣" />
          </div>
        </div>
        <div className="bg-gray-800 border border-gray-600 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-gray-400 font-bold text-xl">0</div>
            <div className="text-gray-500 text-xs">Neutral — ignore them</div>
          </div>
          <div className="flex gap-1">
            <MiniCard value="7" suit="♥" />
            <MiniCard value="8" suit="♠" />
            <MiniCard value="9" suit="♦" />
          </div>
        </div>
        <div className="bg-red-900/40 border border-red-700 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-red-400 font-bold text-xl">−1</div>
            <div className="text-red-300/60 text-xs">High cards — count down</div>
          </div>
          <div className="flex gap-1">
            <MiniCard value="10" suit="♣" />
            <MiniCard value="J" suit="♥" />
            <MiniCard value="Q" suit="♠" />
            <MiniCard value="K" suit="♦" />
            <MiniCard value="A" suit="♥" />
          </div>
        </div>
      </div>
    ),
    body: "Every card gets tagged as +1, 0, or −1. You add these up as cards hit the table. That total is your running count.",
  },
  {
    title: 'Running Count in Action',
    visual: () => (
      <div className="space-y-1.5">
        {[
          { v: '5', s: '♠', delta: +1, total: 1 },
          { v: 'K', s: '♥', delta: -1, total: 0 },
          { v: '3', s: '♣', delta: +1, total: 1 },
          { v: 'A', s: '♦', delta: -1, total: 0 },
          { v: '6', s: '♠', delta: +1, total: 1 },
          { v: '8', s: '♥', delta:  0, total: 1 },
          { v: 'J', s: '♣', delta: -1, total: 0 },
        ].map((row, i) => (
          <div key={i} className="flex items-center gap-2 bg-gray-800 rounded-xl p-2">
            <MiniCard value={row.v} suit={row.s} />
            <div className={`w-10 text-center font-bold ${row.delta > 0 ? 'text-green-400' : row.delta < 0 ? 'text-red-400' : 'text-gray-500'}`}>
              {row.delta > 0 ? '+1' : row.delta === 0 ? '0' : '−1'}
            </div>
            <div className="ml-auto text-xs text-gray-500">
              Count: <span className={`font-bold ${row.total > 0 ? 'text-green-400' : row.total < 0 ? 'text-red-400' : 'text-white'}`}>{row.total > 0 ? '+' : ''}{row.total}</span>
            </div>
          </div>
        ))}
      </div>
    ),
    body: "Keep adding. The number in your head is the running count. Practice until it's automatic.",
  },
  {
    title: 'Positive vs Negative Count',
    visual: () => (
      <div className="space-y-3">
        <div className="bg-green-900/40 border border-green-700 rounded-2xl p-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="text-5xl font-bold text-green-400">+6</div>
            <div>
              <div className="text-green-300 font-semibold">Positive count</div>
              <div className="text-green-300/70 text-xs">Lots of high cards still in shoe</div>
            </div>
          </div>
          <div className="text-green-400 font-bold text-sm">→ Increase your bet. You have the edge.</div>
        </div>
        <div className="bg-red-900/40 border border-red-700 rounded-2xl p-4">
          <div className="flex items-center gap-4 mb-2">
            <div className="text-5xl font-bold text-red-400">−4</div>
            <div>
              <div className="text-red-300 font-semibold">Negative count</div>
              <div className="text-red-300/70 text-xs">Lots of low cards still in shoe</div>
            </div>
          </div>
          <div className="text-red-400 font-bold text-sm">→ Bet minimum. The dealer has the edge.</div>
        </div>
      </div>
    ),
    body: '',
  },
  {
    title: 'True Count',
    visual: () => (
      <div className="space-y-3">
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-xs mb-2 uppercase tracking-wider">The problem with running count</div>
          <div className="text-gray-300 text-sm">A running count of +8 means a lot more in a 1-deck game than in a 6-deck shoe.</div>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="text-gray-400 text-xs mb-3 uppercase tracking-wider">True Count Formula</div>
          <div className="text-center text-white text-lg font-bold mb-3">Running Count ÷ Decks Remaining</div>
          <div className="bg-gray-900 rounded-xl p-3 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Running count</span>
              <span className="text-white font-bold">+12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Decks remaining</span>
              <span className="text-white font-bold">4</span>
            </div>
            <div className="border-t border-gray-700 pt-2 flex justify-between">
              <span className="text-gray-400">True count</span>
              <span className="text-green-400 font-bold text-lg">+3</span>
            </div>
          </div>
        </div>
      </div>
    ),
    body: "True count normalizes the running count per deck. It's what you actually use to make betting decisions.",
  },
  {
    title: 'Bet Sizing by True Count',
    visual: () => (
      <div className="space-y-1.5">
        {[
          { count: '≤ 1',  bet: '$25',  label: 'Minimum bet',    color: 'bg-gray-800 text-gray-300', bar: 'w-1/4' },
          { count: '2',    bet: '$50',  label: 'Raise a little',  color: 'bg-yellow-900/40 border border-yellow-800 text-yellow-300', bar: 'w-2/4' },
          { count: '3–4',  bet: '$100', label: 'Bet big',         color: 'bg-green-900/40 border border-green-700 text-green-300', bar: 'w-3/4' },
          { count: '5+',   bet: '$200', label: 'Max bet',         color: 'bg-green-800/60 border border-green-500 text-green-200', bar: 'w-full' },
        ].map(row => (
          <div key={row.count} className={`rounded-xl p-3 flex items-center justify-between ${row.color}`}>
            <div>
              <div className="font-semibold text-sm">True count {row.count}</div>
              <div className="text-xs opacity-60">{row.label}</div>
            </div>
            <div className="text-xl font-bold">{row.bet}</div>
          </div>
        ))}
      </div>
    ),
    body: "Bet small when the count is neutral or negative, bet big when it's strongly positive. This spread is how you profit over time.",
  },
  {
    title: 'How to Practice',
    visual: () => (
      <div className="grid grid-cols-2 gap-2">
        {[
          { emoji: '📖', label: 'Learn Mode',  desc: 'Deal cards, watch count update live', screen: 'Start Learning' },
          { emoji: '⚡', label: 'Card Drill',  desc: 'ID each card value instantly', screen: 'Card Drill' },
          { emoji: '🏆', label: 'Levels',      desc: '6 progressive challenges', screen: 'Levels' },
          { emoji: '🎰', label: 'Live Play',   desc: 'Real blackjack with bankroll', screen: 'Live Play' },
        ].map(item => (
          <div key={item.label} className="bg-gray-800 rounded-xl p-3">
            <div className="text-3xl mb-2">{item.emoji}</div>
            <div className="text-white font-semibold text-sm">{item.label}</div>
            <div className="text-gray-400 text-xs mt-0.5">{item.desc}</div>
          </div>
        ))}
      </div>
    ),
    body: "Start with Learn Mode to see Hi-Lo in action, then move to Card Drill to build speed. The Levels screen has 6 structured challenges. Live Play is the real test.",
  },
];

export default function Tutorial({ onBack }) {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  return (
    <div className="min-h-screen bg-gray-950 text-white px-4 py-6 max-w-lg mx-auto flex flex-col">
      <button onClick={onBack} className="text-gray-500 hover:text-white text-sm mb-4 self-start">← Back</button>

      <div className="flex gap-1 mb-5">
        {SLIDES.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`h-1 flex-1 rounded-full cursor-pointer transition-all ${i <= index ? 'bg-green-500' : 'bg-gray-800'}`}
          />
        ))}
      </div>

      <h2 className="text-xl font-bold mb-4">{slide.title}</h2>

      <div className="mb-4">{slide.visual()}</div>

      {slide.body && (
        <p className="text-gray-400 text-sm leading-relaxed">{slide.body}</p>
      )}

      <div className="mt-auto pt-6 flex items-center justify-between">
        <button
          onClick={() => setIndex(i => Math.max(0, i - 1))}
          disabled={index === 0}
          className="px-5 py-3 bg-gray-800 hover:bg-gray-700 disabled:opacity-30 rounded-xl font-semibold transition text-sm"
        >
          ← Prev
        </button>
        <div className="text-gray-600 text-xs">{index + 1} / {SLIDES.length}</div>
        {isLast ? (
          <button onClick={onBack} className="px-5 py-3 bg-green-800 hover:bg-green-700 rounded-xl font-semibold transition text-sm">
            Start Training →
          </button>
        ) : (
          <button onClick={() => setIndex(i => i + 1)} className="px-5 py-3 bg-green-800 hover:bg-green-700 rounded-xl font-semibold transition text-sm">
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
