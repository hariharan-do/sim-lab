export default {
  instructions:
    'Tune the number of hidden layers, neurons per layer, and learning rate to reach each training target.',
  readoutTitle: 'Network Trainer',
  sliders: [
    {
      id: 'layers',
      label: 'Hidden Layers',
      unit: '',
      min: 1,
      max: 5,
      step: 1,
      defaultValue: 2,
    },
    {
      id: 'neurons',
      label: 'Neurons per Layer',
      unit: '',
      min: 4,
      max: 64,
      step: 4,
      defaultValue: 16,
    },
    {
      id: 'lr',
      label: 'Learning Rate (×0.001)',
      unit: '',
      min: 1,
      max: 20,
      step: 1,
      defaultValue: 5,
    },
  ],
  computeMetrics: ({ layers, neurons, lr }) => {
    // source: Goodfellow et al. — Deep Learning textbook §6–§8; empirical heuristics
    const params   = layers * neurons * neurons + neurons;
    const capacity = Math.min(99, Math.round((layers * neurons) / 3));
    const lrVal    = lr * 0.001;
    const stable   = lrVal <= 0.01 && lrVal >= 0.0005;
    return {
      statusLabel: stable ? 'Stable Training' : lrVal > 0.01 ? 'Risk: Diverging' : 'Risk: Too Slow',
      summary: `~${params.toLocaleString()} params | lr=${lrVal.toFixed(3)} | capacity ${capacity}%`,
      bars: [
        {
          label: 'Model Capacity',
          value: capacity,
          max: 100,
          display: `${capacity}%`,
          color: 'bg-lavender-400',
        },
        {
          label: 'Training Stability',
          value: stable ? 90 : lrVal > 0.01 ? 20 : 50,
          max: 100,
          display: stable ? 'Stable' : lrVal > 0.01 ? 'Diverging' : 'Slow',
          color: stable ? 'bg-mint-300' : 'bg-peach-400',
        },
      ],
    };
  },
  challenges: [
    {
      title: 'Simple Classifier',
      // source: Typical MNIST MLP config — 2 layers, 32 neurons, lr 0.001–0.005
      goal: 'Build a simple 2-layer, 32-neuron network with lr 1–5 (0.001–0.005).',
      targets: { layers: [2, 2], neurons: [28, 36], lr: [1, 5] },
    },
    {
      title: 'Deep Stable Network',
      // source: ResNet-style depth — deeper networks need lower lr to avoid gradient explosion
      goal: 'Use 4–5 hidden layers, 48–64 neurons. Keep lr ≤ 5 for stable gradients.',
      targets: { layers: [4, 5], neurons: [48, 64], lr: [1, 5] },
    },
    {
      title: 'Avoid Divergence',
      // source: Learning rate schedules — lr > 0.01 typically diverges for plain SGD
      goal: 'Set a large 3-layer, 64-neuron network. Keep lr ≤ 8 to avoid divergence.',
      targets: { layers: [3, 5], neurons: [60, 64], lr: [1, 8] },
    },
  ],
};
