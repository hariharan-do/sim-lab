const BEST_PREFIX = 'simlab_best_';
const SOUND_KEY = 'simlab_sound_enabled';

export function getBestScore(gameId) {
  try {
    const raw = localStorage.getItem(`${BEST_PREFIX}${gameId}`);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(gameId, score) {
  try {
    const current = getBestScore(gameId);
    if (score > current) {
      localStorage.setItem(`${BEST_PREFIX}${gameId}`, String(score));
      return { bestScore: score, isNewBest: true };
    }
    return { bestScore: current, isNewBest: false };
  } catch {
    return { bestScore: score, isNewBest: false };
  }
}

export function getSoundPref() {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundPref(enabled) {
  try {
    localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}
