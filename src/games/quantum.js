export default {
  instructions:
    'Build a simple qubit circuit by placing the quantum gate blocks in the correct order, then click Run Circuit.',
  bankTitle: 'Quantum Gate Blocks',
  fileName: 'circuit.qasm',
  runLabel: 'Run Circuit',
  successMessage: 'Circuit valid! Superposition created, entanglement established, and measurement performed.',
  orderHint: 'Hint: Initialise qubits → Hadamard (superposition) → CNOT (entanglement) → Measure.',
  outputTitle: 'Measurement Output',
  // source: IBM Quantum / Qiskit — Bell state |Φ+⟩ measurement: 50% |00⟩, 50% |11⟩
  outputPreview: 'Shots: 1024\n|00⟩  512 times (50.0%)\n|11⟩  512 times (50.0%)\n→ Bell state |Φ+⟩ confirmed: qubits are entangled.',
  blocks: [
    {
      id: 'init',
      label: 'Initialise Qubits',
      // source: OpenQASM 3.0 — qubit declaration and reset to |0⟩
      code: 'OPENQASM 3.0;\nqubit[2] q;  // q[0]=|0⟩, q[1]=|0⟩',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'hadamard',
      label: 'Hadamard Gate (H)',
      // source: Nielsen & Chuang — Quantum Computation §1.3; H gate creates superposition
      code: 'h q[0];  // q[0] → (|0⟩+|1⟩)/√2\n         // superposition achieved',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'cnot',
      label: 'CNOT Gate (Entanglement)',
      // source: Nielsen & Chuang §1.3.4 — CNOT creates Bell state when control is in superposition
      code: 'cx q[0], q[1];  // if q[0]=|1⟩ → flip q[1]\n                // creates Bell state |Φ+⟩',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'measure',
      label: 'Measure Both Qubits',
      // source: Quantum measurement postulate — collapses superposition; correlated result
      code: 'bit[2] c;\nc = measure q;  // collapses to |00⟩ or |11⟩\n               // never |01⟩ or |10⟩',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
