export default function Home({ onStart }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6">
      <div className="text-6xl mb-6">🃏</div>
      <h1 className="text-4xl font-bold mb-3 tracking-tight">Card Counter</h1>
      <p className="text-gray-400 text-center mb-10 max-w-sm">
        Learn to count cards using the Hi-Lo system. Work through levels, build speed, and master the count.
      </p>

      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={() => onStart('tutorial')}
          className="w-full bg-blue-900 hover:bg-blue-800 text-white font-semibold py-4 rounded-xl transition"
        >
          How It Works
        </button>
        <button
          onClick={() => onStart('learn')}
          className="w-full bg-green-800 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition"
        >
          Start Learning
        </button>
        <button
          onClick={() => onStart('drill')}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition"
        >
          Card Drill
        </button>
        <button
          onClick={() => onStart('levels')}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition"
        >
          Levels
        </button>
        <button
          onClick={() => onStart('live')}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-4 rounded-xl transition"
        >
          Live Play
        </button>
      </div>

      <div className="mt-12 text-gray-600 text-sm">Hi-Lo system · 6 levels · Master mode</div>
    </div>
  );
}
