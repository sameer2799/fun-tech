import { useState } from 'react';

function SolutionSnippet({ solution, index }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');

  const copySolution = async () => {
    setCopyError('');
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      setCopied(false);
      setCopyError('Clipboard access is unavailable. Select the SQL text to copy it manually.');
      return;
    }

    try {
      await navigator.clipboard.writeText(solution);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError('Could not copy the SQL. Check browser clipboard permissions and try again.');
    }
  };

  return (
    <div className="solution-entry">
      <pre><code>{solution}</code></pre>
      <button
        className="copy-btn"
        type="button"
        onClick={copySolution}
        aria-label={`Copy SQL answer ${index + 1} to clipboard`}
      >
        {copied ? 'Copied' : 'Copy SQL'}
      </button>
      {copyError && <p className="copy-error" role="alert">{copyError}</p>}
    </div>
  );
}

export default function Feedback({ result, message, gained, newBadges, question, showSolution, onNext, hasNext }) {
  if (!result) return null;
  return (
    <div className={`feedback ${result.correct ? 'win' : 'retry'}`} role="status">
      <p className="msg">{message}</p>
      {result.correct ? (
        <>
          {gained > 0 && <p className="gain">+{gained} points</p>}
          {newBadges.map((b) => <p key={b.id} className="gain">{b.emoji} New badge: {b.name}</p>)}
          <p>{question.explanation}</p>
          {question.solutions && (
            <details className="solution-details">
              <summary>Other ways to write it</summary>
              <div className="solution-list">
                {question.solutions.map((solution, index) => (
                  <SolutionSnippet key={solution} solution={solution} index={index} />
                ))}
              </div>
            </details>
          )}
          {hasNext && <button className="btn primary" onClick={onNext}>Next question</button>}
        </>
      ) : (
        <>
          <ul>{result.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          {showSolution && question.solutions && (
            <div>
              <strong>One accepted answer:</strong>
              <SolutionSnippet solution={question.solutions[0]} index={0} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
