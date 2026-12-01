import { tiers } from '../data/sqlQuestions';

export default function QuestionPanel({ question }) {
  const t = question.table;
  const tier = tiers.find((item) => item.id === question.level);
  return (
    <section className="panel question">
      {tier && <span className="question-level">{tier.title}</span>}
      <h2>{question.title}</h2>
      <p className="prompt">{question.prompt}</p>
      {t && (
        <div className="tablewrap">
          <div className="tname">{t.name}</div>
          <table>
            <thead><tr>{t.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
