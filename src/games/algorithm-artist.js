export default {
  instructions:
    'Set the algorithm parameters to compose generative art that hits each aesthetic target.',
  readoutTitle: 'Generative Art Studio',
  sliders: [
    {
      id: 'iterations',
      label: 'Fractal Iterations',
      unit: '',
      min: 1,
      max: 12,
      step: 1,
      defaultValue: 5,
    },
    {
      id: 'colorCycles',
      label: 'Colour Cycles',
      unit: '',
      min: 1,
      max: 16,
      step: 1,
      defaultValue: 4,
    },
    {
      id: 'symmetry',
      label: 'Symmetry Axes',
      unit: '',
      min: 1,
      max: 8,
      step: 1,
      defaultValue: 4,
    },
  ],
  computeMetrics: ({ iterations, colorCycles, symmetry }) => {
    // source: Algorithmic art — Mandelbrot/Julia set iteration depth; colour cycling via HSL mapping
    const complexity = Math.round((iterations * symmetry * colorCycles) / 10);
    const render     = Math.round(iterations * symmetry * 1.8);
    const aesthetic  = iterations >= 5 && symmetry >= 3 && colorCycles >= 4 ? 'Gallery Ready' : 'Still Sketching';
    return {
      statusLabel: aesthetic,
      summary: `${iterations} iterations × ${symmetry} axes × ${colorCycles} colour cycles`,
      bars: [
        { label: 'Visual Complexity', value: Math.min(complexity, 100), max: 100, display: `${Math.min(complexity, 100)}%`, color: 'bg-lavender-400' },
        { label: 'Render Cost',       value: Math.min(render, 100),     max: 100, display: `${Math.min(render, 100)} units`, color: 'bg-peach-400'   },
      ],
    };
  },
  challenges: [
    {
      title: 'Minimalist Sketch',
      // source: Generative design principles — low iteration simple forms
      goal: 'Keep iterations 2–3 and colour cycles 1–3 for a clean, simple sketch.',
      targets: { iterations: [2, 3], colorCycles: [1, 3], symmetry: [1, 4] },
    },
    {
      title: 'Kaleidoscope Mandala',
      // source: Rotational symmetry in algorithmic art — 6-8 axes produce mandala patterns
      goal: 'Set symmetry axes 6–8 and iterations 6–10 for a rich mandala pattern.',
      targets: { iterations: [6, 10], colorCycles: [6, 16], symmetry: [6, 8] },
    },
    {
      title: 'Psychedelic Maximum',
      // source: High-iteration fractal rendering — maximum colour cycling + depth
      goal: 'Push iterations 10–12, colour cycles 12–16, any symmetry for maximum complexity.',
      targets: { iterations: [10, 12], colorCycles: [12, 16], symmetry: [1, 8] },
    },
  ],
};
