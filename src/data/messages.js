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
    win: [
      'Purr-fect query, {name}! Your cat, pup and hamster are doing a victory dance! 🐱🐶🐹',
      'You nailed it, {name}! Cue the zoomies and tiny hamster twirls! 🌸',
      'SQL superstar! The tiny pet dance party is just for you, {name}! 🐾',
    ],
    retry: [
      'Your tiny cheer squad believes in you, {name}. Let’s sniff out that SQL clue together! 🐱🐶🐹',
      'The hamster is doing an encouraging little wiggle, {name}. One more try! 🐹',
      'No worries, {name} — even the puppy needs a second sniff. Check the clues and try again! 🐶',
    ],
  },
  kpop: {
    win: ['That was a perfect comeback stage, {name}. Even the cat is doing the choreography! 🎤🐱', 'Main-vocalist energy, {name}. Your puppy backup dancers are flawless! 🎤🐶'],
    retry: ['Every idol rehearses, {name}. Your hamster dance crew is ready for one more take! 🐹', 'Practice-room moment, {name}. Fix one line and let the tiny dancers try again! 🎤'],
  },
  dance: {
    win: ['Every step landed, {name}. The cat, dog and hamster are perfectly in sync! 💃🐱🐶🐹', 'Synced and sharp, {name}. The tiny dance crew approves! 💃'],
    retry: ['A missed step is part of learning, {name}. Your puppy dance partner says try again! 🐶', 'Slow it down count by count, {name}. The hamster will keep the beat! 🐹'],
  },
  kannada: {
    win: ['Chennagide, {name}! The little pet dance crew is celebrating! 🎶🐱🐶🐹', 'Bhesh, {name}! Superb — even the hamster is twirling! 🎶🐹'],
    retry: ['Parvagilla, {name}. Matte prayatna madi, you will get it — your puppy cheerleader believes in you! 🎶🐶'],
  },
  tamil: {
    win: ['Semma, {name}! The tiny pet dance crew is celebrating! 🎵🐱🐶🐹', 'Mass-u, {name}! Super — hamster-sized celebration time! 🎵🐹'],
    retry: ['Paravailla, {name}. Oru thadavai innum try pannunga — your puppy cheerleader is rooting for you! 🎵🐶'],
  },
  food: {
    win: ['That query is as satisfying as hot filter coffee and a crisp dosa, {name}. The pets want a bite! 🍛🐱🐶', 'Perfectly seasoned, {name}. Even the hamster is cheering! 🍛🐹'],
    retry: ['Even the best biryani needs a little more dum, {name}. Your puppy sous-chef says try again! 🍛🐶', 'Taste and adjust, {name}. The hamster is ready to help find the missing ingredient! 🐹'],
  },
  flowers: {
    win: ['Blooming beautifully, {name}! The petal shower has the whole dance crew twirling! 🌸🐱🐶🐹', 'Fresh jasmine-level perfect, {name}. Tiny paws are dancing in the flowers! 🌼'],
    retry: ['Every garden needs a little pruning, {name}. Your tiny garden helpers say tweak and bloom again! 🌷🐹'],
  },
};

export function pickMessage(profile, kind) {
  const keys = ['general', ...(profile?.interests || [])];
  const pool = keys.flatMap((k) => POOL[k]?.[kind] || []);
  const line = pool[Math.floor(Math.random() * pool.length)] || '';
  return line.replace('{name}', profile?.name || 'friend');
}
