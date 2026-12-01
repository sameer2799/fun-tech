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
          <section className={`tier tier-${tier.id}`} key={tier.id}>
            <div className="tier-heading">
              <div>
                <h3>{tier.title}</h3>
                <p>{tier.description}</p>
              </div>
              <span className="tier-count">{completed}/{tierQuestions.length}</span>
            </div>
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
          </section>
        );
      })}
    </nav>
  );
}
