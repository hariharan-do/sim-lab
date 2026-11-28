export default {
  instructions:
    'Drag each database term onto its matching definition (or tap a term, then tap a card).',
  leftTitle: 'Database Terms',
  rightTitle: 'Definitions',
  pointsPerMatch: 20,
  items: [
    {
      id: 'table',
      label: 'Table',
      hint: 'Organizes related records in rows and columns.',
      targetBody: 'A structured grid that stores all records for one entity, like Students.',
    },
    {
      id: 'row',
      label: 'Row (Record)',
      hint: 'Represents one complete item in a table.',
      targetBody: 'A single horizontal entry containing all fields for one student.',
    },
    {
      id: 'column',
      label: 'Column (Field)',
      hint: 'Holds one attribute across all records.',
      targetBody: 'A vertical attribute such as Email or Grade shared by every entry.',
    },
    {
      id: 'key',
      label: 'Primary Key',
      hint: 'Uniquely identifies each row.',
      targetBody: 'A unique ID value (like student_id) that never repeats in the table.',
    },
    {
      id: 'query',
      label: 'Query',
      hint: 'Asks the database to fetch or update data.',
      targetBody: 'A command (like SELECT) used to search, filter, or retrieve data.',
    },
  ],
};
