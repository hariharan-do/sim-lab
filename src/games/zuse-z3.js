// Zuse Z3 uses Timeline sequence mode — user orders punched-film instruction cards
export default {
  mode: 'sequence',
  instructions:
    "Order Zuse Z3's punched-film instructions to compute (3 × 4) + 2 = 14, then press Run Z3.",
  deckTitle: 'Punched Film Instructions',
  goalBadge: 'Goal: (3 × 4) + 2',
  machineTitle: 'Zuse Z3 State',
  runButtonLabel: 'Run Z3',
  runSuccessMessage: 'Programme valid! The Z3 is stepping through your film...',
  orderHint: 'Hint: Load → Multiply → Load addend → Add → Output.',
  initialOrder: [3, 1, 0, 4, 2],
  initialReadout: {
    // source: Zuse Z3 architecture — 22-bit floating-point, 64-word magnetic memory
    'Floating-Point Accumulator': '0.0',
    'Memory Register': '—',
    'Output Tape': '—',
  },
  items: [
    {
      id: 'load-a',
      // source: Z3 instruction set — LOAD from memory address
      title: 'LOAD R1 ← 3',
      detail: 'Read value 3 from magnetic memory into the floating-point accumulator.',
      readout: { 'Floating-Point Accumulator': '3.0', 'Memory Register': 'R1=3', 'Output Tape': '—' },
    },
    {
      id: 'load-b',
      title: 'LOAD R2 ← 4',
      detail: 'Read value 4 from memory into register R2.',
      readout: { 'Floating-Point Accumulator': '4.0', 'Memory Register': 'R2=4', 'Output Tape': '—' },
    },
    {
      id: 'mul',
      // source: Z3 floating-point arithmetic unit operations
      title: 'MUL R1 × R2',
      detail: 'Multiply accumulator by R2; Z3 computes 3 × 4 = 12.',
      readout: { 'Floating-Point Accumulator': '12.0', 'Memory Register': 'R1×R2', 'Output Tape': '—' },
    },
    {
      id: 'load-c',
      title: 'LOAD R3 ← 2',
      detail: 'Load the addend 2 from memory.',
      readout: { 'Floating-Point Accumulator': '2.0', 'Memory Register': 'R3=2', 'Output Tape': '—' },
    },
    {
      id: 'add',
      title: 'ADD ACC + R3',
      detail: 'Add the previous product (12) to R3 (2); result is 14.',
      readout: { 'Floating-Point Accumulator': '14.0', 'Memory Register': 'ACC+R3', 'Output Tape': '14.0' },
    },
  ],
};
