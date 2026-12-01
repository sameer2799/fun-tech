import { tiers } from '../data/sqlQuestions';

export default function QuestionNav({ questions, progress, activeId, onSelect }) {
  return (
    <nav className="qnav" aria-label="Questions">
      <div className="nav-heading">
        <span className="eyebrow">YOUR LEARNING PATH</span>
        <h2>Question bank</h2>
      </div>
      {tiers.map((tier) => {
        const tierQuestions = questions.filter((q) => q.level === tier.id);
        const completed = tierQuestions.filter((q) => progress[q.id]?.solved).length;
        return (
          <details className={`tier tier-${tier.id}`} key={tier.id}>
            <summary className="tier-heading">
              <span className="tier-label">
                <span className="tier-title">{tier.title}</span>
                <span className="tier-description">{tier.description}</span>
              </span>
              <span className="tier-meta">
                <span className="tier-count">{completed}/{tierQuestions.length}</span>
                <span className="tier-chevron" aria-hidden="true" />
              </span>
            </summary>
            <div className="qlist">
              {tierQuestions.map((q, index) => (
                <button
                  key={q.id}
                  className={`qdot ${q.id === activeId ? 'active' : ''} ${progress[q.id]?.solved ? 'done' : ''}`}
                  onClick={() => onSelect(q.id)}
                  aria-current={q.id === activeId ? 'page' : undefined}
                >
                  <span className="q-number">{progress[q.id]?.solved ? '✓' : String(index + 1).padStart(2, '0')}</span>
                  <span className="q-title">{q.title}</span>
                </button>
              ))}
            </div>
          </details>
        );
      })}
      <section className="pyspark-teaser" aria-labelledby="pyspark-title">
        <div className="pyspark-teaser-top">
          <span className="pyspark-icon" aria-hidden="true">⚡</span>
          <span className="pyspark-status">Coming soon</span>
        </div>
        <h3 id="pyspark-title">Learn PySpark</h3>
        <p>Discover how Python and Apache Spark work together to process big data.</p>
      </section>
    </nav>
  );
}
