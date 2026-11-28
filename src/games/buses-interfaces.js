export default {
  instructions:
    'Connect each system bus or hardware interface to the exact job it performs inside a computer.',
  leftTitle: 'Buses & Interfaces',
  rightTitle: 'System Component Roles',
  pointsPerMatch: 15,
  items: [
    {
      id: 'data-bus',
      label: 'Data Bus',
      // source: Computer Organization & Design (Patterson & Hennessy) — System Bus Architecture
      hint: 'The bidirectional data bus carries actual instructions and values.',
      targetBody: 'Carries binary data and instructions back and forth between CPU, RAM, and I/O.',
    },
    {
      id: 'address-bus',
      label: 'Address Bus',
      // source: Computer Organization & Design — Unidirectional Memory Addressing
      hint: 'The CPU sends the target memory location over the unidirectional address bus.',
      targetBody: 'Carries memory location numbers from the CPU to select where to read or write.',
    },
    {
      id: 'control-bus',
      label: 'Control Bus',
      // source: Computer Organization & Design — Bus Control Signals
      hint: 'The control bus carries timing, clock, read/write, and interrupt signals.',
      targetBody: 'Coordinates timing with Read, Write, Clock, and Interrupt signals.',
    },
    {
      id: 'pcie',
      label: 'PCIe Interface',
      // source: PCI-SIG — PCI Express High-Speed Serial Expansion Bus
      hint: 'PCIe provides high-speed serial lanes for GPUs and NVMe SSDs.',
      targetBody: 'High-speed motherboard expansion lanes used by graphics cards and NVMe drives.',
    },
    {
      id: 'usb',
      label: 'USB',
      // source: USB Implementers Forum — Universal Serial Bus Specification
      hint: 'USB is a hot-pluggable external interface supplying data and power.',
      targetBody: 'Standard external port for keyboards, mice, and flash drives with plug-and-play.',
    },
    {
      id: 'dma',
      label: 'DMA Controller',
      // source: Operating System Concepts (Silberschatz) — Direct Memory Access
      hint: 'DMA lets peripherals transfer blocks directly to RAM without stalling the CPU.',
      targetBody: 'Lets disks and network cards move data straight to RAM without CPU babysitting.',
    },
  ],
};
