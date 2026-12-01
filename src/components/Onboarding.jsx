import { useState } from 'react';
import { INTERESTS } from '../data/messages';

export default function Onboarding({ initial, onDone }) {
  const [name, setName] = useState(initial?.name || '');
  const [interests, setInterests] = useState(initial?.interests || []);
  const toggle = (id) => setInterests((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const submit = () => name.trim() && onDone({ name: name.trim(), interests });

  return (
    <main className="welcome">
      <h1>Welcome to Bloom SQL</h1>
      <p>Short SQL puzzles, cheering included. Tell us a little so it feels like yours.</p>
      <label className="field">
        What should we call you?
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={30} />
      </label>
      <fieldset className="field">
        <legend>Pick what you enjoy (any number)</legend>
        <div className="chips">
          {INTERESTS.map((i) => (
            <button key={i.id} type="button" aria-pressed={interests.includes(i.id)} className={`chip ${interests.includes(i.id) ? 'on' : ''}`} onClick={() => toggle(i.id)}>
              {i.emoji} {i.label}
            </button>
          ))}
        </div>
      </fieldset>
      <button className="btn primary" disabled={!name.trim()} onClick={submit}>Start learning</button>
    </main>
  );
}
