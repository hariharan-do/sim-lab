export default {
  instructions:
    'Inspect each browser or email scenario and click the line with the security problem.',
  cases: [
    {
      title: 'Spot the Lookalike Phishing URL',
      prompt: 'Which line in this login alert contains a deceptive domain?',
      isCode: false,
      lines: [
        {
          id: '1',
          text: 'From: Account Security <alerts@school-portal.edu>',
          isProblem: false,
          safeNote: 'This sender address matches the school domain.',
        },
        {
          id: '2',
          text: 'Link: https://paypa1-verify-account.com/login',
          isProblem: true,
          reason: 'Uses "1" instead of "l" in "paypa1" — a classic typosquatting phishing domain!',
        },
        {
          id: '3',
          text: 'Tip: Never share your one-time passcode with anyone.',
          isProblem: false,
          safeNote: 'That is standard security advice.',
        },
      ],
    },
    {
      title: 'Spot the Unsafe Connection',
      prompt: 'You are about to enter a password. Which browser detail is unsafe?',
      isCode: false,
      lines: [
        {
          id: '1',
          text: 'Browser: Up-to-date Chrome on Wi-Fi',
          isProblem: false,
          safeNote: 'Using an updated browser is good practice.',
        },
        {
          id: '2',
          text: 'URL: http://bank-login.example.com (No HTTPS padlock)',
          isProblem: true,
          reason: 'Plain HTTP sends passwords unencrypted over the network!',
        },
        {
          id: '3',
          text: 'Bookmark: Saved from last month',
          isProblem: false,
          safeNote: 'Bookmarks themselves are not the security flaw here.',
        },
      ],
    },
    {
      title: 'Spot the Certificate Warning',
      prompt: 'Which indicator means the website identity cannot be trusted?',
      isCode: false,
      lines: [
        {
          id: '1',
          text: 'TLS Certificate: Expired 14 months ago & self-signed',
          isProblem: true,
          reason: 'An expired or self-signed certificate fails identity verification.',
        },
        {
          id: '2',
          text: 'Page Language: English (US)',
          isProblem: false,
          safeNote: 'Language settings do not indicate a certificate issue.',
        },
        {
          id: '3',
          text: 'Port: 443',
          isProblem: false,
          safeNote: 'Port 443 is the standard port for HTTPS.',
        },
      ],
    },
  ],
};
