export default {
  mode: 'sequence',
  instructions:
    'Arrange the steps to follow one request from the sender, across the network, and back up the receiver’s protocol stack.',
  deckTitle: 'Packet Journey',
  machineTitle: 'Current Layer',
  goalBadge: 'Sender → network → receiver',
  runButtonLabel: 'Send Packet',
  runSuccessMessage: 'Correct route! The request has reached the receiving application.',
  orderHint: 'Follow encapsulation on send, then decapsulation on receive.',
  initialReadout: {
    Layer: 'Waiting',
    Direction: 'Sender → receiver',
    Data: 'HTTP request',
  },
  items: [
    {
      id: 'http-send',
      title: 'HTTP creates the request',
      // source: IETF RFC 9110, HTTP Semantics (2022), https://www.rfc-editor.org/rfc/rfc9110
      detail: 'The client application creates an HTTP request with a method, target, and fields.',
      readout: { Layer: 'HTTP / application', Direction: 'Send', Data: 'Request message' },
    },
    {
      id: 'tcp-send',
      title: 'TCP segments the data',
      // source: IETF RFC 9293, Transmission Control Protocol (2022), https://www.rfc-editor.org/rfc/rfc9293
      detail: 'TCP carries the application data in segments and identifies the sending and receiving ports.',
      readout: { Layer: 'TCP / transport', Direction: 'Send', Data: 'TCP segment(s)' },
    },
    {
      id: 'ip-send',
      title: 'IP adds addresses and routes it',
      // source: IETF RFC 791, Internet Protocol (1981), https://www.rfc-editor.org/rfc/rfc791
      detail: 'IP wraps the transport data in a datagram with source and destination IP addresses for routing.',
      readout: { Layer: 'IP / internet', Direction: 'Send', Data: 'Addressed datagram' },
    },
    {
      id: 'link-send',
      title: 'The link layer sends a frame',
      // source: IETF RFC 1122, Requirements for Internet Hosts — Communication Layers (1989), https://www.rfc-editor.org/rfc/rfc1122
      detail: 'The local link technology carries the IP datagram inside a frame to the next network hop.',
      readout: { Layer: 'Link', Direction: 'Across one link', Data: 'Frame' },
    },
    {
      id: 'link-receive',
      title: 'The receiving link layer accepts the frame',
      // source: IETF RFC 1122, Requirements for Internet Hosts — Communication Layers (1989), https://www.rfc-editor.org/rfc/rfc1122
      detail: 'The destination host’s link layer receives the frame and passes its IP datagram upward.',
      readout: { Layer: 'Link', Direction: 'Receive', Data: 'Frame opened' },
    },
    {
      id: 'ip-receive',
      title: 'IP delivers the datagram locally',
      // source: IETF RFC 791, Internet Protocol (1981), https://www.rfc-editor.org/rfc/rfc791
      detail: 'The receiving IP layer processes the destination address and passes the payload to the indicated transport protocol.',
      readout: { Layer: 'IP / internet', Direction: 'Receive', Data: 'Datagram delivered' },
    },
    {
      id: 'tcp-receive',
      title: 'TCP delivers data to the right port',
      // source: IETF RFC 9293, Transmission Control Protocol (2022), https://www.rfc-editor.org/rfc/rfc9293
      detail: 'TCP uses the destination port and connection state to deliver the data to the receiving application.',
      readout: { Layer: 'TCP / transport', Direction: 'Receive', Data: 'Application data' },
    },
    {
      id: 'http-receive',
      title: 'HTTP is handled by the server',
      // source: IETF RFC 9110, HTTP Semantics (2022), https://www.rfc-editor.org/rfc/rfc9110
      detail: 'The server application reads and processes the HTTP request.',
      readout: { Layer: 'HTTP / application', Direction: 'Receiver', Data: 'Request processed' },
    },
  ],
};
