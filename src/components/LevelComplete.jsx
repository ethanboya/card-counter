const MESSAGES = {
  3: "Flawless. You've mastered this level.",
  2: "Solid work. Hit 90%+ accuracy for 3 stars.",
  1: "Good start. Hit 60%+ accuracy for 2 stars.",
};

function StarRow({ count }) {
  return (
    <div className="flex justify-center gap-4 my-6">
      {[1, 2, 3].map(i => (
        <svg key={i} className={`w-14 h-14 ${i <= count ? 'text-yellow-400' : 'text-gray-800'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function LevelComplete({ levelNum, stars, accuracy, onBack }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="text-6xl mb-3">🏆</div>
      <h2 className="text-3xl font-bold">Level {levelNum} Complete</h2>
      <StarRow count={stars} />
      <p className="text-gray-300 font-medium mb-2">{MESSAGES[stars]}</p>
      <p className="text-gray-600 text-sm mb-10">{Math.round(accuracy * 100)}% accuracy</p>
      <button
        onClick={onBack}
        className="w-full max-w-sm bg-green-800 hover:bg-green-700 font-semibold py-4 rounded-xl transition"
      >
        ← Back to Levels
      </button>
    </div>
  );
}
