export default {
  instructions:
    'Drag each programming term onto its matching code example (or tap a term, then tap a snippet).',
  leftTitle: 'Terms',
  rightTitle: 'Code Snippets',
  pointsPerMatch: 25,
  items: [
    {
      id: 'variable',
      label: 'Variable',
      hint: 'Stores a value under a name.',
      targetBody: 'let score = 42;\nconst playerName = "Pip";',
      isCode: true,
    },
    {
      id: 'loop',
      label: 'Loop',
      hint: 'Repeats an action multiple times.',
      targetBody: 'for (let i = 0; i < 5; i++) {\n  jump();\n}',
      isCode: true,
    },
    {
      id: 'function',
      label: 'Function',
      hint: 'A reusable block of code.',
      targetBody: 'function greet(name) {\n  return "Hi, " + name;\n}',
      isCode: true,
    },
    {
      id: 'algorithm',
      label: 'Algorithm',
      hint: 'Step-by-step recipe to solve a problem.',
      targetBody: '// 1. Sort list\n// 2. Pick middle item\n// 3. Repeat until found',
      isCode: true,
    },
  ],
};
