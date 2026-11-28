export default {
  instructions:
    'Map each haptic glove sensor or actuator to the physical feedback it measures or produces.',
  leftTitle: 'Glove Components',
  rightTitle: 'Sensing & Feedback Roles',
  pointsPerMatch: 15,
  items: [
    {
      id: 'fsr',
      label: 'Force-Sensitive Resistor',
      // source: IEEE Haptics & Wearable Tactile Sensing Literature
      hint: 'FSRs change electrical resistance when fingertips press against a virtual object.',
      targetBody: 'Measures how hard each fingertip presses when grasping a virtual object.',
    },
    {
      id: 'flex-sensor',
      label: 'Flex Sensor',
      // source: Wearable Glove Kinematics — Bend/Flex Potentiometer Sensors
      hint: 'Flex sensors run along finger joints to measure curl angle.',
      targetBody: 'Tracks how much each finger joint bends from open palm to closed fist.',
    },
    {
      id: 'lra',
      label: 'Linear Resonant Actuator',
      // source: Haptic Actuator Engineering — LRA vs ERM Vibration Motors
      hint: 'LRAs produce crisp, fast-response vibrations for textures and button clicks.',
      targetBody: 'Creates sharp, rapid vibrations on the fingertip to simulate textures and clicks.',
    },
    {
      id: 'imu',
      label: 'IMU (Accelerometer + Gyro)',
      // source: Inertial Measurement Unit — 6-DOF Hand Orientation Tracking
      hint: 'An IMU tracks wrist tilt, rotation, and sudden hand acceleration in 3D space.',
      targetBody: 'Detects wrist tilt, rotation, and hand motion speed in 3D space.',
    },
    {
      id: 'tendon-brake',
      label: 'Electrostatic Tendon Brake',
      // source: Force-Feedback Exoskeleton Gloves (HaptX / Dexmo style tendon locks)
      hint: 'Tendon brakes lock finger cables so a virtual solid wall stops your fingers.',
      targetBody: 'Resists finger closing so a virtual ball feels solid instead of pass-through.',
    },
    {
      id: 'peltier',
      label: 'Thermal Peltier Pad',
      // source: Thermoelectric Peltier Effect in Multimodal Haptics
      hint: 'Peltier elements warm or cool the skin to simulate hot or icy objects.',
      targetBody: 'Heats or cools the palm pad to mimic touching warm metal or cold ice.',
    },
  ],
};
