export default {
  instructions:
    'Tune Field of View (FOV), Refresh Rate, and IPD to hit each VR comfort and performance target.',
  readoutTitle: 'VR Headset Telemetry',
  sliders: [
    { id: 'fov', label: 'Field of View (FOV)', unit: '°', min: 70, max: 130, step: 2, defaultValue: 90 },
    { id: 'refresh', label: 'Refresh Rate', unit: ' Hz', min: 60, max: 144, step: 6, defaultValue: 72 },
    { id: 'ipd', label: 'Lens IPD', unit: ' mm', min: 56, max: 74, step: 1, defaultValue: 64 },
  ],
  computeMetrics: ({ fov, refresh, ipd }) => {
    const immersion = Math.round(((fov - 70) / 60) * 100);
    const comfort = Math.round(((refresh - 60) / 84) * 70 + (ipd >= 61 && ipd <= 66 ? 30 : 10));
    return {
      statusLabel: comfort >= 75 ? 'Smooth & Comfortable' : 'May Cause Eye Strain',
      summary: `Rendering at ${refresh} Hz with ${fov}° wide optics.`,
      bars: [
        { label: 'Immersion', value: immersion, max: 100, display: `${immersion}%`, color: 'bg-lavender-400' },
        { label: 'Motion Comfort', value: comfort, max: 100, display: `${comfort}%`, color: 'bg-mint-300' },
      ],
    };
  },
  challenges: [
    {
      title: 'All-Day Classroom VR',
      goal: 'Balance wide clarity (FOV 96°–110°), smooth 90–120 Hz, and standard 62–66 mm IPD.',
      targets: { fov: [96, 110], refresh: [90, 120], ipd: [62, 66] },
    },
    {
      title: 'High-Speed Racing Sim',
      goal: 'Maximize peripheral vision (112°–130° FOV) and ultra-fast 120–144 Hz refresh (IPD 60–68 mm).',
      targets: { fov: [112, 130], refresh: [120, 144], ipd: [60, 68] },
    },
  ],
};
