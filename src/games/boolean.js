export default {
  instructions:
    "Simplify a Boolean expression using De Morgan's laws by placing the logic blocks in the right order, then click Evaluate.",
  bankTitle: 'Logic Steps',
  fileName: 'boolean.logic',
  runLabel: 'Evaluate Expression',
  successMessage: "Correct! De Morgan's law applied — the expression is fully simplified.",
  orderHint: "Hint: Original → Apply De Morgan's (NOT over AND → OR of NOTs) → Distribute → Simplified form.",
  outputTitle: 'Truth Table Verified',
  outputPreview: 'A  B  | NOT(A AND B) | (NOT A) OR (NOT B)\n------|-------------|-------------------\n0  0  |      1      |         1\n0  1  |      1      |         1\n1  0  |      1      |         1\n1  1  |      0      |         0   ✓ Equivalent',
  blocks: [
    {
      id: 'original',
      label: 'Original Expression',
      // source: George Boole — "The Laws of Thought" 1854; De Morgan's theorem
      code: 'Expression:  NOT(A AND B)',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'demorgan',
      label: "Apply De Morgan's Law",
      // source: Augustus De Morgan — Formal Laws of Logic; De Morgan's theorem: NOT(A AND B) = NOT A OR NOT B
      code: "De Morgan's: NOT(A AND B)\n           = (NOT A) OR (NOT B)",
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'expand',
      label: 'Expand NOT terms',
      // source: Boolean Algebra — complement each literal
      code: 'Expand: (A\u0305) OR (B\u0305)\n        where A\u0305 = NOT A, B\u0305 = NOT B',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'verify',
      label: 'Verify with Truth Table',
      // source: Boolean Algebra truth-table verification
      code: 'Verify all 4 input combos:\n  (0,0)(0,1)(1,0)(1,1) ✓',
      badge: 'bg-mint-200 text-emerald-950',
    },
    {
      id: 'simplified',
      label: 'Final Simplified Form',
      code: 'Result: (NOT A) OR (NOT B)\n        ≡ A\u0305 + B\u0305  [standard notation]',
      badge: 'bg-amber-200 text-amber-950',
    },
  ],
};
