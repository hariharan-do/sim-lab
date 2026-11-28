export default {
  instructions:
    'Seat each component into the correct motherboard slot by placing the blocks in the right order, then click Power On.',
  bankTitle: 'Hardware Components',
  fileName: 'motherboard.asm',
  runLabel: 'Power On',
  successMessage: 'POST passed! All components detected and system boots successfully.',
  orderHint: 'Hint: CPU in socket first → RAM in DIMM slots → GPU in PCIe x16 → NVMe SSD in M.2 → Power connectors.',
  outputTitle: 'POST Diagnostic',
  outputPreview: 'CPU: Intel Core i7 ✓\nRAM: 32 GB DDR5 ✓\nGPU: PCIe x16 detected ✓\nSSD: NVMe M.2 2280 ✓\nPower: 24-pin + 8-pin ✓\nBoot OK.',
  blocks: [
    {
      id: 'cpu',
      label: 'CPU',
      // source: Intel/AMD socket specs — LGA 1700 / AM5; CPU must seat before cooler and RAM
      code: '[SLOT: LGA Socket] Intel Core i7\n  ↳ Align triangle marker → press lever',
      badge: 'bg-peach-200 text-orange-950',
    },
    {
      id: 'ram',
      label: 'RAM (DDR5)',
      // source: JEDEC DDR5 DIMM specification — slot A2/B2 for dual-channel
      code: '[SLOT: DIMM A2 + B2] 2× 16 GB DDR5\n  ↳ Notch aligned → press until clips click',
      badge: 'bg-lavender-200 text-indigo-950',
    },
    {
      id: 'gpu',
      label: 'GPU',
      // source: PCI-SIG PCIe 4.0 x16 slot — primary slot closest to CPU
      code: '[SLOT: PCIe x16] Graphics Card\n  ↳ Gold contacts → press until latch locks',
      badge: 'bg-skytoy-200 text-sky-950',
    },
    {
      id: 'ssd',
      label: 'NVMe SSD',
      // source: M.2 M-key 2280 form factor — NVMe protocol over PCIe lanes
      code: '[SLOT: M.2 (M-key)] NVMe SSD 2280\n  ↳ 30° angle insert → screw standoff',
      badge: 'bg-amber-200 text-amber-950',
    },
    {
      id: 'power',
      label: 'Power Connectors',
      // source: ATX 3.0 spec — 24-pin main + 8-pin CPU EPS connector
      code: '[CONNECTOR: 24-pin ATX + 8-pin EPS]\n  ↳ Clip facing latch → press until click',
      badge: 'bg-mint-200 text-emerald-950',
    },
  ],
};
