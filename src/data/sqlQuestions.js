/**
 * Question schema
 *  type: 'mcq' | 'write'
 *  mcq:   options [{id,text,why}], answer
 *  write: check { all: [{ any: [RegExp], tip }], none: [{ re, tip }] }  (tested on normalised SQL)
 *  all:   hints[], explanation, solutions[] (shown after solving; every accepted style)
 */
export const EMPLOYEES = {
  name: 'employees',
  columns: ['id', 'name', 'department', 'salary', 'city'],
  rows: [
    [1, 'Anitha', 'Engineering', 85000, 'Bengaluru'],
    [2, 'Divya', 'Design', 62000, 'Chennai'],
    [3, 'Meera', 'Engineering', 92000, 'Bengaluru'],
    [4, 'Sana', 'Marketing', 48000, 'Mysuru'],
    [5, 'Priya', 'Design', 70000, 'Bengaluru'],
    [6, 'Kavya', 'Engineering', 78000, 'Chennai'],
    [7, 'Nisha', 'Operations', 54000, null],
  ],
};

export const tiers = [
  { id: 'simple', title: 'Simple', description: 'Build your SQL foundations' },
  { id: 'intermediate', title: 'Intermediate', description: 'Combine clauses and ideas' },
  { id: 'advanced', title: 'Advanced', description: 'Put complex patterns to work' },
];

export const questions = [
  {
    id: 'q1', level: 'simple', type: 'mcq', title: 'Filtering rows',
    prompt: 'Which clause keeps only the rows that match a condition?',
    options: [
      { id: 'a', text: 'ORDER BY', why: 'ORDER BY sorts rows, it does not remove any.' },
      { id: 'b', text: 'WHERE', why: '' },
      { id: 'c', text: 'GROUP BY', why: 'GROUP BY bundles rows into groups for summaries.' },
      { id: 'd', text: 'LIMIT', why: 'LIMIT cuts by count, not by condition.' },
    ],
    answer: 'b',
    hints: ['Think of a sieve: the condition decides what stays.'],
    explanation: 'WHERE tests every row against a condition and keeps only those that pass.',
  },
  {
    id: 'q2', level: 'simple', type: 'write', title: 'Everything from a table',
    prompt: 'Show all columns and all rows from employees.',
    table: EMPLOYEES,
    hints: ['SELECT picks columns. One symbol means "all columns".', 'Pattern: SELECT * FROM table_name'],
    check: { all: [{ any: [/^select \* from employees$/, /^select id,name,department,salary,city from employees$/], tip: 'Select every column from the employees table.' }] },
    solutions: ['SELECT * FROM employees;', 'SELECT id, name, department, salary, city FROM employees;'],
    explanation: '* is shorthand for every column. Listing all columns by name gives the same result and is safer in real projects.',
  },
  {
    id: 'q3', level: 'simple', type: 'write', title: 'One department',
    prompt: 'List the names of everyone in the Engineering department.',
    table: EMPLOYEES,
    hints: ['You only need the name column.', 'Add WHERE department = ... and put text in single quotes.'],
    check: {
      all: [
        { any: [/^select name from employees/], tip: 'Select only the name column from employees.' },
        { any: [/where department='engineering'/, /where department in\('engineering'\)/, /where department like 'engineering'/], tip: 'Filter with WHERE on the department column.' },
      ],
    },
    solutions: ["SELECT name FROM employees WHERE department = 'Engineering';", "SELECT name FROM employees WHERE department IN ('Engineering');"],
    explanation: 'WHERE filters rows before they are returned. Text values go in single quotes.',
  },
  {
    id: 'q4', level: 'simple', type: 'write', title: 'Sorted and filtered',
    prompt: 'Show name and salary of employees earning more than 60000, highest salary first.',
    table: EMPLOYEES,
    hints: ['"More than" is strictly greater: > not >=.', 'ORDER BY comes after WHERE. DESC means highest first.'],
    check: {
      all: [
        { any: [/^select (name,salary|salary,name) from employees/], tip: 'Select just name and salary.' },
        { any: [/where salary>60000(?!\d)/, /where 60000<salary(?!\d)/], tip: 'Use WHERE salary > 60000 (strictly greater).' },
        { any: [/order by salary desc$/], tip: 'Sort with ORDER BY salary DESC at the end.' },
      ],
    },
    solutions: ['SELECT name, salary FROM employees WHERE salary > 60000 ORDER BY salary DESC;', 'SELECT salary, name FROM employees WHERE 60000 < salary ORDER BY salary DESC;'],
    explanation: 'Clause order matters: SELECT, FROM, WHERE, then ORDER BY. Column order in SELECT and writing the comparison either way round are both fine.',
  },
  {
    id: 'q5', level: 'intermediate', type: 'mcq', title: 'Counting rows',
    prompt: 'Which expression returns the number of rows in employees?',
    options: [
      { id: 'a', text: 'SUM(*)', why: 'SUM adds up values of a column, and * is not valid there.' },
      { id: 'b', text: 'TOTAL(id)', why: 'TOTAL is not the standard row counter.' },
      { id: 'c', text: 'COUNT(*)', why: '' },
      { id: 'd', text: 'LENGTH(employees)', why: 'LENGTH measures text, not rows.' },
    ],
    answer: 'c',
    hints: ['The name says exactly what it does.'],
    explanation: 'COUNT(*) counts rows. COUNT(column) skips NULLs in that column.',
  },
  {
    id: 'q6', level: 'intermediate', type: 'write', title: 'Average per group',
    prompt: 'Show each department with its average salary.',
    table: EMPLOYEES,
    hints: ['The function is AVG(column).', 'One row per department means GROUP BY department.'],
    check: {
      all: [
        { any: [/^select (department,avg\(salary\)|avg\(salary\),department)/], tip: 'Select department and AVG(salary).' },
        { any: [/ from employees /], tip: 'Read from the employees table.' },
        { any: [/group by department( order by .*)?$/], tip: 'Add GROUP BY department.' },
      ],
    },
    solutions: ['SELECT department, AVG(salary) FROM employees GROUP BY department;', 'SELECT department, AVG(salary) AS avg_salary FROM employees GROUP BY department ORDER BY avg_salary DESC;'],
    explanation: 'GROUP BY makes one row per department, and AVG runs inside each group. Aliases and extra ordering are optional.',
  },
  {
    id: 'q7', level: 'intermediate', type: 'write', title: 'Filtering groups',
    prompt: 'Show departments that have more than 2 employees.',
    table: EMPLOYEES,
    hints: ['You need a count per department first.', 'WHERE filters rows, HAVING filters groups.'],
    check: {
      all: [
        { any: [/^select department(,count\((\*|\w+|1)\))?( as \w+)? from employees/], tip: 'Select department (and optionally its count) from employees.' },
        { any: [/group by department/], tip: 'Group the rows by department.' },
        { any: [/having count\((\*|\w+|1)\)>2(?!\d)/, /having count\((\*|\w+|1)\)>=3(?!\d)/], tip: 'Use HAVING COUNT(*) > 2 to filter the groups.' },
      ],
      none: [{ re: /where .*count\(/, tip: 'Aggregates like COUNT cannot go in WHERE. Use HAVING.' }],
    },
    solutions: ['SELECT department FROM employees GROUP BY department HAVING COUNT(*) > 2;', 'SELECT department, COUNT(*) AS n FROM employees GROUP BY department HAVING COUNT(*) >= 3;'],
    explanation: 'WHERE runs before grouping, HAVING runs after. Anything based on an aggregate belongs in HAVING.',
  },
  {
    id: 'q8', level: 'simple', type: 'write', title: 'Unique departments',
    prompt: 'List each department once, without duplicates.',
    table: EMPLOYEES,
    hints: ['The keyword DISTINCT removes duplicate values.', 'Place DISTINCT immediately after SELECT.'],
    check: { all: [{ any: [/^select distinct department from employees$/], tip: 'Select the department column with DISTINCT.' }] },
    solutions: ['SELECT DISTINCT department FROM employees;'],
    explanation: 'DISTINCT returns only unique values from the selected column.',
  },
  {
    id: 'q9', level: 'simple', type: 'write', title: 'Unknown city',
    prompt: 'Find the names of employees whose city has not been recorded.',
    table: EMPLOYEES,
    hints: ['Missing values are represented by NULL.', 'Use IS NULL rather than = NULL.'],
    check: { all: [{ any: [/^select name from employees where city is null$/], tip: 'Filter with WHERE city IS NULL.' }] },
    solutions: ['SELECT name FROM employees WHERE city IS NULL;'],
    explanation: 'NULL represents an unknown or missing value. Use IS NULL to test for it.',
  },
  {
    id: 'q10', level: 'simple', type: 'write', title: 'Name order',
    prompt: 'Show every employee name in alphabetical order.',
    table: EMPLOYEES,
    hints: ['Use ORDER BY with the name column.', 'Ascending order is the default, but you can write ASC explicitly.'],
    check: { all: [{ any: [/^select name from employees order by name( asc)?$/], tip: 'Sort the selected names with ORDER BY name.' }] },
    solutions: ['SELECT name FROM employees ORDER BY name;', 'SELECT name FROM employees ORDER BY name ASC;'],
    explanation: 'ORDER BY sorts results ascending by default. ASC makes that direction explicit.',
  },
  {
    id: 'q11', level: 'intermediate', type: 'write', title: 'Salary labels',
    prompt: "Show each employee's name and a salary label: 'High' for salaries of 80000 or more, otherwise 'Standard'.",
    table: EMPLOYEES,
    hints: ['CASE evaluates conditions and returns a value for each row.', 'Use WHEN salary >= 80000 THEN ... ELSE ... END.'],
    check: {
      all: [
        { any: [/^select name,case when salary>=80000 then 'high' else 'standard' end from employees$/, /^select name,case when salary>=80000 then 'high' else 'standard' end as \w+ from employees$/], tip: 'Select the name and a CASE expression based on salary.' },
      ],
    },
    solutions: ["SELECT name, CASE WHEN salary >= 80000 THEN 'High' ELSE 'Standard' END AS salary_band FROM employees;"],
    explanation: 'CASE creates a value for each row by testing conditions in order.',
  },
  {
    id: 'q12', level: 'intermediate', type: 'mcq', title: 'Combining tables',
    prompt: 'Which join keeps only rows with matching keys in both tables?',
    options: [
      { id: 'a', text: 'LEFT JOIN', why: 'LEFT JOIN also keeps unmatched rows from the left table.' },
      { id: 'b', text: 'CROSS JOIN', why: 'CROSS JOIN pairs every row with every other row.' },
      { id: 'c', text: 'INNER JOIN', why: '' },
      { id: 'd', text: 'FULL OUTER JOIN', why: 'FULL OUTER JOIN keeps unmatched rows from both tables.' },
    ],
    answer: 'c',
    hints: ['Think of the overlap between two sets.'],
    explanation: 'INNER JOIN returns rows where the join condition matches in both tables.',
  },
  {
    id: 'q13', level: 'intermediate', type: 'write', title: 'Department headcount',
    prompt: 'Show each department and the number of employees in it.',
    table: EMPLOYEES,
    hints: ['Use COUNT(*) to count rows.', 'Group by department to get one count per department.'],
    check: {
      all: [
        { any: [/^select department,count\(\*\)( as \w+)? from employees group by department$/, /^select count\(\*\)( as \w+)?,department from employees group by department$/], tip: 'Select department and COUNT(*).' },
      ],
    },
    solutions: ['SELECT department, COUNT(*) AS headcount FROM employees GROUP BY department;'],
    explanation: 'COUNT(*) counts the rows in each group created by GROUP BY.',
  },
  {
    id: 'q14', level: 'advanced', type: 'write', title: 'Above-average earners',
    prompt: 'Find the names of employees whose salary is above the overall average salary.',
    table: EMPLOYEES,
    hints: ['A scalar subquery can calculate the average for the whole table.', 'Compare salary with (SELECT AVG(salary) FROM employees).'],
    check: {
      all: [
        { any: [/^select name from employees where salary>\(select avg\(salary\) from employees\)$/], tip: 'Compare salary with a subquery that calculates AVG(salary).' },
      ],
    },
    solutions: ['SELECT name FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);'],
    explanation: 'The inner query returns one average value, which the outer query uses to filter employees.',
  },
  {
    id: 'q15', level: 'advanced', type: 'write', title: 'Rank within departments',
    prompt: 'Show each employee name, department, salary, and their salary rank within their department (highest salary is rank 1).',
    table: EMPLOYEES,
    hints: ['Use the RANK() window function.', 'Partition by department and order each partition by salary descending.'],
    check: {
      all: [
        { any: [/^select name,department,salary,rank\(\) over\(partition by department order by salary desc\)( as \w+)? from employees$/], tip: 'Use RANK() OVER (PARTITION BY department ORDER BY salary DESC).' },
      ],
    },
    solutions: ['SELECT name, department, salary, RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank FROM employees;'],
    explanation: 'A window function calculates a rank per department while keeping each employee row in the results.',
  },
  {
    id: 'q16', level: 'advanced', type: 'write', title: 'Top salary ties',
    prompt: 'Find the name and salary of every employee who earns the highest salary.',
    table: EMPLOYEES,
    hints: ['First calculate the maximum salary in a subquery.', 'Keep rows whose salary equals that maximum.'],
    check: {
      all: [
        { any: [/^select name,salary from employees where salary=\(select max\(salary\) from employees\)$/], tip: 'Compare each salary with the maximum salary from a subquery.' },
      ],
    },
    solutions: ['SELECT name, salary FROM employees WHERE salary = (SELECT MAX(salary) FROM employees);'],
    explanation: 'The subquery finds the maximum value, and the outer query returns every row with that salary.',
  },
];
