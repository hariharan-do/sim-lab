export default {
  instructions:
    'Adjust gravity, mass, and drop height to match the physics lab conditions, then run the simulation.',
  readoutTitle: 'Drop Lab Readout',
  sliders: [
    { id: 'gravity', label: 'Gravity (g)', unit: ' m/s²', min: 1, max: 20, step: 0.5, defaultValue: 10 },
    { id: 'mass', label: 'Object Mass', unit: ' kg', min: 1, max: 50, step: 1, defaultValue: 10 },
    { id: 'height', label: 'Drop Height', unit: ' m', min: 5, max: 50, step: 5, defaultValue: 20 },
  ],
  computeMetrics: ({ gravity, mass, height }) => {
    const velocity = Math.sqrt(2 * gravity * height);
    const fallTime = Math.sqrt((2 * height) / gravity);
    const energy = mass * gravity * height;
    return {
      statusLabel: velocity > 25 ? 'High-Speed Impact' : 'Controlled Descent',
      summary: `Fall time: ${fallTime.toFixed(2)} s | Impact speed: ${velocity.toFixed(1)} m/s`,
      bars: [
        { label: 'Impact Speed', value: velocity, max: 45, display: `${velocity.toFixed(1)} m/s`, color: 'bg-skytoy-400' },
        { label: 'Potential Energy', value: energy, max: 20000, display: `${Math.round(energy)} J`, color: 'bg-peach-400' },
      ],
    };
  },
  challenges: [
    {
      title: 'Earth Standard Drop',
      goal: 'Set Earth-like gravity (9.5–10 m/s²), mass 5–15 kg, and drop height 20–30 m.',
      targets: { gravity: [9.5, 10], mass: [5, 15], height: [20, 30] },
    },
    {
      title: 'Lunar Low-Gravity Test',
      goal: 'Simulate the Moon (gravity 1.5–2 m/s²), heavy rover part (30–50 kg), height 10–25 m.',
      targets: { gravity: [1.5, 2], mass: [30, 50], height: [10, 25] },
    },
  ],
};
