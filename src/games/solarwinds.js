export default {
  instructions:
    'Link the evidence cards to reconstruct the SolarWinds Orion supply-chain compromise.',
  lesson:
    'A trusted software update can carry a supply-chain compromise. Build-system security, protected signing credentials, network monitoring, and prompt incident response help reduce the risk and impact.',
  steps: [
    {
      id: 'build-breach',
      stage: 'Build System Breach',
      // source: CISA Alert AA20-352A, "Advanced Persistent Threat Compromise of Government Agencies, Critical Infrastructure, and Private Sector Organizations" (2020), https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a
      title: 'Attackers compromise the Orion build environment',
      detail: 'The attackers gained access to systems used in the SolarWinds software build process.',
    },
    {
      id: 'sunburst-injection',
      stage: 'Backdoor Injection',
      // source: FireEye, "Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims" (2020), https://www.mandiant.com/resources/blog/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor
      title: 'Sunburst is inserted into Orion updates',
      detail: 'Malicious code was added to Orion software builds before the updates were distributed.',
    },
    {
      id: 'signed-update',
      stage: 'Trusted Distribution',
      // source: CISA Alert AA20-352A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a
      title: 'Signed update reaches customers',
      detail: 'The trojanized updates were digitally signed and distributed through the normal update channel; about 18,000 customers installed them.',
    },
    {
      id: 'dormant-beacon',
      stage: 'Dormancy and Contact',
      // source: FireEye, "Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims" (2020), https://www.mandiant.com/resources/blog/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor
      title: 'Sunburst waits, then contacts its operators',
      detail: 'After a dormant period, the backdoor used network communications to receive further instructions.',
    },
    {
      id: 'select-targets',
      stage: 'Selective Follow-on Attacks',
      // source: CISA Alert AA20-352A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a
      title: 'A small subset of victims is selected',
      detail: 'The operators chose a limited number of high-value organisations for additional hands-on activity.',
    },
    {
      id: 'discovery',
      stage: 'Discovery',
      // source: FireEye, "Highly Evasive Attacker Leverages SolarWinds Supply Chain to Compromise Multiple Global Victims" (2020), https://www.mandiant.com/resources/blog/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor
      title: 'FireEye discovers the intrusion in December 2020',
      detail: 'FireEye identified the compromise in December 2020 and publicly described the campaign.',
    },
  ],
  quiz: {
    question: 'About how many customers installed the trojanized Orion updates?',
    options: [
      { id: '18000', text: 'About 18,000', correct: true },
      { id: '180', text: 'About 180', correct: false },
      { id: 'all', text: 'Every Orion customer', correct: false },
    ],
    // source: CISA Alert AA20-352A, https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a
    explanation: 'CISA reported that as many as 18,000 customers may have received the affected updates; only a subset faced follow-on activity.',
  },
};
