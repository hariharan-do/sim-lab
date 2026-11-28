export default {
  instructions:
    'Set array size and pick a sorting algorithm, then adjust speed to hit the target comparison count.',
  readoutTitle: 'Sort Visualiser',
  sliders: [
    {
      id: 'size',
      label: 'Array Size (n)',
      unit: ' items',
      min: 4,
      max: 20,
      step: 2,
      defaultValue: 8,
    },
    {
      id: 'algo',
      label: 'Algorithm (1 = Bubble, 2 = Selection)',
      unit: '',
      min: 1,
      max: 2,
      step: 1,
      defaultValue: 1,
    },
  ],
  computeMetrics: ({ size, algo }) => {
    // source: CLRS Introduction to Algorithms — Bubble sort O(n²); Selection sort O(n²) comparisons = n(n-1)/2
    const bubbleCmps = size * (size - 1);        // worst case bubble
    const selCmps   = (size * (size - 1)) / 2;   // selection always n(n-1)/2
    const cmps = algo === 1 ? bubbleCmps : selCmps;
    const algoName = algo === 1 ? 'Bubble Sort' : 'Selection Sort';
    return {
      statusLabel: `${algoName} — O(n²)`,
      summary: `n=${size}: ~${cmps} comparisons, O(n²) time complexity`,
      bars: [
        {
          label: 'Comparisons',
          value: cmps,
          max: 400,
          display: `~${cmps}`,
          color: 'bg-lavender-400',
        },
        {
          label: 'Array Size',
          value: size,
          max: 20,
          display: `${size} items`,
          color: 'bg-skytoy-400',
        },
      ],
    };
  },
  challenges: [
    {
      title: 'Small Bubble Sort',
      // source: Bubble sort worst-case = n(n-1) comparisons for n=6 → 30
      goal: 'Set Bubble Sort (1) on 6 items — expect ~30 comparisons.',
      targets: { size: [6, 6], algo: [1, 1] },
    },
    {
      title: 'Selection Sort Efficiency',
      // source: Selection sort always n(n-1)/2 = 45 for n=10
      goal: 'Set Selection Sort (2) on 10 items — always exactly 45 comparisons.',
      targets: { size: [10, 10], algo: [2, 2] },
    },
    {
      title: 'Large Bubble vs Selection',
      // source: Bubble n=16 → 240 cmps; Selection → 120 cmps — selection is better
      goal: 'Set array size to 16. Use Selection Sort (2) to keep comparisons under 130.',
      targets: { size: [16, 16], algo: [2, 2] },
    },
  ],
};
