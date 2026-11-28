export default {
  instructions:
    'Trace how Volkswagen\'s defeat device was built and discovered by linking each stage.',
  lesson:
    'Independent third-party software audits, open-source emission diagnostics, and regulatory access to ECU firmware prevent manufacturers hiding defeat logic in production code.',
  steps: [
    {
      id: 'ecu-code',
      stage: 'Software Design',
      // source: US EPA & CARB Notice of Violation Sep 2015; VW internal EA189 engine documentation
      title: 'Defeat Device Written into Engine Control Unit',
      detail: 'VW engineers programmed the EA189 diesel ECU to detect steering-wheel angle, speed, and duration patterns matching official emission tests.',
    },
    {
      id: 'test-mode',
      stage: 'Test Detection',
      // source: EPA Notice of Violation & ICCT/WVU research paper 2014
      title: 'ECU Switches to Clean Mode During Tests',
      detail: 'When the ECU recognised a test, it activated full emissions controls; on real roads those controls were largely disabled.',
    },
    {
      id: 'road-mode',
      stage: 'On-Road Emissions',
      // source: ICCT / West Virginia University portable emission measurement study 2014
      title: 'NOₓ Up to 40× Legal Limit on Real Roads',
      detail: 'West Virginia University researchers measured NOₓ emissions 15–40× above US limits under real driving conditions.',
    },
    {
      id: 'epa-notice',
      stage: 'Regulatory Action',
      // source: US EPA Notice of Violation — September 18, 2015
      title: 'EPA Issues Notice of Violation (Sept 2015)',
      detail: 'The EPA ordered VW to recall ~482,000 US diesel vehicles and later expanded the investigation globally.',
    },
    {
      id: 'fine',
      stage: 'Consequences',
      // source: US DOJ settlement 2017 — VW pleaded guilty, paid ~$4.3 B in US fines
      title: 'VW Fined ~$30 B Globally, Executives Charged',
      detail: 'VW paid over $30 billion in fines, settlements, and buybacks worldwide; several executives were criminally charged.',
    },
  ],
};
