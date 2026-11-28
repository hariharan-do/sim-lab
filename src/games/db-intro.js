export default {
  instructions:
    'Assemble the database schema by placing the SQL blocks in correct order, then click Build Schema.',
  bankTitle: 'SQL Schema Blocks',
  fileName: 'school.sql',
  runLabel: 'Build Schema',
  successMessage: 'Schema built! All tables and constraints are valid SQL.',
  orderHint: 'Hint: CREATE TABLE Students → CREATE TABLE Courses → CREATE TABLE Enrolments (uses FKs from both) → CREATE INDEX.',
  outputTitle: 'Schema Output',
  outputPreview: 'Tables created: Students, Courses, Enrolments. Index on Enrolments(student_id). Ready.',
  blocks: [
    {
      id: 'students',
      label: 'Students Table',
      // source: SQL:2016 standard — CREATE TABLE with PRIMARY KEY
      code: 'CREATE TABLE Students (\n  student_id INT PRIMARY KEY,\n  name       VARCHAR(100),\n  grade      CHAR(2)\n);',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'courses',
      label: 'Courses Table',
      // source: SQL:2016 — referenced table must exist before FK
      code: 'CREATE TABLE Courses (\n  course_id INT PRIMARY KEY,\n  title     VARCHAR(100),\n  teacher   VARCHAR(100)\n);',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'enrolments',
      label: 'Enrolments Table (FK)',
      // source: SQL FOREIGN KEY constraint — referencing tables must be created first
      code: 'CREATE TABLE Enrolments (\n  enrol_id   INT PRIMARY KEY,\n  student_id INT REFERENCES Students(student_id),\n  course_id  INT REFERENCES Courses(course_id)\n);',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'index',
      label: 'Performance Index',
      // source: SQL CREATE INDEX — must reference existing table column
      code: 'CREATE INDEX idx_student\n  ON Enrolments(student_id);',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
