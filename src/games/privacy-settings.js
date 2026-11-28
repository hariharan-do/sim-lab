export default {
  instructions:
    'Match each digital privacy risk to the strongest privacy setting you should enable.',
  leftTitle: 'Privacy Setting',
  rightTitle: 'Scenario to Protect',
  pointsPerMatch: 15,
  items: [
    {
      id: 'mfa',
      label: 'Two-Factor Auth (2FA)',
      // source: NIST SP 800-63B — Multi-Factor Authentication Guidelines
      hint: '2FA stops attackers even if your password is leaked in another breach.',
      targetBody: 'Protect your main email even if a hacker guesses or leaks your password.',
    },
    {
      id: 'friends-only',
      label: 'Friends-Only Audience',
      // source: Common Sense Media — Social Media Privacy Controls
      hint: 'Limiting posts to approved friends prevents strangers from scraping your photos.',
      targetBody: 'Keep weekend photos visible to classmates you know, not the public internet.',
    },
    {
      id: 'location-while-using',
      label: 'Location: While Using App',
      // source: Apple iOS & Android App Permission Best Practices
      hint: 'Allowing GPS only while using the app stops background location tracking.',
      targetBody: 'Let a map app give directions without tracking your location 24/7.',
    },
    {
      id: 'strip-exif',
      label: 'Remove Photo Metadata (EXIF)',
      // source: EFF Surveillance Self-Defense — Photo Metadata Risks
      hint: 'EXIF tags can store exact GPS coordinates inside image files.',
      targetBody: 'Prevent strangers from reading your home GPS coordinates hidden in uploaded photos.',
    },
    {
      id: 'ad-optout',
      label: 'Disable Cross-App Tracking',
      // source: FTC / Platform Ad-Tracking Opt-Out Controls
      hint: 'Turning off cross-app tracking stops apps from building a shadow profile of you.',
      targetBody: 'Stop shopping apps from sharing your browsing habits with other companies.',
    },
    {
      id: 'passkey',
      label: 'Hardware / Biometric Passkey',
      // source: FIDO Alliance / W3C WebAuthn Passkey Standard
      hint: 'Passkeys are bound to the real domain and resist phishing sites.',
      targetBody: 'Sign in without a reusable password that fake lookalike websites could steal.',
    },
  ],
};
