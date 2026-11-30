// Pure game state machine: every function takes a state and returns a new one.
// phase: ready -> playing <-> verify -> extra -> result -> ready, or over.
const other = (i) => 1 - i;
const clone = (s) => structuredClone(s);

export function newGame(config) {
  return {
    config, scores: [0, 0], holder: 0, phase: "ready", word: null,
    nextWord: null, guessedWord: null, startedAt: 0, deadline: 0,
    rounds: [], winner: null, prev: null,
  };
}

export function startRound(s, word, now, rand = Math.random) {
  const { min, max } = s.config;
  const ms = (min + rand() * (max - min)) * 1000;
  return { ...clone(s), phase: "playing", word, startedAt: now, deadline: now + ms, prev: null };
}

// The bomb moves with the tap: the receiver holds it from here on.
export function guessed(s, nextWord) {
  return { ...clone(s), phase: "verify", guessedWord: s.word, nextWord, holder: other(s.holder) };
}

export function confirm(s) {
  return { ...clone(s), phase: "playing", word: s.nextWord, nextWord: null, guessedWord: null };
}

export function dispute(s) {
  return { ...clone(s), phase: "playing", nextWord: null, guessedWord: null, holder: other(s.holder) };
}

export function timeout(s) {
  const n = clone(s);
  const scorer = other(s.holder);
  if (s.phase === "verify") n.word = s.nextWord;
  n.scores[scorer]++;
  n.rounds.push({ loser: s.holder, word: n.word, extra: null });
  n.nextWord = n.guessedWord = null;
  if (n.scores[scorer] >= n.config.target) return { ...n, phase: "over", winner: scorer, prev: null };
  n.phase = "extra";
  n.prev = clone({ ...n, prev: null });
  return n;
}

export function extraPoint(s, ok) {
  const n = clone(s);
  const scorer = other(s.holder);
  n.rounds[n.rounds.length - 1].extra = ok;
  if (ok) n.scores[scorer]++;
  if (n.scores[scorer] >= n.config.target) return { ...n, phase: "over", winner: scorer };
  return { ...n, phase: "result" };
}

export const undo = (s) => (s.prev ? clone(s.prev) : s);

export function nextRound(s) {
  return { ...clone(s), phase: "ready", holder: other(s.holder), word: null, prev: null };
}

// Returns the chosen word and the updated used list (reset once exhausted).
export function pickWord(words, used, rand = Math.random) {
  let pool = words.filter((w) => !used.includes(w));
  if (!pool.length) { pool = words; used = []; }
  const word = pool[Math.floor(rand() * pool.length)];
  return { word, used: [...used, word] };
}
