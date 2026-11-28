export default {
  instructions:
    'Trace the 2017 Equifax breach by linking each evidence card to the right stage in the causal chain.',
  lesson:
    'Promptly patching known CVEs, segmenting networks, and monitoring expired TLS certificates prevents small flaws from becoming massive breaches.',
  steps: [
    {
      id: 'flaw',
      stage: 'Known Vulnerability',
      title: 'Apache Struts Flaw (CVE-2017-5638)',
      detail: 'A critical remote-code-execution bug is disclosed and a patch is released.',
    },
    {
      id: 'missed-patch',
      stage: 'Missed Defense',
      title: 'Unpatched Dispute Portal',
      detail: 'Equifax fails to patch a public-facing web server for over two months.',
    },
    {
      id: 'lateral',
      stage: 'Exploitation',
      title: 'Attackers Pivot Inside Network',
      detail: 'Attackers find unencrypted credentials and move across internal databases.',
    },
    {
      id: 'impact',
      stage: 'Breach Impact',
      title: '147 Million Records Exposed',
      detail: 'Expired monitoring certificates hid the data exfiltration for 76 days.',
    },
  ],
};
