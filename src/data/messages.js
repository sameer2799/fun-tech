// Original, lightweight encouragement lines keyed by interest. {name} is filled in.
// Later: merge per-person custom lines (e.g. from Supabase) into the pool.
export const INTERESTS = [
  { id: 'kpop', label: 'K-pop', emoji: '🎤' },
  { id: 'dance', label: 'Dance', emoji: '💃' },
  { id: 'kannada', label: 'Kannada songs', emoji: '🎶' },
  { id: 'tamil', label: 'Tamil songs', emoji: '🎵' },
  { id: 'food', label: 'Food', emoji: '🍛' },
  { id: 'flowers', label: 'Flowers', emoji: '🌸' },
];

const POOL = {
  general: {
    win: ['Nailed it, {name}!', 'Clean query, {name}. Well done.'],
    retry: ['Close, {name}. Check the tips and try again.', 'Not yet, {name}, but you are on the right track.'],
  },
  kpop: {
    win: ['That was a perfect comeback stage, {name}. No retakes needed 🎤', 'Main-vocalist energy, {name}. Flawless 🎤'],
    retry: ['Every idol rehearses a hundred times, {name}. One more take.', 'Practice-room moment. Fix one line and run it again, {name}.'],
  },
  dance: {
    win: ['Every step landed, {name}. Clean choreo 💃', 'Synced and sharp, {name} 💃'],
    retry: ['A missed step is part of learning the routine, {name}. Run it again.', 'Slow it down count by count, {name}.'],
  },
  kannada: {
    win: ['Chennagide, {name}! 🎶', 'Bhesh, {name}! Superb 🎶'],
    retry: ['Parvagilla, {name}. Matte prayatna madi, you will get it 🎶'],
  },
  tamil: {
    win: ['Semma, {name}! 🎵', 'Mass-u, {name}! Super 🎵'],
    retry: ['Paravailla, {name}. Oru thadavai innum try pannunga 🎵'],
  },
  food: {
    win: ['That query is as satisfying as hot filter coffee and a crisp dosa, {name} 🍛', 'Perfectly seasoned, {name} 🍛'],
    retry: ['Even the best biryani needs a little more time on dum, {name}. Try again 🍛', 'Taste and adjust, {name}. One ingredient is off.'],
  },
  flowers: {
    win: ['Blooming beautifully, {name} 🌸', 'Fresh jasmine-level perfect, {name} 🌼'],
    retry: ['Every garden needs a little pruning, {name}. Tweak and bloom again 🌷'],
  },
};

export function pickMessage(profile, kind) {
  const keys = ['general', ...(profile?.interests || [])];
  const pool = keys.flatMap((k) => POOL[k]?.[kind] || []);
  const line = pool[Math.floor(Math.random() * pool.length)] || '';
  return line.replace('{name}', profile?.name || 'friend');
}
