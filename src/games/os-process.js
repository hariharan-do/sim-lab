export default {
  instructions:
    'Match each operating system process state or scheduler concept to what is happening in the CPU.',
  leftTitle: 'OS Process Term',
  rightTitle: 'System Behavior',
  pointsPerMatch: 15,
  items: [
    {
      id: 'ready',
      label: 'Ready State',
      // source: Operating System Concepts (Silberschatz) — Five-State Process Model
      hint: 'A Ready process has everything it needs and is waiting in the queue for a CPU core.',
      targetBody: 'A program is loaded in RAM and waiting in line for its turn on the CPU.',
    },
    {
      id: 'running',
      label: 'Running State',
      // source: Operating System Concepts — Process Execution State
      hint: 'Only processes currently executing instructions on a CPU core are in Running state.',
      targetBody: 'The CPU is actively executing this process’s instructions right now.',
    },
    {
      id: 'blocked',
      label: 'Blocked (Waiting) State',
      // source: Operating System Concepts — I/O Wait State
      hint: 'A Blocked process pauses until slow disk or network I/O finishes.',
      targetBody: 'The process paused because it is waiting for a file read or network packet.',
    },
    {
      id: 'pcb',
      label: 'Process Control Block (PCB)',
      // source: Operating System Concepts — Process Control Block Structure
      hint: 'The PCB stores PID, registers, and program counter for each process.',
      targetBody: 'The OS data structure storing a process’s ID, registers, and memory map.',
    },
    {
      id: 'context-switch',
      label: 'Context Switch',
      // source: Operating System Concepts — CPU Context Switching
      hint: 'Context switching saves the old process’s registers and loads the next one’s.',
      targetBody: 'Saving one process’s CPU state and loading another’s so both share the core.',
    },
    {
      id: 'round-robin',
      label: 'Round-Robin Scheduler',
      // source: Operating System Concepts — Time-Quantum Preemptive Scheduling
      hint: 'Round-Robin gives every ready process a fixed time slice (quantum) in turn.',
      targetBody: 'Gives each ready process an equal, short time slice before rotating to the next.',
    },
  ],
};
