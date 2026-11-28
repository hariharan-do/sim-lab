export default {
  instructions:
    'Build a Python grade-checker program by placing the if/else blocks in correct order, then click Run.',
  bankTitle: 'Condition Blocks',
  fileName: 'grade_check.py',
  runLabel: 'Run Program',
  successMessage: 'Logic correct! The grade checker handles all three conditions in order.',
  orderHint: 'Hint: Read input → first if (highest) → elif (middle) → else (fallback) → print result.',
  outputTitle: 'Program Output',
  outputPreview: 'Enter score: 76\nResult: Pass\n\nEnter score: 91\nResult: Distinction',
  blocks: [
    {
      id: 'input',
      label: 'Read Input',
      // source: Python input() built-in — PEP 3111
      code: 'score = int(input("Enter score: "))',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'if',
      label: 'if — Distinction',
      // source: Python if statement — Python Language Reference §8.1
      code: 'if score >= 90:\n    result = "Distinction"',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'elif',
      label: 'elif — Pass',
      // source: Python elif clause — evaluated only when if is False
      code: 'elif score >= 50:\n    result = "Pass"',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'else',
      label: 'else — Fail',
      // source: Python else clause — catch-all when no prior condition matched
      code: 'else:\n    result = "Fail"',
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'print',
      label: 'Print Result',
      code: 'print("Result:", result)',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
