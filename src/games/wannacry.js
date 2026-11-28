export default {
  instructions:
    'Trace how the 2017 WannaCry ransomware spread across hospitals by linking each stage in order.',
  lesson:
    'Disabling legacy protocols (SMBv1), applying OS security updates, and keeping offline backups stop ransomware worms.',
  steps: [
    {
      id: 'exploit',
      stage: 'Leaked Exploit',
      title: 'EternalBlue Targets SMBv1',
      detail: 'A wormable Windows file-sharing vulnerability allows remote infection.',
    },
    {
      id: 'unpatched',
      stage: 'Vulnerable Systems',
      title: 'Outdated Hospital PCs',
      detail: 'Systems running unpatched Windows remained exposed even after a fix existed.',
    },
    {
      id: 'encrypt',
      stage: 'Ransomware Payload',
      title: 'Files Locked & Ransom Demanded',
      detail: 'WannaCry self-propagated across networks and encrypted critical medical files.',
    },
    {
      id: 'killswitch',
      stage: 'Containment',
      title: 'Kill-Switch Domain Registered',
      detail: 'A researcher registered the hardcoded domain, halting further worm spread.',
    },
  ],
};
