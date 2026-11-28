export default {
  instructions:
    'Build a Python array program by placing the blocks in correct order, then click Run.',
  bankTitle: 'Python Array Blocks',
  fileName: 'arrays.py',
  runLabel: 'Run Program',
  successMessage: 'Program ran! Array built, indexed, duplicates removed, and result printed.',
  orderHint: 'Hint: Create list → Append items → Access by index → Remove duplicates → Print result.',
  outputTitle: 'Program Output',
  outputPreview: 'scores[2] = 88\nUnique scores: [72, 85, 88, 95]',
  blocks: [
    {
      id: 'create',
      label: 'Create Array',
      // source: Python list literal — PEP 8 / Python Language Reference
      code: 'scores = [85, 72, 95, 85, 88]',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'append',
      label: 'Append Item',
      // source: Python list.append() — O(1) amortised, Python Data Model
      code: 'scores.append(72)  # adds 72 again',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'index',
      label: 'Access by Index',
      // source: Python zero-based indexing — Python Language Reference §6.3.3
      code: 'print("scores[2] =", scores[2])  # → 95',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'dedup',
      label: 'Remove Duplicates',
      // source: Python set() — unique unordered collection; sorted() for deterministic output
      code: 'unique = sorted(set(scores))',
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'print',
      label: 'Print Result',
      code: 'print("Unique scores:", unique)',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
