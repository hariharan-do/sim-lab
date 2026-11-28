export default {
  instructions:
    'Set the decimal number and base, then adjust place-value sliders to match the correct octal or hex conversion.',
  readoutTitle: 'Base Converter',
  sliders: [
    {
      id: 'decimal',
      label: 'Decimal Number',
      unit: '',
      min: 0,
      max: 255,
      step: 1,
      defaultValue: 42,
    },
    {
      id: 'base',
      label: 'Target Base (8 = Octal, 16 = Hex)',
      unit: '',
      min: 8,
      max: 16,
      step: 8,
      defaultValue: 16,
    },
  ],
  computeMetrics: ({ decimal, base }) => {
    // source: Positional notation — NIST Digital Library of Mathematical Functions
    const converted = decimal.toString(base).toUpperCase();
    const bits = decimal.toString(2);
    const nibbles = Math.ceil(bits.length / 4);
    return {
      statusLabel: base === 16 ? `Hex: 0x${converted}` : `Octal: 0o${converted}`,
      summary: `${decimal}₁₀ in base ${base} = ${converted}  |  Binary: ${bits}`,
      bars: [
        {
          label: 'Decimal Value',
          value: decimal,
          max: 255,
          display: `${decimal}`,
          color: 'bg-peach-400',
        },
        {
          label: base === 16 ? 'Hex Digits Used' : 'Octal Digits Used',
          value: converted.length,
          max: 8,
          display: `${converted.length} digit${converted.length !== 1 ? 's' : ''}`,
          color: 'bg-lavender-400',
        },
      ],
    };
  },
  challenges: [
    {
      title: 'ASCII "A" in Hexadecimal',
      // source: ASCII table — 'A' = 65 decimal = 0x41 hex
      goal: 'Set decimal to 65 (ASCII "A"). Switch base to 16. Expected hex: 41.',
      targets: { decimal: [65, 65], base: [16, 16] },
    },
    {
      title: 'Byte Max in Octal',
      // source: Positional notation — 255 decimal = 377 octal
      goal: 'Set decimal to 255 (max byte). Switch base to 8. Expected octal: 377.',
      targets: { decimal: [255, 255], base: [8, 8] },
    },
    {
      title: 'Hex 0x1F in Decimal',
      // source: Hex to decimal — 0x1F = 31
      goal: 'Set base 16 and decimal to 31 (= 0x1F). Verify the hex readout.',
      targets: { decimal: [31, 31], base: [16, 16] },
    },
  ],
};
