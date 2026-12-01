/**
 * Flexible answer checking without executing SQL.
 * Query is normalised (case, whitespace, comments, operator spacing), then each
 * rule group must match at least one accepted pattern. Each failed group
 * returns its own tip, so feedback is specific instead of just "wrong".
 */
export function normalizeSql(sql) {
  return sql
    .toLowerCase()
    .replace(/--.*$/gm, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/`/g, '')
    .replace(/"/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s*(>=|<=|<>|!=|=|>|<)\s*/g, '$1')
    .replace(/\s*,\s*/g, ',')
    .replace(/\s*\(\s*/g, '(')
    .replace(/\s*\)/g, ')')
    .replace(/select\s*\*\s*/g, 'select * ')
    .replace(/;+\s*$/, '')
    .trim();
}

export function evaluate(question, input) {
  if (question.type === 'mcq') {
    const correct = input === question.answer;
    return { correct, tips: correct ? [] : [question.options.find((o) => o.id === input)?.why].filter(Boolean) };
  }
  const sql = normalizeSql(input || '');
  if (!sql) return { correct: false, tips: ['Write a query first, then check it.'] };
  const { all = [], none = [] } = question.check;
  const tips = [
    ...all.filter((g) => !g.any.some((re) => re.test(sql))).map((g) => g.tip),
    ...none.filter((g) => g.re.test(sql)).map((g) => g.tip),
  ];
  return { correct: tips.length === 0, tips };
}
