const RED_SUITS = new Set(['♥', '♦']);

export default function Card({ card, faceDown = false }) {
  if (faceDown) {
    return (
      <div className="w-16 h-24 bg-blue-800 rounded-lg border border-blue-600 relative flex-shrink-0">
        <div className="absolute inset-1 rounded border border-blue-500/30" />
      </div>
    );
  }

  const isRed = RED_SUITS.has(card.suit);

  return (
    <div className={`w-16 h-24 bg-white rounded-lg border border-gray-200 p-1.5 flex flex-col justify-between flex-shrink-0 shadow-sm ${isRed ? 'text-red-600' : 'text-gray-900'}`}>
      <div className="text-sm font-semibold leading-none">
        {card.value}<br />{card.suit}
      </div>
      <div className="text-2xl text-center leading-none">{card.suit}</div>
      <div className="text-sm font-semibold leading-none self-end rotate-180">
        {card.value}<br />{card.suit}
      </div>
    </div>
  );
}
