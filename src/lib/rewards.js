export const RANKS = [
  { min: 0, name: 'Seed', emoji: '🌱' },
  { min: 30, name: 'Sprout', emoji: '🌿' },
  { min: 70, name: 'Bud', emoji: '🌷' },
  { min: 120, name: 'Bloom', emoji: '🌸' },
  { min: 180, name: 'Garden', emoji: '💐' },
];
export const rankFor = (points) => [...RANKS].reverse().find((r) => points >= r.min);

export const pointsFor = (hintsUsed, attempts) => Math.max(4, 10 - hintsUsed * 2 - Math.max(0, attempts - 1));

/** Pure: returns the next state and points earned for this answer. */
export function applyResult(state, question, correct, hintsUsed) {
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
  return { state: next, gained };
}
