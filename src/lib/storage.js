// Single persistence boundary. Replace with Supabase calls when login arrives.
const KEY = 'techlearn:v1';
export const initialState = {
  profile: null, // { name, interests: [], favourite }
  theme: 'light',
  progress: {},  // { [questionId]: { solved, attempts, hintsUsed, points } }
  stats: { points: 0, streak: 0, best: 0 },
};
export function loadState() {
  try {
    const { badges: _badges, ...savedState } = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { ...initialState, ...savedState };
  }
  catch { return initialState; }
}
export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full/blocked */ }
}
export function clearState() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
