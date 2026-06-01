const KEY = 'level-stars';

export function loadStars() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) && data.length === 6 ? data : [0, 0, 0, 0, 0, 0];
  } catch {
    return [0, 0, 0, 0, 0, 0];
  }
}

export function saveStarRating(levelNum, stars) {
  const arr = loadStars();
  if (stars > arr[levelNum - 1]) {
    arr[levelNum - 1] = stars;
    localStorage.setItem(KEY, JSON.stringify(arr));
  }
}

export function calcStars(accuracy) {
  if (accuracy >= 0.9) return 3;
  if (accuracy >= 0.6) return 2;
  return 1;
}
