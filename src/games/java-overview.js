export default {
  instructions:
    'Drag the Java blocks into the 5 editor slots in valid order, then click Compile & Run.',
  bankTitle: 'Java Blocks',
  fileName: 'Greeting.java',
  runLabel: 'Compile & Run',
  successMessage: 'Build succeeded! Your Java program compiled and ran cleanly.',
  orderHint: 'Hint: Class → Main Method → Variable → Output → Closing Braces.',
  outputTitle: 'Program Output',
  outputPreview: 'Hello, Pip!',
  blocks: [
    {
      id: 'class',
      label: 'Class',
      code: 'public class Greeting {',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'main',
      label: 'Main Method',
      code: '  public static void main(String[] args) {',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'var',
      label: 'Variable',
      code: '    String bot = "Pip";',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'print',
      label: 'Output',
      code: '    System.out.println("Hello, " + bot + "!");',
      badge: 'bg-mint-200 text-emerald-950',
    },
    {
      id: 'close',
      label: 'Closing Braces',
      code: '  }\n}',
      badge: 'bg-amber-200 text-amber-950',
    },
  ],
};
