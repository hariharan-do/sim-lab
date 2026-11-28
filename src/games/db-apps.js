export default {
  instructions:
    'Assemble the SQL SELECT query blocks in correct order, then click Run Query to see results.',
  bankTitle: 'Query Blocks',
  fileName: 'query.sql',
  runLabel: 'Run Query',
  successMessage: 'Query valid! The database returns the filtered and sorted result set.',
  orderHint: 'Hint: SELECT columns → FROM table → JOIN → WHERE → GROUP BY → ORDER BY → LIMIT.',
  outputTitle: 'Query Results',
  outputPreview: 'name         | avg_grade\n-------------+-----------\nMath         | 91.4\nComputing    | 88.7\nScience      | 85.1   (3 rows)',
  blocks: [
    {
      id: 'select',
      label: 'SELECT Columns',
      // source: SQL:2016 — SELECT clause must come first
      code: 'SELECT c.title,\n       AVG(e.grade) AS avg_grade',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'from',
      label: 'FROM Table',
      // source: SQL FROM clause specifies the base table
      code: 'FROM   Courses AS c',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'join',
      label: 'JOIN Enrolments',
      // source: SQL JOIN — links Courses to Enrolments via FK
      code: 'JOIN   Enrolments AS e\n       ON c.course_id = e.course_id',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'where',
      label: 'WHERE Filter',
      // source: SQL WHERE — filters rows before grouping
      code: "WHERE  e.grade IS NOT NULL\n  AND  e.year = '2024'",
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'groupby',
      label: 'GROUP BY',
      // source: SQL GROUP BY — required before ORDER BY when using aggregates
      code: 'GROUP BY c.title',
      badge: 'bg-mint-200 text-emerald-950',
    },
    {
      id: 'orderby',
      label: 'ORDER BY',
      // source: SQL ORDER BY — sorts the grouped result set
      code: 'ORDER BY avg_grade DESC',
      badge: 'bg-peach-200 text-orange-950',
    },
  ],
};
