export default {
  instructions:
    'Adjust GPS accuracy, camera FOV, and overlay latency to meet each AR application requirement.',
  readoutTitle: 'AR Glasses Telemetry',
  sliders: [
    {
      id: 'gpsAccuracy',
      label: 'GPS Accuracy',
      unit: ' m',
      min: 1,
      max: 20,
      step: 1,
      defaultValue: 5,
    },
    {
      id: 'cameraFov',
      label: 'Camera Field of View',
      unit: '°',
      min: 40,
      max: 110,
      step: 5,
      defaultValue: 70,
    },
    {
      id: 'latency',
      label: 'Overlay Latency',
      unit: ' ms',
      min: 5,
      max: 100,
      step: 5,
      defaultValue: 30,
    },
  ],
  computeMetrics: ({ gpsAccuracy, cameraFov, latency }) => {
    // source: Microsoft HoloLens 2 / Niantic AR specs; ISO 13406-2 motion sickness threshold ~20 ms
    const tagAccuracy = Math.max(0, 100 - gpsAccuracy * 4);
    const presence    = Math.round((cameraFov / 110) * 60 + Math.max(0, 40 - latency / 2));
    const sickRisk    = latency > 50 ? 'Motion Sickness Risk' : latency > 25 ? 'Acceptable' : 'Smooth';
    return {
      statusLabel: sickRisk,
      summary: `GPS ±${gpsAccuracy} m | FOV ${cameraFov}° | Latency ${latency} ms`,
      bars: [
        { label: 'Tag Placement Accuracy', value: tagAccuracy, max: 100, display: `${tagAccuracy}%`,    color: 'bg-skytoy-400'  },
        { label: 'Presence Score',         value: Math.min(presence, 100), max: 100, display: `${Math.min(presence, 100)}%`, color: 'bg-mint-300' },
      ],
    };
  },
  challenges: [
    {
      title: 'Museum Audio Guide',
      // source: Indoor AR positioning — 1-3 m GPS/BLE accuracy sufficient for exhibit tagging
      goal: 'Moderate GPS accuracy (1–5 m), wide FOV (70°–90°), low latency (≤ 20 ms) for smooth exhibit tags.',
      targets: { gpsAccuracy: [1, 5], cameraFov: [70, 90], latency: [5, 20] },
    },
    {
      title: 'Outdoor Navigation Overlay',
      // source: Google Maps AR Walking — 1-3 m accuracy, 60°+ FOV for street-level directions
      goal: 'High GPS accuracy (1–3 m), wide FOV (80°–110°), latency ≤ 25 ms for real-time street arrows.',
      targets: { gpsAccuracy: [1, 3], cameraFov: [80, 110], latency: [5, 25] },
    },
    {
      title: 'Industrial Maintenance',
      // source: Siemens / PTC Vuforia industrial AR — sub-2 m accuracy, narrow FOV for precision tagging
      goal: 'Very precise GPS (1–2 m), narrow FOV (40°–60°) to focus on components, latency ≤ 15 ms.',
      targets: { gpsAccuracy: [1, 2], cameraFov: [40, 60], latency: [5, 15] },
    },
  ],
};
