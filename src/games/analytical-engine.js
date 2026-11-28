export default {
  mode: 'sequence',
  instructions:
    'Order the 4 punched cards to compute (6 + 4) × 3 = 30, then press Run Analytical Engine.',
  deckTitle: 'Punched Card Deck',
  goalBadge: 'Goal: (6 + 4) × 3',
  machineTitle: "Babbage's Engine",
  runButtonLabel: 'Run Analytical Engine',
  runSuccessMessage: 'Sequence valid! Running Babbage’s Analytical Engine...',
  orderHint: 'Hint: Load inputs → Add → Multiply → Print.',
  initialOrder: [2, 0, 3, 1],
  initialReadout: {
    'The Store (Memory)': 'Empty',
    'The Mill (ALU)': '0',
    'Printed Output': '—',
  },
  items: [
    {
      id: 'load',
      title: 'CARD 01: LOAD A=6, B=4',
      detail: 'Load numbers into the Store',
      readout: { 'The Store (Memory)': 'A=6, B=4', 'The Mill (ALU)': '—', 'Printed Output': '—' },
    },
    {
      id: 'add',
      title: 'CARD 02: ADD A + B',
      detail: 'Send A and B to the Mill to add',
      readout: { 'The Store (Memory)': 'A=6, B=4', 'The Mill (ALU)': '10', 'Printed Output': '—' },
    },
    {
      id: 'mul',
      title: 'CARD 03: MUL MILL × 3',
      detail: 'Multiply the Mill value by 3',
      readout: { 'The Store (Memory)': 'A=6, B=4', 'The Mill (ALU)': '30', 'Printed Output': '—' },
    },
    {
      id: 'print',
      title: 'CARD 04: PRINT MILL',
      detail: 'Print the final answer',
      readout: { 'The Store (Memory)': 'A=6, B=4', 'The Mill (ALU)': '30', 'Printed Output': '30' },
    },
  ],
};
