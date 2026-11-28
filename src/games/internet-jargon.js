export default {
  instructions:
    'Match each internet protocol or networking term to its correct role and layer.',
  leftTitle: 'Internet Terms',
  rightTitle: 'Protocol & Layer Roles',
  pointsPerMatch: 15,
  items: [
    {
      id: 'url',
      label: 'URL',
      // source: RFC 3986 — Uniform Resource Identifier / Locator
      hint: 'A URL is the human-readable web address used to locate a resource.',
      targetTitle: 'Application Layer',
      targetBody: 'A full web address like https://example.edu/lab used by browsers to locate pages.',
    },
    {
      id: 'http',
      label: 'HTTP',
      // source: RFC 9110 — Hypertext Transfer Protocol
      hint: 'HTTP defines how browsers request and receive web pages from servers.',
      targetTitle: 'Application Layer',
      targetBody: 'The request/response protocol (GET, POST) that fetches web pages and APIs.',
    },
    {
      id: 'dns',
      label: 'DNS',
      // source: RFC 1035 — Domain Name System
      hint: 'DNS translates domain names into numeric IP addresses.',
      targetTitle: 'Application Layer',
      targetBody: 'The internet phonebook that converts simlab.edu into an IP address.',
    },
    {
      id: 'tls',
      label: 'TLS',
      // source: RFC 8446 — Transport Layer Security 1.3
      hint: 'TLS encrypts web traffic so eavesdroppers cannot read passwords or data.',
      targetTitle: 'Security / Transport',
      targetBody: 'The cryptographic handshake that turns HTTP into encrypted HTTPS.',
    },
    {
      id: 'tcp',
      label: 'TCP',
      // source: RFC 9293 — Transmission Control Protocol
      hint: 'TCP breaks data into numbered segments and retransmits lost packets.',
      targetTitle: 'Transport Layer',
      targetBody: 'Ensures reliable, ordered delivery of packets between two hosts.',
    },
    {
      id: 'ip',
      label: 'IP Address',
      // source: RFC 791 (IPv4) & RFC 8200 (IPv6)
      hint: 'An IP address identifies a device and lets routers forward packets across networks.',
      targetTitle: 'Network / Internet Layer',
      targetBody: 'A numeric label (e.g. 192.0.2.1) used to route packets across networks.',
    },
  ],
};
