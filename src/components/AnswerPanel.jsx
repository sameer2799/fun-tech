import { useState } from 'react';
import { evaluate } from '../lib/evaluate';
import { pickMessage } from '../data/messages';
import Feedback from './Feedback';

export default function AnswerPanel({ question, profile, solved, onSubmit, onNext, hasNext }) {
  const [input, setInput] = useState('');
  const [hintsShown, setHintsShown] = useState(0);
  const [fails, setFails] = useState(0);
  const [out, setOut] = useState(null); // { result, message, gained, newBadges }
  const isMcq = question.type === 'mcq';

  const check = () => {
    const result = evaluate(question, input);
    const { gained, newBadges } = onSubmit(question, result.correct, hintsShown);
    if (!result.correct) setFails((n) => n + 1);
    setOut({ result, gained, newBadges, message: pickMessage(profile, result.correct ? 'win' : 'retry') });
  };
  const done = out?.result.correct;

  return (
    <section className="panel answer">
      <div className="answer-heading">
        <h3>{isMcq ? 'Choose your answer' : 'Write your query'}</h3>
        <p>{isMcq ? 'Select the best option, then check your answer.' : 'Use the sample table and write a SQL query.'}</p>
      </div>
      {isMcq ? (
        <div className="options" role="radiogroup" aria-label="Options">
          {question.options.map((o) => (
            <button key={o.id} role="radio" aria-checked={input === o.id} className={`option ${input === o.id ? 'on' : ''}`} disabled={done} onClick={() => setInput(o.id)}>
              <b>{o.id.toUpperCase()}</b> {o.text}
            </button>
          ))}
        </div>
      ) : (
        <textarea className="editor" spellCheck="false" value={input} disabled={done} onChange={(e) => setInput(e.target.value)} placeholder="-- write your SQL here" aria-label="SQL answer" />
      )}
      <div className="row">
        <button className="btn primary" disabled={!input || done} onClick={check}>Check answer</button>
        <button className="btn" disabled={done || hintsShown >= question.hints.length} onClick={() => setHintsShown((n) => n + 1)}>
          Hint ({hintsShown}/{question.hints.length})
        </button>
        {solved && !out && <span className="solved">Already solved</span>}
      </div>
      {hintsShown > 0 && (
        <ul className="hints">{question.hints.slice(0, hintsShown).map((h) => <li key={h}>{h}</li>)}</ul>
      )}
      <Feedback {...out} question={question} showSolution={fails >= 2} onNext={onNext} hasNext={hasNext} />
    </section>
  );
}
