export default {
  instructions:
    'Inspect each broken Python snippet and click the line containing the syntax, runtime, or logic bug.',
  cases: [
    {
      title: 'Syntax Error Hunt',
      prompt: 'Find the line that fails to parse before the program even runs.',
      isCode: true,
      lines: [
        { id: '1', text: 'score = 85', isProblem: false, safeNote: 'Valid variable assignment.' },
        {
          id: '2',
          text: 'if score >= 80',
          isProblem: true,
          reason: 'SyntaxError: Missing colon (:) at the end of the if statement!',
        },
        { id: '3', text: '    print("Great job!")', isProblem: false, safeNote: 'Valid print call.' },
      ],
    },
    {
      title: 'Runtime Error Hunt',
      prompt: 'Find the line that will crash while the program is running.',
      isCode: true,
      lines: [
        { id: '1', text: 'total = 250', isProblem: false, safeNote: 'Valid integer assignment.' },
        { id: '2', text: 'count = 0', isProblem: false, safeNote: 'Assigning 0 is valid by itself.' },
        {
          id: '3',
          text: 'average = total / count',
          isProblem: true,
          reason: 'ZeroDivisionError: Dividing by count (0) crashes at runtime!',
        },
      ],
    },
    {
      title: 'Logic Bug Hunt',
      prompt: 'This runs without crashing, but prints the wrong result. Click the buggy line.',
      isCode: true,
      lines: [
        { id: '1', text: 'a = 10; b = 20', isProblem: false, safeNote: 'Inputs are fine.' },
        {
          id: '2',
          text: 'avg = a + b / 2',
          isProblem: true,
          reason: 'Operator precedence bug! Needs parentheses: (a + b) / 2.',
        },
        { id: '3', text: 'print("Average:", avg)', isProblem: false, safeNote: 'Print statement is fine.' },
      ],
    },
  ],
};
