export default {
  instructions:
    'Design a cyber-safety system by linking each protective measure to the threat it mitigates.',
  lesson:
    'A layered defence — patch management, MFA, encrypted backups, incident response, and user training — provides resilience against modern cyber threats.',
  steps: [
    {
      id: 'patch',
      stage: 'Vulnerability Management',
      // source: NIST SP 800-40 — Patch and Vulnerability Management
      title: 'Automated Patch Management Pipeline',
      detail: 'Automatically scan, test, and deploy OS and software patches within 72 hours of release to close known CVEs.',
    },
    {
      id: 'mfa',
      stage: 'Identity & Access',
      // source: NIST SP 800-63B — Multi-Factor Authentication
      title: 'Multi-Factor Authentication on All Accounts',
      detail: 'Require a hardware key or authenticator app alongside passwords to block credential-stuffing attacks.',
    },
    {
      id: 'backup',
      stage: 'Data Resilience',
      // source: CISA Ransomware Guide 2020 — 3-2-1 Backup Rule
      title: 'Encrypted Offline Backups (3-2-1 Rule)',
      detail: 'Keep 3 copies on 2 media types with 1 offline air-gapped copy to recover from ransomware without paying.',
    },
    {
      id: 'monitoring',
      stage: 'Detection',
      // source: MITRE ATT&CK — Detection & Analytics for Lateral Movement
      title: 'SIEM with Anomaly Alerting',
      detail: 'Centralise logs and alert on lateral movement, unusual DNS beacons, or privilege escalation in real time.',
    },
    {
      id: 'training',
      stage: 'Human Layer',
      // source: Verizon DBIR 2023 — 74% of breaches involve human element
      title: 'Regular Phishing-Simulation Training',
      detail: 'Run monthly simulated phishing campaigns and micro-training to reduce click rates by over 60%.',
    },
    {
      id: 'response',
      stage: 'Incident Response',
      // source: NIST SP 800-61 — Computer Security Incident Handling Guide
      title: 'Documented Incident Response Playbook',
      detail: 'Define contain → eradicate → recover steps before an incident so teams act in minutes, not days.',
    },
  ],
};
