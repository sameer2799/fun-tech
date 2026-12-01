export const RANKS = [
  { min: 0, name: 'Seed', emoji: '🌱' },
  { min: 30, name: 'Sprout', emoji: '🌿' },
  { min: 70, name: 'Bud', emoji: '🌷' },
  { min: 120, name: 'Bloom', emoji: '🌸' },
  { min: 180, name: 'Garden', emoji: '💐' },
];
export const rankFor = (points) => [...RANKS].reverse().find((r) => points >= r.min);

const solvedCount = (s) => Object.values(s.progress).filter((p) => p.solved).length;
export const BADGES = [
  { id: 'first', name: 'First Petal', emoji: '🌼', test: (s) => solvedCount(s) >= 1 },
  { id: 'nopeek', name: 'No Peeking', emoji: '🎯', test: (s) => Object.values(s.progress).some((p) => p.solved && p.hintsUsed === 0) },
  { id: 'streak3', name: 'Hat-trick', emoji: '🔥', test: (s) => s.stats.best >= 3 },
  { id: 'half', name: 'Halfway Garden', emoji: '🪴', test: (s, total) => solvedCount(s) >= Math.ceil(total / 2) },
  { id: 'all', name: 'Full Bloom', emoji: '💐', test: (s, total) => solvedCount(s) >= total },
];

export const pointsFor = (hintsUsed, attempts) => Math.max(4, 10 - hintsUsed * 2 - Math.max(0, attempts - 1));

/** Pure: returns next state plus what to celebrate. */
export function applyResult(state, question, correct, hintsUsed, totalQuestions) {
  const prev = state.progress[question.id] || { solved: false, attempts: 0, hintsUsed: 0, points: 0 };
  const attempts = prev.attempts + 1;
  const firstSolve = correct && !prev.solved;
  const gained = firstSolve ? pointsFor(hintsUsed, attempts) : 0;
  const streak = correct ? state.stats.streak + (firstSolve ? 1 : 0) : 0;
  const next = {
    ...state,
    progress: {
      ...state.progress,
      [question.id]: { solved: prev.solved || correct, attempts, hintsUsed: Math.max(prev.hintsUsed, hintsUsed), points: prev.points + gained },
    },
    stats: { points: state.stats.points + gained, streak, best: Math.max(state.stats.best, streak) },
  };
  const earned = BADGES.filter((b) => !state.badges.includes(b.id) && b.test(next, totalQuestions));
  next.badges = [...state.badges, ...earned.map((b) => b.id)];
  return { state: next, gained, newBadges: earned };
}
